import { verifyPreviewToken } from './cms-preview-token';
import { getLocalStoreDir, readLocalCmsDoc } from './cms-store';
import { fetchCMSPage as fetchFirebaseCMSPage } from './firebase';

/**
 * Lector exclusivo de servidor (Server Components / Route Handlers).
 * Soporta vista previa segura por token (?preview=...) y store local aislado para E2E.
 */
export async function fetchCMSPage(pageId = 'home', options = {}) {
  const previewToken = options?.previewToken || null;
  const previewCheck = previewToken ? verifyPreviewToken(previewToken, pageId) : { valid: false };
  const docSuffix = previewCheck.valid ? 'draft' : 'production';
  const docId = `${pageId}_${docSuffix}`;

  if (getLocalStoreDir()) {
    const localData = await readLocalCmsDoc(docId);
    if (!localData) return null;
    if (!previewCheck.valid && localData.status === 'draft') return null;
    return {
      blocks: Array.isArray(localData.blocks) ? localData.blocks : [],
      publishedAt: localData.publishedAt || null,
      version: localData.version || '1.0',
      cmsVersion: localData.cmsVersion || 1,
      isPreview: previewCheck.valid,
    };
  }

  return fetchFirebaseCMSPage(pageId, { useDraft: previewCheck.valid });
}
