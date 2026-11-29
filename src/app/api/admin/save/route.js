import { NextResponse } from 'next/server';
import { adminDb } from '@/utils/firebase-admin';
import { authenticateRequest } from '@/utils/auth-server';
import { checkRateLimit, getClientIp } from '@/utils/rate-limit';

async function requireAdmin(request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`admin_save:${ip}`, { limit: 20, windowMs: 60_000 });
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

async function applyPublishPayload({ ummaExtension, globalConfig, negociosConfig, products, nowIso }) {
  const targets = [];

  if (negociosConfig && typeof negociosConfig === 'object') {
    await adminDb.collection('cms_pages').doc('negocios_production').set(
      {
        blocks: [{ type: 'negocios_landing', content: negociosConfig }],
        status: 'published',
        publishedAt: nowIso,
        version: '1.0',
      },
      { merge: true }
    );
    targets.push('negocios_production');
  }

  if (ummaExtension && typeof ummaExtension === 'object') {
    await adminDb.collection('cms_pages').doc('umma_arquitecta_production').set(
      {
        blocks: [{ type: 'umma_hub', content: ummaExtension }],
        status: 'published',
        publishedAt: nowIso,
        version: ummaExtension.versionBlender || '1.0.0',
      },
      { merge: true }
    );
    targets.push('umma_arquitecta_production');
  }

  if (globalConfig && typeof globalConfig === 'object') {
    await adminDb.collection('cms_pages').doc('global_production').set(
      {
        blocks: [
          { type: 'header_config', content: globalConfig.header || {} },
          { type: 'footer_config', content: globalConfig.footer || {} },
          { type: 'theme_config', content: globalConfig.theme || {} },
        ],
        status: 'published',
        publishedAt: nowIso,
        version: '2.0',
      },
      { merge: true }
    );
    targets.push('global_production');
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

  return targets;
}

export async function GET(request) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;

  try {
    const snap = await adminDb
      .collection('cms_backups')
      .orderBy('savedAt', 'desc')
      .limit(10)
      .get();

    const backups = snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        savedAt: data.savedAt || null,
        savedBy: data.savedBy || 'admin',
        targets: Array.isArray(data.targets) ? data.targets : [],
      };
    });

    return NextResponse.json({ ok: true, backups });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'No se pudieron consultar los respaldos.' },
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
        { ok: false, error: 'El paquete excede el límite de 2 MB. Optimiza tus imágenes o GIFs antes de publicar.' },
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
      const targets = await applyPublishPayload({ ...snapshot, nowIso });

      return NextResponse.json({
        ok: true,
        restoredFrom: body.backupId,
        targets,
        syncedAt: nowIso,
        message: 'Respaldo restaurado y publicado correctamente.',
      });
    }

    const { ummaExtension, globalConfig, negociosConfig, products } = body || {};
    const targets = await applyPublishPayload({
      ummaExtension,
      globalConfig,
      negociosConfig,
      products,
      nowIso,
    });

    if (targets.length > 0) {
      await adminDb.collection('cms_backups').add({
        savedAt: nowIso,
        savedBy,
        targets,
        snapshot: {
          ummaExtension: ummaExtension || null,
          globalConfig: globalConfig || null,
          negociosConfig: negociosConfig || null,
          products: Array.isArray(products) ? products.slice(0, 50) : null,
        },
      });
    }

    return NextResponse.json({
      ok: true,
      syncedAt: nowIso,
      targets,
      message: 'Cambios publicados en Firestore con respaldo versionado.',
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
