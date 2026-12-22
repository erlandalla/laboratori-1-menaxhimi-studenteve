
# Arkitektura e Sistemit

## 1. Qëllimi

Ky dokument përshkruan arkitekturën logjike të
Sistemit të Menaxhimit të Studentëve.

## 2. Modeli arkitekturor

Sistemi përdor arkitekturën Client-Server dhe
organizimin logjik në shtresa (Layered Architecture).

## 3. Diagrami i arkitekturës

```mermaid
flowchart TD
    A[Perdoruesi] --> B[Presentation Layer]
    B --> C[Business Logic Layer]
    C --> D[Data Access Layer]
    D --> E[Supabase API]
    D --> F[Supabase Auth]
    E --> G[Row Level Security]
    F -. Identiteti i perdoruesit .-> G
    G --> H[(PostgreSQL)]
```

## 4. Përgjegjësitë e shtresave

| Shtresa | Përgjegjësia |
|---|---|
| Presentation | Ndërfaqja dhe ndërveprimi me përdoruesin |
| Business Logic | Validimi dhe rregullat e biznesit |
| Data Access | Komunikimi me bazën e të dhënave |
| Authentication | Identifikimi i përdoruesit |
| Authorization | Kontrolli i të drejtave të aksesit |
| Database | Ruajtja dhe integriteti i të dhënave |

## 5. Rrjedha e regjistrimit të studentit

```mermaid
sequenceDiagram
    actor P as Perdoruesi
    participant UI as Nderfaqja
    participant OOP as Menaxhuesi
    participant API as Supabase API
    participant DB as PostgreSQL

    P->>UI: Ploteson formularin
    UI->>OOP: Regjistro studentin
    OOP->>OOP: Valido te dhenat
    OOP->>API: Kerkese INSERT
    API->>DB: Kontrollo autorizimin dhe ruaj
    DB-->>API: Rezultati
    API-->>OOP: Pergjigjja
    OOP-->>UI: Rezultati i operacionit
    UI-->>P: Mesazh informues
```

## 6. Përfitimet e arkitekturës

- Ndarja e përgjegjësive.
- Modulariteti.
- Mirëmbajtja e kodit.
- Ripërdorimi i komponentëve.
- Lehtësimi i testimit.
- Kontrolli i centralizuar i të dhënave.
- Mundësia e zgjerimit të sistemit.

## 7. Kufizimet

Aplikacioni varet nga lidhja me internetin dhe
disponueshmëria e shërbimit Supabase.

Siguria varet nga konfigurimi i saktë i autentikimit,
privilegjeve PostgreSQL dhe politikave RLS.
