import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Devuelve la ruta al store local solo cuando está habilitado explícitamente
 * para pruebas aisladas (E2E / tests), evitando tocar Firestore de producción.
 */
export function getLocalStoreDir() {
  const dir = process.env.CMS_LOCAL_STORE_DIR;
  return dir && dir.trim() ? dir.trim() : null;
}

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

export async function readLocalCmsDoc(docId) {
  const base = getLocalStoreDir();
  if (!base) return null;
  try {
    const filePath = path.join(base, 'cms_pages', `${docId}.json`);
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function writeLocalCmsDoc(docId, data) {
  const base = getLocalStoreDir();
  if (!base) return false;
  const dirPath = path.join(base, 'cms_pages');
  await ensureDir(dirPath);
  const filePath = path.join(dirPath, `${docId}.json`);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
  return true;
}

export async function saveLocalVersionSnapshot(pageId, versionId, snapshot) {
  const base = getLocalStoreDir();
  if (!base) return false;
  const dirPath = path.join(base, 'cms_versions', pageId);
  await ensureDir(dirPath);
  const filePath = path.join(dirPath, `${versionId}.json`);
  await fs.writeFile(filePath, JSON.stringify(snapshot, null, 2), 'utf8');
  return true;
}

export async function listLocalVersionSnapshots(pageId, limitCount = 15) {
  const base = getLocalStoreDir();
  if (!base) return [];
  try {
    const dirPath = path.join(base, 'cms_versions', pageId);
    const files = await fs.readdir(dirPath);
    const items = [];
    for (const file of files) {
      if (!file.endsWith('.json')) continue;
      const raw = await fs.readFile(path.join(dirPath, file), 'utf8');
      items.push(JSON.parse(raw));
    }
    items.sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')));
    return items.slice(0, limitCount);
  } catch {
    return [];
  }
}

export async function getLocalVersionSnapshot(pageId, versionId) {
  const base = getLocalStoreDir();
  if (!base) return null;
  try {
    const filePath = path.join(base, 'cms_versions', pageId, `${versionId}.json`);
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
