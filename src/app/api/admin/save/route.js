import { NextResponse } from 'next/server';
import { adminDb } from '@/utils/firebase-admin';

export async function POST(request) {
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

  const { ummaExtension, globalConfig, negociosConfig, products } = body || {};
  const nowIso = new Date().toISOString();

  try {
    if (negociosConfig && typeof negociosConfig === 'object') {
      await adminDb.collection('cms_pages').doc('negocios_production').set(
        {
          blocks: [{ type: 'negocios_landing', content: negociosConfig }],
          publishedAt: nowIso,
          version: '1.0',
        },
        { merge: true }
      );
    }

    if (ummaExtension && typeof ummaExtension === 'object') {
      await adminDb.collection('cms_pages').doc('umma_arquitecta_production').set(
        {
          blocks: [{ type: 'umma_hub', content: ummaExtension }],
          publishedAt: nowIso,
          version: ummaExtension.versionBlender || '1.0.0',
        },
        { merge: true }
      );
    }

    if (globalConfig && typeof globalConfig === 'object') {
      await adminDb.collection('cms_pages').doc('global_production').set(
        {
          blocks: [
            { type: 'header_config', content: globalConfig.header || {} },
            { type: 'footer_config', content: globalConfig.footer || {} },
            { type: 'theme_config', content: globalConfig.theme || {} },
          ],
          publishedAt: nowIso,
          version: '2.0',
        },
        { merge: true }
      );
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
    }

    return NextResponse.json({
      ok: true,
      syncedAt: nowIso,
      message: 'Cambios publicados en Firestore y reflejados en la tienda.',
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Guardado local aplicado; configura FIREBASE_SERVICE_ACCOUNT_KEY en Vercel para escritura directa en nube.',
        detail: err?.message || 'Firebase Admin no inicializado',
      },
      { status: 200 }
    );
  }
}
