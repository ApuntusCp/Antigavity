export function isNonEmptyPlainObject(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  return Object.values(value).some((v) => v !== undefined);
}

export function formatZodFieldErrors(zodError, prefix = '') {
  if (!zodError?.issues || !Array.isArray(zodError.issues)) return [];
  return zodError.issues.map((issue) => {
    const pathParts = Array.isArray(issue.path) ? issue.path.map(String) : [];
    const fullPath = [prefix, ...pathParts].filter(Boolean).join('.');
    return {
      path: fullPath || prefix || 'root',
      message: issue.message || 'Valor inválido.',
    };
  });
}

function mergeBlockContent(existingContent, incomingContent) {
  const base = isNonEmptyPlainObject(existingContent) ? existingContent : {};
  const next = isNonEmptyPlainObject(incomingContent) ? incomingContent : {};
  return { ...base, ...next };
}

/**
 * Fusiona los bloques globales entrantes sobre los existentes en `global_production`
 * para que un payload parcial o con llaves vacías nunca borre configuración existente.
 */
export function mergeGlobalBlocks(existingDoc, incomingGlobal = {}) {
  const existingBlocks = Array.isArray(existingDoc?.blocks) ? existingDoc.blocks : [];
  const getExisting = (type) => existingBlocks.find((b) => b.type === type)?.content || {};

  const headerNext = isNonEmptyPlainObject(incomingGlobal.header)
    ? mergeBlockContent(getExisting('header_config'), incomingGlobal.header)
    : getExisting('header_config');

  const footerNext = isNonEmptyPlainObject(incomingGlobal.footer)
    ? mergeBlockContent(getExisting('footer_config'), incomingGlobal.footer)
    : getExisting('footer_config');

  const marqueeNext = isNonEmptyPlainObject(incomingGlobal.marquee)
    ? mergeBlockContent(getExisting('marquee_config'), incomingGlobal.marquee)
    : getExisting('marquee_config');

  const tokensNext = isNonEmptyPlainObject(incomingGlobal.designTokens)
    ? mergeBlockContent(getExisting('design_tokens'), incomingGlobal.designTokens)
    : getExisting('design_tokens');

  return [
    { type: 'header_config', content: headerNext },
    { type: 'footer_config', content: footerNext },
    { type: 'marquee_config', content: marqueeNext },
    { type: 'design_tokens', content: tokensNext },
  ];
}
