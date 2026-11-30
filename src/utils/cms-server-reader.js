import crypto from 'node:crypto';
import { unstable_cache } from 'next/cache';
import { verifyPreviewToken } from './cms-preview-token';
import { getLocalStoreDir, readLocalCmsDoc } from './cms-store';
import { adminDb, isFirebaseAdminReady } from './firebase-admin';
import { fetchCMSPage as fetchFirebaseCMSPage } from './firebase';

function computeContentHash(blocks, cmsVersion, publishedAt) {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify({ blocks: blocks || [], cmsVersion: cmsVersion || 1, publishedAt: publishedAt || '' }))
    .digest('hex')
    .slice(0, 12);
}

async function readPublishedFromSource(pageId, useDraft = false) {
  const docSuffix = useDraft ? 'draft' : 'production';
  const docId = `${pageId}_${docSuffix}`;

  if (getLocalStoreDir()) {
    const localData = await readLocalCmsDoc(docId);
    if (!localData) return null;
    if (!useDraft && localData.status === 'draft') return null;
    const blocks = Array.isArray(localData.blocks) ? localData.blocks : [];
    const cmsVersion = Number(localData.cmsVersion) || 1;
    const publishedAt = localData.publishedAt || null;
    return {
      blocks,
      publishedAt,
      version: localData.version || '1.0',
      cmsVersion,
      contentHash: localData.contentHash || computeContentHash(blocks, cmsVersion, publishedAt),
      isPreview: useDraft,
      source: 'local_store',
    };
  }

  if (isFirebaseAdminReady()) {
    try {
      const snap = await adminDb.collection('cms_pages').doc(docId).get();
      if (snap && snap.exists) {
        const data = snap.data();
        if (!useDraft && data.status === 'draft') return null;
        const blocks = Array.isArray(data.blocks) ? data.blocks : [];
        const cmsVersion = Number(data.cmsVersion) || 1;
        const publishedAt = data.publishedAt || null;
        return {
          blocks,
          publishedAt,
          version: data.version || '1.0',
          cmsVersion,
          contentHash: data.contentHash || computeContentHash(blocks, cmsVersion, publishedAt),
          isPreview: useDraft,
          source: 'firestore_admin',
        };
      }
      return null;
    } catch (err) {
      console.error(`[cms-server-reader] Error leyendo ${docId} con adminDb:`, err?.message);
    }
  }

  const fallback = await fetchFirebaseCMSPage(pageId, { useDraft });
  if (!fallback) return null;
  const blocks = Array.isArray(fallback.blocks) ? fallback.blocks : [];
  const cmsVersion = Number(fallback.cmsVersion) || 1;
  return {
    ...fallback,
    contentHash: computeContentHash(blocks, cmsVersion, fallback.publishedAt),
    source: 'firestore_client_fallback',
  };
}

/**
 * Fuente única de lectura en servidor para toda la tienda pública.
 * Usa etiquetas de caché (`cms-${pageId}` y `cms-all`) que se invalidan atómicamente al publicar.
 */
export async function getPublishedContent(pageId = 'home', options = {}) {
  const previewToken = options?.previewToken || null;
  const previewCheck = previewToken ? verifyPreviewToken(previewToken, pageId) : { valid: false };

  if (previewCheck.valid) {
    return readPublishedFromSource(pageId, true);
  }

  if (options?.bypassCache || getLocalStoreDir()) {
    return readPublishedFromSource(pageId, false);
  }

  const cachedReader = unstable_cache(
    () => readPublishedFromSource(pageId, false),
    ['cms-published', pageId],
    {
      tags: [`cms-${pageId}`, 'cms-all'],
      revalidate: 60,
    }
  );
  return cachedReader();
}

export const fetchCMSPage = getPublishedContent;
