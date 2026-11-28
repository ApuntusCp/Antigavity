# SECURITY.md — Seguridad Web (`/Umma_Arquitecta/`)

## Controles Aplicados
1. **Cabeceras HTTP (`next.config.mjs`):** `Content-Security-Policy` restrictiva, `Strict-Transport-Security` (2 años + preload), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
2. **Cero Secretos en Cliente:** Las llaves de Bold (`BOLD_WEBHOOK_SECRET`), Firebase Admin y licencias residen exclusivamente en variables de entorno de servidor.
3. **Protección de Formularios:** Honeypot anti-spam, sanitización contra XSS y rate-limiting por IP en `/api/umma/support`.
4. **Descargas Protegidas:** Los paquetes instaladores nunca se alojan en `/public/`; la entrega se realiza mediante URLs temporales firmadas tras validación de pago/licencia.
5. **Licencia Blender:** La extensión para Blender se distribuye bajo `GPL-3.0-or-later`; el valor comercial reside en las licencias de servicio, soporte y créditos.
