import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { adminDb } from '@/utils/firebase-admin';
import { invalidateCMSCache } from '@/utils/firebase';
import { authenticateRequest } from '@/utils/auth-server';
import { checkRateLimit, getClientIp } from '@/utils/rate-limit';
import {
  NegociosConfigSchema,
  migrateNegociosConfig,
  validateNegociosPublish,
} from '@/utils/negocios-schema';
import {
  InicioConfigSchema,
  migrateLegacyHomeToInicioConfig,
} from '@/utils/inicio-schema';

async function requireAdmin(request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`admin_save:${ip}`, { limit: 30, windowMs: 60_000 });
  if (!rl.allowed) {
    return {
      error: NextResponse.json(
        { ok: false, error: `Demasiadas solicitudes. Intenta de nuevo en ${rl.retryAfterSeconds}s.` },
        { status: 429 }
      ),
    };
  }

  const auth = await authenticateRequest(request);
  if (!auth) {
    return {
      error: NextResponse.json(
        { ok: false, error: 'No autorizado. Inicia sesión como administrador.' },
        { status: 401 }
      ),
    };
  }
  if (!auth.isAdmin) {
    return {
      error: NextResponse.json(
        { ok: false, error: 'Acceso denegado: se requiere rol de administrador.' },
        { status: 403 }
      ),
    };
  }

  return { auth };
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
  nowIso,
}) {
  const targets = [];
  const docSuffix = publishMode === 'draft' ? 'draft' : 'production';
  const status = publishMode === 'draft' ? 'draft' : 'published';

  if (homeConfig && typeof homeConfig === 'object') {
    const normalizedHome = migrateLegacyHomeToInicioConfig(homeConfig);
    const parsedHome = InicioConfigSchema.safeParse(normalizedHome);
    const homePayload = parsedHome.success ? parsedHome.data : normalizedHome;
    await adminDb.collection('cms_pages').doc(`home_${docSuffix}`).set(
      {
        blocks: [{ type: 'home_hero', content: homePayload }],
        status,
        publishedAt: nowIso,
        version: '1.0',
      },
      { merge: true }
    );
    targets.push(`home_${docSuffix}`);
  }

  if (negociosConfig && typeof negociosConfig === 'object') {
    const normalizedNegocios = migrateNegociosConfig(negociosConfig);
    const parsedNeg = NegociosConfigSchema.safeParse(normalizedNegocios);
    if (!parsedNeg.success) {
      throw new Error('Esquema de negociosConfig inválido.');
    }
    await adminDb.collection('cms_pages').doc(`negocios_${docSuffix}`).set(
      {
        blocks: [{ type: 'negocios_landing', content: { ...parsedNeg.data, status, publishedAt: nowIso } }],
        status,
        publishedAt: nowIso,
        version: String(parsedNeg.data.schemaVersion || 1),
      },
      { merge: true }
    );
    targets.push(`negocios_${docSuffix}`);
  }

  if (ummaExtension && typeof ummaExtension === 'object') {
    await adminDb.collection('cms_pages').doc(`umma_arquitecta_${docSuffix}`).set(
      {
        blocks: [{ type: 'umma_hub', content: ummaExtension }],
        status,
        publishedAt: nowIso,
        version: ummaExtension.versionBlender || '1.0.0',
      },
      { merge: true }
    );
    targets.push(`umma_arquitecta_${docSuffix}`);
  }

  if (globalConfig && typeof globalConfig === 'object') {
    await adminDb.collection('cms_pages').doc(`global_${docSuffix}`).set(
      {
        blocks: [
          { type: 'header_config', content: globalConfig.header || {} },
          { type: 'footer_config', content: globalConfig.footer || {} },
          { type: 'theme_config', content: globalConfig.theme || {} },
        ],
        status,
        publishedAt: nowIso,
        version: '2.0',
      },
      { merge: true }
    );
    targets.push(`global_${docSuffix}`);
  }

  if (publishMode !== 'draft') {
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

  return targets;
}

export async function GET(request) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;

  const { searchParams } = new URL(request.url);
  const full = searchParams.get('full') === '1';

  try {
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

    const [homeSnap, negociosSnap, ummaSnap, contactSnap, maintSnap, productsSnap] = await Promise.all([
      adminDb.collection('cms_pages').doc('home_production').get(),
      adminDb.collection('cms_pages').doc('negocios_production').get(),
      adminDb.collection('cms_pages').doc('umma_arquitecta_production').get(),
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
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;

  let body;
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, 'utf8') > 2 * 1024 * 1024) {
      return NextResponse.json(
        { ok: false, error: 'El paquete excede el límite de 2 MB. Sube multimedia vía Firebase Storage.' },
        { status: 413 }
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }

  const nowIso = new Date().toISOString();
  const savedBy = gate.auth.email || gate.auth.uid || 'admin';

  try {
    if (body?.action === 'restore' && body?.backupId) {
      const backupSnap = await adminDb.collection('cms_backups').doc(String(body.backupId)).get();
      if (!backupSnap.exists) {
        return NextResponse.json({ ok: false, error: 'Respaldo no encontrado.' }, { status: 404 });
      }
      const snapshot = backupSnap.data()?.snapshot || {};
      const targets = await applyPublishPayload({ ...snapshot, publishMode: 'published', nowIso });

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

    const targets = await applyPublishPayload({
      homeConfig,
      negociosConfig,
      ummaExtension,
      globalConfig,
      contactInfo,
      maintenanceConfig,
      products,
      deleteSku,
      publishMode,
      nowIso,
    });

    if (targets.length > 0 && publishMode !== 'draft') {
      try {
        invalidateCMSCache();
        revalidatePath('/', 'layout');
        revalidatePath('/');
        revalidatePath('/negocios');
        revalidatePath('/Umma_Arquitecta');
        revalidatePath('/shop');
      } catch {
        // Ignorar si se ejecuta fuera de request Next.js
      }
      await adminDb.collection('cms_backups').add({
        savedAt: nowIso,
        savedBy,
        targets,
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

    return NextResponse.json({
      ok: true,
      syncedAt: nowIso,
      targets,
      message:
        publishMode === 'draft'
          ? 'Borrador guardado en la nube (no visible al público).'
          : 'Cambios publicados en Firestore con respaldo versionado.',
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Error escribiendo en Firestore desde el servidor.',
        detail: err?.message || 'Firebase Admin no inicializado',
      },
      { status: 500 }
    );
  }
}
