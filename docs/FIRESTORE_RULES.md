# Reglas unificadas de Firestore y Storage (Fuente única de verdad)

- **Proyecto Firebase compartido:** `la-gran-colina-arquitectos`
- **Fuente única de verdad:**
  - `X:\Aponte SAS\GranColinos\Pagina Web\Antigavity\firestore.rules`
  - `X:\Aponte SAS\GranColinos\Pagina Web\Antigavity\storage.rules`
  - `X:\Aponte SAS\GranColinos\Pagina Web\Antigavity\firebase.json`
- El archivo duplicado `GCA/firestore.rules` fue eliminado para evitar que despliegues desde GCA pisen las reglas de la tienda (y viceversa).

## Cómo probar en local con el emulador
```powershell
cd "X:\Aponte SAS\GranColinos\Pagina Web\Antigavity"
firebase emulators:exec --project la-gran-colina-arquitectos --only auth,firestore,storage "node tests/firestore-storage-rules.test.mjs"
```

## Cómo desplegar (solo cuando el propietario lo apruebe)
```powershell
cd "X:\Aponte SAS\GranColinos\Pagina Web\Antigavity"
firebase deploy --project la-gran-colina-arquitectos --only firestore:rules,storage
```
