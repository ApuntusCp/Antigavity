export const VALID_ROLES = [
  'root',
  'ceo',
  'design_lead',
  'site_obra',
  'finance',
  'creative',
  'sales',
];

export const ROLE_DEFINITIONS = {
  root: {
    id: 'root',
    label: 'Administrador Raíz (Propietario)',
    description: 'Control total del sistema, gestión de cuentas (M13) y publicación en vivo en la tienda.',
    modules: ['*'],
    canPublishStore: true,
    canSaveDraft: true,
    canManageUsers: true,
  },
  ceo: {
    id: 'ceo',
    label: 'CEO / Director Ejecutivo',
    description: 'Acceso completo a módulos operativos excepto Gestión de Cuentas (M13) y publicación en vivo.',
    modules: [
      'inicio',
      'calculadoras',
      'radar',
      'plataformas',
      'gca_web_draft',
      'softwares',
      'menu_catalogos',
      'finanzas',
      'ventas',
      'proyectos',
      'tecnica',
      'obras',
      'diseno',
      'creatividad',
      'marketing',
      'estrategia',
      'cronograma',
      'umma',
    ],
    canPublishStore: false,
    canSaveDraft: true,
    canManageUsers: false,
  },
  design_lead: {
    id: 'design_lead',
    label: 'Arq. Líder de Diseño',
    description: 'Diseño, técnica, proyectos y borradores web.',
    modules: ['diseno', 'tecnica', 'proyectos', 'gca_web_draft'],
    canPublishStore: false,
    canSaveDraft: true,
    canManageUsers: false,
  },
  site_obra: {
    id: 'site_obra',
    label: 'Residente de Obra',
    description: 'Obras, cronograma y técnica.',
    modules: ['obras', 'tecnica', 'cronograma'],
    canPublishStore: false,
    canSaveDraft: false,
    canManageUsers: false,
  },
  finance: {
    id: 'finance',
    label: 'Directora Financiera',
    description: 'Finanzas y ventas.',
    modules: ['finanzas', 'ventas'],
    canPublishStore: false,
    canSaveDraft: false,
    canManageUsers: false,
  },
  creative: {
    id: 'creative',
    label: 'Especialista Creativo',
    description: 'Diseño, renders y borradores web.',
    modules: ['diseno', 'creatividad', 'gca_web_draft'],
    canPublishStore: false,
    canSaveDraft: true,
    canManageUsers: false,
  },
  sales: {
    id: 'sales',
    label: 'Ejecutivo Comercial',
    description: 'Ventas, CRM/marketing y borradores web.',
    modules: ['ventas', 'marketing', 'gca_web_draft'],
    canPublishStore: false,
    canSaveDraft: true,
    canManageUsers: false,
  },
};

export function isValidRole(role) {
  return typeof role === 'string' && VALID_ROLES.includes(role);
}

/**
 * Construye los custom claims mínimos (< 1000 bytes) para Firebase Auth.
 */
export function buildClaimsForRole(role) {
  const def = ROLE_DEFINITIONS[role];
  if (!def) return {};
  return {
    role: def.id,
    modules: def.modules,
  };
}

export function canPublishStore(auth) {
  return Boolean(auth && auth.role === 'root');
}

export function canSaveDraft(auth) {
  if (!auth?.role) return false;
  return Boolean(ROLE_DEFINITIONS[auth.role]?.canSaveDraft);
}

export function canManageUsers(auth) {
  return Boolean(auth && auth.role === 'root');
}

export function normalizeEmailKey(email) {
  return String(email || '').trim().toLowerCase();
}
