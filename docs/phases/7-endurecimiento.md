# Fase 7 — Endurecimiento, Seguridad y Plan de Despliegue

## 1. Checklist de Seguridad Verificada
- Autenticación admin obligatoria (`401` sin sesión, `403` sin rol admin) en `/api/admin/save`, `/api/admin/versions`, `/api/admin/restore`, `/api/admin/media`.
- Sanitización contra XSS/HTML arbitrario (`<script>`, `<iframe>`, `javascript:`, `onerror=`) con rechazo `400`.
- Validación de MIME (`PNG/JPG/WEBP/AVIF/MP4/WEBM`) y tamaño máximo (`5 MB` imagen / `40 MB` video) en `/api/admin/media`.
- Bloqueo WCAG AA (`< 4.5:1`) en servidor y UI de M16.
- Tokens de vista previa firmados con HMAC-SHA256 y `crypto.timingSafeEqual`.

## 2. Plan de Despliegue Seguro (Solo bajo aprobación explícita)
1. **Respaldo previo**: exportar `cms_pages/*_production` en Firestore antes de fusionar `feat/cms-sync-design-v2` a `main`.
2. **Merge y Preview**: fusionar `feat/cms-sync-design-v2` → `main` y desplegar Preview en Vercel (`vercel --yes`) para verificación final.
3. **Promoción a Producción**: `vercel promote <preview-url> --yes` y comprobar HTTP `200` en `/`, `/Umma_Arquitecta`, `/negocios`, `/shop` y `/GCA-Admin/`.
4. **Reversión inmediata**: en caso de anomalía, usar `vercel rollback` o restaurar la versión previa desde `/api/admin/restore` / historial de M16.
