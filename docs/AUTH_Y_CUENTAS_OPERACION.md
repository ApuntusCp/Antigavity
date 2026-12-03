# Operación de Autenticación, Roles y Cuentas — GCA OS

## 1. Inicialización de cuentas Root (Bootstrap único)
Las cuentas `root` no están fijas en el código. Se inicializan una sola vez ejecutando localmente `scripts/bootstrap-root.js` con una clave de servicio de Firebase **fuera del repositorio** (se recomienda registrar **dos** cuentas `root`: la principal y una de respaldo):

```powershell
cd "X:\Aponte SAS\GranColinos\Pagina Web\Antigavity"
$env:GOOGLE_APPLICATION_CREDENTIALS="C:\ruta\segura\service-account.json"
node scripts/bootstrap-root.js --emails=brayan.aponte1502@gmail.com,respaldo.root@gmail.com
```
- Qué hace: siembra `roles/{rol}`, crea `access_allowlist/{email}` con `role: 'root'`, asigna los custom claims `{ role: 'root', modules: ['*'] }` y registra el evento en `audit_logs`.
- **Requisito de seguridad:** todas las cuentas `root` y `ceo` deben tener activada la **Verificación en 2 Pasos (2FA)** en su cuenta de Google.

## 2. Cómo dar de alta, cambiar rol y suspender cuentas (M13, solo Root)
1. Ingresa a `https://lagrancolinaarquitectos.com/admin` con **Continuar con Google** usando una cuenta `root`.
2. Abre **M13 · Gestión de Cuentas**.
3. **Alta:** ingresa el correo Google, nombre opcional y rol (`ceo`, `design_lead`, `site_obra`, `finance`, `creative`, `sales`), luego haz clic en **Autorizar**.
4. **Cambio de rol:** selecciona el nuevo rol en la tarjeta del usuario; el servidor actualiza `access_allowlist`, `users/{uid}` y los custom claims.
5. **Suspender:** haz clic en **Suspender**. El servidor deshabilita el usuario en Firebase Auth, revoca sus refresh tokens (cierre inmediato en todos los dispositivos), limpia sus claims y actualiza `status: 'suspended'`.

## 3. Recuperación de acceso de emergencia
- Si pierdes acceso a la cuenta `root` principal, inicia sesión con la **segunda cuenta `root` de respaldo** y suspende la comprometida desde M13.
- Si ambas cuentas requieren restablecimiento, ejecuta nuevamente `scripts/bootstrap-root.js` localmente con `GOOGLE_APPLICATION_CREDENTIALS`.

## 4. Despliegue de reglas y aplicación (requiere aprobación)
```powershell
cd "X:\Aponte SAS\GranColinos\Pagina Web\Antigavity"
# 1. Reglas unificadas (Firestore + Storage)
firebase deploy --project la-gran-colina-arquitectos --only firestore:rules,storage

# 2. Tienda + Panel (/admin) en Vercel
vercel --yes --force
vercel promote <preview-url> --yes
```

## 5. Checklist de verificación manual por rol
- **No autorizado / fuera de lista blanca:** inicia sesión con Google → recibe rechazo claro y la sesión se cierra automáticamente (`audit_logs` registra `login_rejected`).
- **Root:** accede a todos los módulos, M13 Gestión de Cuentas y en M16 ve y ejecuta **"Publicar en vivo"**.
- **CEO:** accede a todos los módulos operativos excepto M13 y publicar en vivo (solo borradores).
- **design_lead / creative / sales:** ve solo sus módulos asignados y en M16 puede guardar borradores y previsualizar, pero **"Publicar en vivo"** está deshabilitado/oculto (y el servidor devuelve `403`).
- **site_obra / finance:** ve solo sus módulos; sin acceso a M13 ni a publicar en M16.
- **Suspendido:** al suspender desde M13, su siguiente petición a `/api/admin/*` recibe `401` y su sesión se cierra.
