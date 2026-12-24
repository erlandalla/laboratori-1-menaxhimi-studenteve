
# Arkitektura e Backend-it

## 1. Modeli arkitekturor

Sistemi përdor arkitekturën Client-Server
dhe organizimin logjik në shtresa.

Backend-i implementohet me Node.js dhe
framework-un Express.js.

## 2. Diagrami i arkitekturës

```mermaid
flowchart TD
    A[Frontend] --> B[Express Server]
    B --> C[Middleware]
    C --> D[Routes]
    D --> E[Controllers]
    E --> F[Services]
    F --> G[Repositories]
    G --> H[Supabase API]
    H --> I[(PostgreSQL)]
```

## 3. Përgjegjësitë e komponentëve

| Komponenti | Përgjegjësia |
|---|---|
| Server | Pranon kërkesat HTTP. |
| Routes | Lidh endpoint-et me controllers. |
| Controllers | Menaxhon kërkesat dhe përgjigjet. |
| Services | Zbaton logjikën e biznesit. |
| Repositories | Komunikon me databazën. |
| Middleware | Autentikon dhe validon kërkesat. |
| Database | Ruan dhe garanton integritetin e të dhënave. |

## 4. Struktura e planifikuar

    backend/
    ├── package.json
    ├── package-lock.json
    ├── .env.example
    └── src/
        ├── server.js
        ├── app.js
        ├── config/
        ├── routes/
        ├── controllers/
        ├── services/
        ├── repositories/
        ├── middleware/
        └── utils/

## 5. Rrjedha e regjistrimit

```mermaid
sequenceDiagram
    actor P as Perdoruesi
    participant UI as Frontend
    participant API as Express API
    participant M as Middleware
    participant S as Service
    participant R as Repository
    participant DB as PostgreSQL

    P->>UI: Ploteson formularin
    UI->>API: POST /api/studentet
    API->>M: Verifiko identitetin dhe kerkesen
    M->>S: Kerkesa e autorizuar
    S->>R: Regjistro studentin
    R->>DB: INSERT nepermjet Supabase API
    DB-->>R: Rekordi i krijuar
    R-->>S: Rezultati
    S-->>API: Studenti
    API-->>UI: 201 Created
    UI-->>P: Mesazh suksesi
```

## 6. Siguria

Backend-i verifikon token-in e autentikimit.

Komunikimi me Supabase realizohet duke
respektuar identitetin dhe privilegjet
e përdoruesit.

Politikat RLS të PostgreSQL mbeten aktive.

Nuk përdoret service role për operacionet
e zakonshme të përdoruesve.

Fjalëkalimet dhe çelësat sekretë nuk
publikohen në GitHub.

## 7. Përfitimet

- Ndarja e përgjegjësive.
- Modulariteti.
- Mirëmbajtja e kodit.
- Testimi i pavarur i Backend-it.
- Centralizimi i logjikës së biznesit.
- Mundësia e zgjerimit të sistemit.
