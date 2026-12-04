import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { adminDb } from '@/utils/firebase-admin';
import { invalidateCMSCache } from '@/utils/firebase';
import { buildBaseStoreImport } from '@/utils/cms-importer';
import {
  NegociosConfigSchema,
  migrateNegociosConfig,
  validateNegociosPublish,
} from '@/utils/negocios-schema';
import {
  InicioConfigSchema,
  migrateLegacyHomeToInicioConfig,
} from '@/utils/inicio-schema';
import {
  GlobalPageSchema,
  UmmaConfigSchema,
  hasDangerousContent,
  sanitizeCmsPayload,
  validateDesignContrast,
} from '@/utils/cms-unified-schema';
import { signPreviewToken } from '@/utils/cms-preview-token';
import {
  requireAdmin,
  getCmsDocument,
  setCmsDocument,
  savePageVersion,
  recordServerAuditEvent,
} from '@/utils/cms-admin-helpers';
import { getLocalStoreDir } from '@/utils/cms-store';
import {
  isNonEmptyPlainObject,
  formatZodFieldErrors,
  mergeGlobalBlocks,
} from '@/utils/cms-publish-guard';

class CmsValidationError extends Error {
  constructor(message, fieldErrors = [], status = 422) {
    super(message);
    this.name = 'CmsValidationError';
    this.fieldErrors = fieldErrors;
    this.status = status;
  }
}

function revalidateStorePaths(pageIds = ['home', 'global', 'umma_arquitecta', 'negocios']) {
  try {
    invalidateCMSCache();
    revalidateTag('cms-all');
    for (const pid of pageIds) {
      revalidateTag(`cms-${pid}`);
    }
    revalidatePath('/', 'layout');
    revalidatePath('/');
    revalidatePath('/negocios');
    revalidatePath('/umma-studio');
    revalidatePath('/shop');
    revalidatePath('/proyectos');
    revalidatePath('/catalogos');
    revalidatePath('/blog');
    revalidatePath('/nosotros');
    revalidatePath('/contacto');
  } catch {
    // Ignorar si se ejecuta fuera de request Next.js
  }
}

async function applyPublishPayload({
  homeConfig,
  negociosConfig,
  ummaExtension,
  globalConfig,
  contactInfo,
  maintenanceConfig,
  products,
  deleteSku,
  publishMode = 'published',
  savedBy = 'admin',
  nowIso,
}) {
  const targets = [];
  const previewTokens = {};
  const createdVersions = [];
  const docSuffix = publishMode === 'draft' ? 'draft' : 'production';
  const status = publishMode === 'draft' ? 'draft' : 'published';

  const persistPage = async (pageId, blocks, versionLabel) => {
    const docId = `${pageId}_${docSuffix}`;
    const existing = publishMode === 'published' ? await getCmsDocument(docId) : null;
    const nextCmsVersion = (Number(existing?.cmsVersion) || 0) + (publishMode === 'published' ? 1 : 0);

    if (publishMode === 'published' && existing) {
      const snap = await savePageVersion(pageId, {
        data: existing,
        savedBy,
        nowIso,
        summary: `Respaldo automático antes de v${nextCmsVersion}`,
      });
      createdVersions.push({ pageId, versionId: snap.versionId });
    }

    const contentHash = crypto
      .createHash('sha256')
      .update(JSON.stringify({ blocks: blocks || [], cmsVersion: nextCmsVersion || 1, publishedAt: nowIso }))
      .digest('hex')
      .slice(0, 12);

    const payload = {
      blocks,
      status,
      publishedAt: nowIso,
      version: versionLabel,
      cmsVersion: nextCmsVersion || 1,
      contentHash,
    };
    await setCmsDocument(docId, payload);
    targets.push({ docId, pageId, cmsVersion: payload.cmsVersion, contentHash });

    if (publishMode === 'published' && !existing) {
      const snap = await savePageVersion(pageId, {
        data: payload,
        savedBy,
        nowIso,
        summary: `Publicación inicial v${payload.cmsVersion}`,
      });
      createdVersions.push({ pageId, versionId: snap.versionId });
    }

    if (publishMode === 'draft') {
      previewTokens[pageId] = signPreviewToken(pageId);
    }
  };

  if (isNonEmptyPlainObject(homeConfig)) {
    const cleanHome = sanitizeCmsPayload(homeConfig);
    const normalizedHome = migrateLegacyHomeToInicioConfig(cleanHome);
    const parsedHome = InicioConfigSchema.safeParse(normalizedHome);
    if (!parsedHome.success) {
      const fieldErrors = formatZodFieldErrors(parsedHome.error, 'homeConfig');
      throw new CmsValidationError(
        `Esquema de homeConfig inválido (${fieldErrors[0]?.path}: ${fieldErrors[0]?.message}).`,
        fieldErrors,
        422
      );
    }
    await persistPage('home', [{ type: 'home_hero', content: parsedHome.data }], '1.0');
  }

  if (isNonEmptyPlainObject(negociosConfig)) {
    const cleanNeg = sanitizeCmsPayload(negociosConfig);
    const normalizedNegocios = migrateNegociosConfig(cleanNeg);
    const parsedNeg = NegociosConfigSchema.safeParse(normalizedNegocios);
    if (!parsedNeg.success) {
      const fieldErrors = formatZodFieldErrors(parsedNeg.error, 'negociosConfig');
      throw new CmsValidationError(
        `Esquema de negociosConfig inválido (${fieldErrors[0]?.path}: ${fieldErrors[0]?.message}).`,
        fieldErrors,
        422
      );
    }
    await persistPage(
      'negocios',
      [{ type: 'negocios_landing', content: { ...parsedNeg.data, status, publishedAt: nowIso } }],
      String(parsedNeg.data.schemaVersion || 1)
    );
  }

  if (isNonEmptyPlainObject(ummaExtension)) {
    const cleanUmma = sanitizeCmsPayload(ummaExtension);
    const parsedUmma = UmmaConfigSchema.safeParse(cleanUmma);
    if (!parsedUmma.success) {
      const fieldErrors = formatZodFieldErrors(parsedUmma.error, 'ummaExtension');
      throw new CmsValidationError(
        `Esquema de ummaExtension inválido (${fieldErrors[0]?.path}: ${fieldErrors[0]?.message}).`,
        fieldErrors,
        422
      );
    }
    await persistPage(
      'umma_arquitecta',
      [{ type: 'umma_hub', content: parsedUmma.data }],
      parsedUmma.data?.downloads?.versionBlender || parsedUmma.data?.versionBlender || '2.0'
    );
  }

  if (isNonEmptyPlainObject(globalConfig)) {
    const cleanGlobal = sanitizeCmsPayload(globalConfig);
    const parsedGlobal = GlobalPageSchema.safeParse(cleanGlobal);
    if (!parsedGlobal.success) {
      const fieldErrors = formatZodFieldErrors(parsedGlobal.error, 'globalConfig');
      throw new CmsValidationError(
        `Esquema de globalConfig inválido (${fieldErrors[0]?.path}: ${fieldErrors[0]?.message}).`,
        fieldErrors,
        422
      );
    }
    const existingGlobalDoc = await getCmsDocument(`global_${docSuffix}`);
    const mergedGlobalBlocks = mergeGlobalBlocks(existingGlobalDoc, {
      ...(isNonEmptyPlainObject(cleanGlobal.header) ? { header: parsedGlobal.data.header } : {}),
      ...(isNonEmptyPlainObject(cleanGlobal.footer) ? { footer: parsedGlobal.data.footer } : {}),
      ...(isNonEmptyPlainObject(cleanGlobal.marquee) ? { marquee: parsedGlobal.data.marquee } : {}),
      ...(isNonEmptyPlainObject(cleanGlobal.designTokens) ? { designTokens: parsedGlobal.data.designTokens } : {}),
    });
    await persistPage('global', mergedGlobalBlocks, '2.0');
  }

  if (publishMode !== 'draft' && !getLocalStoreDir()) {
    if (contactInfo && typeof contactInfo === 'object') {
      await adminDb.collection('settings').doc('contact_info').set(
        {
          email: contactInfo.email || 'GCA@lagrancolinaarquitectos.com',
          phone: contactInfo.phone || '+57 302 769 7935',
          address: contactInfo.address || 'Bogotá D.C., Colombia',
          updatedAt: nowIso,
        },
        { merge: true }
      );
      targets.push('settings/contact_info');
    }

    if (maintenanceConfig && typeof maintenanceConfig === 'object') {
      await adminDb.collection('settings').doc('maintenance_config').set(maintenanceConfig, { merge: true });
      targets.push('settings/maintenance_config');
    }

    if (Array.isArray(products)) {
      const nextSkus = new Set(
        products.slice(0, 50).map((p) => String(p?.sku || '').trim()).filter(Boolean)
      );
      const existingSnap = await adminDb.collection('products').get();
      for (const docSnap of existingSnap.docs) {
        if (!nextSkus.has(docSnap.id)) {
          await docSnap.ref.delete();
        }
      }
      for (const prod of products.slice(0, 50)) {
        if (!prod?.sku) continue;
        await adminDb.collection('products').doc(String(prod.sku)).set(
          {
            ...prod,
            updatedAt: nowIso,
          },
          { merge: true }
        );
      }
      targets.push(`products(${Math.min(products.length, 50)})`);
    }

    if (deleteSku && typeof deleteSku === 'string') {
      await adminDb.collection('products').doc(String(deleteSku)).delete();
      targets.push(`deleted:${deleteSku}`);
    }
  }

  return { targets, previewTokens, createdVersions };
}

export async function GET(request) {
  const gate = await requireAdmin(request, { permission: 'read' });
  if (gate.error) return gate.error;

  const { searchParams } = new URL(request.url);
  const full = searchParams.get('full') === '1';

  try {
    if (getLocalStoreDir()) {
      const [homeDoc, negociosDoc, ummaDoc, globalDoc] = await Promise.all([
        getCmsDocument('home_production'),
        getCmsDocument('negocios_production'),
        getCmsDocument('umma_arquitecta_production'),
        getCmsDocument('global_production'),
      ]);
      const extract = (docData, type) => docData?.blocks?.find((b) => b.type === type)?.content || null;
      return NextResponse.json({
        ok: true,
        backups: [],
        state: {
          homeConfig: extract(homeDoc, 'home_hero'),
          negociosConfig: extract(negociosDoc, 'negocios_landing'),
          ummaExtension: extract(ummaDoc, 'umma_hub'),
          globalConfig: globalDoc
            ? {
                header: extract(globalDoc, 'header_config') || {},
                footer: extract(globalDoc, 'footer_config') || {},
                marquee: extract(globalDoc, 'marquee_config') || {},
                designTokens: extract(globalDoc, 'design_tokens') || {},
              }
            : null,
          products: [],
        },
      });
    }

    const backupsSnap = await adminDb
      .collection('cms_backups')
      .orderBy('savedAt', 'desc')
      .limit(12)
      .get();

    const backups = backupsSnap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        savedAt: data.savedAt || null,
        savedBy: data.savedBy || 'admin',
        targets: Array.isArray(data.targets) ? data.targets : [],
      };
    });

    if (!full) {
      return NextResponse.json({ ok: true, backups });
    }

    const [homeSnap, negociosSnap, ummaSnap, globalSnap, contactSnap, maintSnap, productsSnap] = await Promise.all([
      adminDb.collection('cms_pages').doc('home_production').get(),
      adminDb.collection('cms_pages').doc('negocios_production').get(),
      adminDb.collection('cms_pages').doc('umma_arquitecta_production').get(),
      adminDb.collection('cms_pages').doc('global_production').get(),
      adminDb.collection('settings').doc('contact_info').get(),
      adminDb.collection('settings').doc('maintenance_config').get(),
      adminDb.collection('products').get(),
    ]);

    const extractBlock = (snap, type) => {
      if (!snap.exists) return null;
      const blocks = snap.data()?.blocks || [];
      return blocks.find((b) => b.type === type)?.content || null;
    };

    const products = productsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    return NextResponse.json({
      ok: true,
      backups,
      state: {
        homeConfig: extractBlock(homeSnap, 'home_hero'),
        negociosConfig: extractBlock(negociosSnap, 'negocios_landing'),
        ummaExtension: extractBlock(ummaSnap, 'umma_hub'),
        globalConfig: globalSnap.exists
          ? {
              header: extractBlock(globalSnap, 'header_config') || {},
              footer: extractBlock(globalSnap, 'footer_config') || {},
              marquee: extractBlock(globalSnap, 'marquee_config') || {},
              designTokens: extractBlock(globalSnap, 'design_tokens') || {},
            }
          : null,
        contactInfo: contactSnap.exists ? contactSnap.data() : null,
        maintenanceConfig: maintSnap.exists ? maintSnap.data() : null,
        products,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Error consultando el estado del CMS.' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  let body;
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, 'utf8') > 2 * 1024 * 1024) {
      return NextResponse.json(
        { ok: false, error: 'El paquete excede el límite de 2 MB. Sube multimedia vía /api/admin/media.' },
        { status: 413 }
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }

  const requestedPermission =
    body?.action === 'import_base'
      ? 'import_base'
      : body?.action === 'restore'
      ? 'restore'
      : body?.publishMode === 'draft'
      ? 'draft'
      : 'publish';

  const gate = await requireAdmin(request, { permission: requestedPermission });
  if (gate.error) return gate.error;

  if (hasDangerousContent(body)) {
    return NextResponse.json(
      { ok: false, error: 'Contenido rechazado por política de seguridad (HTML/JS no permitido).' },
      { status: 400 }
    );
  }

  const nowIso = new Date().toISOString();
  const savedBy = gate.auth.email || gate.auth.uid || 'admin';

  try {
    if (body?.action === 'import_base') {
      const homeDoc = await getCmsDocument('home_production');
      const imported = buildBaseStoreImport(homeDoc, body?.currentPanelHome || null);
      return NextResponse.json({ ok: true, ...imported });
    }

    if (body?.action === 'restore' && body?.backupId && !getLocalStoreDir()) {
      const backupSnap = await adminDb.collection('cms_backups').doc(String(body.backupId)).get();
      if (!backupSnap.exists) {
        return NextResponse.json({ ok: false, error: 'Respaldo no encontrado.' }, { status: 404 });
      }
      const snapshot = backupSnap.data()?.snapshot || {};
      const { targets } = await applyPublishPayload({ ...snapshot, publishMode: 'published', savedBy, nowIso });
      revalidateStorePaths();

      return NextResponse.json({
        ok: true,
        restoredFrom: body.backupId,
        targets,
        syncedAt: nowIso,
        message: 'Respaldo restaurado y publicado correctamente.',
      });
    }

    const {
      homeConfig,
      negociosConfig,
      ummaExtension,
      globalConfig,
      contactInfo,
      maintenanceConfig,
      products,
      deleteSku,
      publishMode = 'published',
    } = body || {};

    // Bloqueo duro WCAG AA al publicar si texto de cuerpo queda bajo 4.5:1
    if (publishMode !== 'draft' && globalConfig?.designTokens) {
      const contrastCheck = validateDesignContrast(globalConfig.designTokens);
      if (!contrastCheck.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: contrastCheck.errors[0],
            contrastErrors: contrastCheck.errors,
            contrastWarnings: contrastCheck.warnings,
          },
          { status: 400 }
        );
      }
    }

    if (negociosConfig && typeof negociosConfig === 'object' && publishMode !== 'draft') {
      const normalized = migrateNegociosConfig(negociosConfig);
      const pubCheck = validateNegociosPublish(normalized);
      if (!pubCheck.valid) {
        return NextResponse.json(
          {
            ok: false,
            error: pubCheck.errors[0]?.message || 'La configuración de /negocios tiene campos inválidos o incompletos.',
            validationErrors: pubCheck.errors,
          },
          { status: 422 }
        );
      }
    }

    const { targets, previewTokens, createdVersions } = await applyPublishPayload({
      homeConfig,
      negociosConfig,
      ummaExtension,
      globalConfig,
      contactInfo,
      maintenanceConfig,
      products,
      deleteSku,
      publishMode,
      savedBy,
      nowIso,
    });

    if (targets.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error: 'No se recibieron secciones válidas con contenido para publicar.',
        },
        { status: 400 }
      );
    }

    const targetDocIds = targets.map((t) => (typeof t === 'string' ? t : t.docId));
    const targetPageIds = targets.map((t) => t?.pageId).filter(Boolean);

    let verifiedInStore = publishMode === 'draft';
    let verifyCause = null;
    let storeVersion = null;
    let expectedVersion = null;
    let verifiedLatencyMs = 0;

    if (targets.length > 0 && publishMode !== 'draft') {
      revalidateStorePaths(targetPageIds);
      if (!getLocalStoreDir()) {
        await adminDb.collection('cms_backups').add({
          savedAt: nowIso,
          savedBy,
          targets: targetDocIds,
          snapshot: {
            homeConfig: homeConfig || null,
            negociosConfig: negociosConfig || null,
            ummaExtension: ummaExtension || null,
            globalConfig: globalConfig || null,
            contactInfo: contactInfo || null,
            maintenanceConfig: maintenanceConfig || null,
            products: Array.isArray(products) ? products.slice(0, 50) : null,
          },
        });
      }

      // Verificación post-publicación contra la URL pública con anti-caché
      const primaryTarget = targets.find((t) => typeof t === 'object' && t.pageId) || null;
      if (primaryTarget) {
        expectedVersion = `v${primaryTarget.cmsVersion}|${nowIso}|${primaryTarget.contentHash}`;
        const tStart = Date.now();
        if (request.headers.get('x-cms-simulate-verify-fail') === '1') {
          verifiedInStore = false;
          verifyCause = 'La URL pública devolvió una versión anterior (caché no invalidado).';
          storeVersion = 'v0|stale|mismatch';
        } else {
          try {
            const reqUrl = new URL(request.url);
            const verifyOrigin = process.env.CMS_VERIFY_ORIGIN || `${reqUrl.protocol}//${reqUrl.host}`;
            const verifyRes = await fetch(
              `${verifyOrigin}/api/content-version?page=${encodeURIComponent(primaryTarget.pageId)}&fresh=1&_t=${Date.now()}`,
              { cache: 'no-store' }
            );
            const verifyJson = await verifyRes.json().catch(() => ({}));
            storeVersion = verifyJson?.versionString || null;
            verifiedInStore = Boolean(verifyRes.ok && verifyJson?.contentHash === primaryTarget.contentHash);
            if (!verifiedInStore) {
              verifyCause = `Versión pública (${storeVersion || 'sin respuesta'}) no coincide con la publicada (${expectedVersion}).`;
            }
          } catch (vErr) {
            verifiedInStore = false;
            verifyCause = vErr?.message || 'No se pudo consultar la URL pública para verificar.';
          }
        }
        verifiedLatencyMs = Date.now() - tStart;
      } else {
        verifiedInStore = true;
      }
    }

    if (targets.length > 0 && publishMode !== 'draft') {
      await recordServerAuditEvent({
        event: 'publish',
        actorUid: gate.auth.uid,
        actorEmail: gate.auth.email,
        actorRole: gate.auth.role,
        details: { targets: targetDocIds, verifiedInStore, expectedVersion },
      });
    }

    return NextResponse.json({
      ok: true,
      syncedAt: nowIso,
      targets: targetDocIds,
      previewTokens,
      createdVersions,
      verifiedInStore,
      verifyCause,
      storeVersion,
      expectedVersion,
      verifiedLatencyMs,
      message:
        publishMode === 'draft'
          ? 'Borrador guardado en la nube (no visible al público).'
          : verifiedInStore
          ? `Verificado en la tienda · ${expectedVersion}`
          : `No se refleja: ${verifyCause}`,
    });
  } catch (err) {
    if (err instanceof CmsValidationError) {
      return NextResponse.json(
        {
          ok: false,
          error: err.message,
          fieldErrors: err.fieldErrors,
        },
        { status: err.status || 422 }
      );
    }
    return NextResponse.json(
      {
        ok: false,
        error: 'Error escribiendo configuración CMS desde el servidor.',
        detail: err?.message || 'Error interno',
      },
      { status: 500 }
    );
  }
}
