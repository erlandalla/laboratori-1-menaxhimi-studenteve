
# Kërkesat e Backend-it

## 1. Informacioni akademik

- Universiteti: Universiteti Politeknik i Tiranës
- Fakulteti: Fakulteti i Gjeologjisë dhe i Minierave
- Lënda: Inxhinieri Programesh
- Pedagogu: MSc. Erland Alla
- Laboratori: 06
- Commit: 01
- Viti akademik: 2026-2027

## 2. Qëllimi

Projektimi dhe implementimi i një Backend-i
me Node.js dhe Express.js për Sistemin e
Menaxhimit të Studentëve.

Backend-i do të ofrojë një REST API për
komunikimin ndërmjet Frontend-it dhe
bazës relacionale PostgreSQL në Supabase.

## 3. Kërkesat funksionale

| ID | Përshkrimi |
|---|---|
| RF-BE-01 | Sistemi duhet të ekzekutojë një server HTTP. |
| RF-BE-02 | Sistemi duhet të ofrojë kontrollin e statusit të serverit. |
| RF-BE-03 | Sistemi duhet të shfaqë listën e studentëve. |
| RF-BE-04 | Sistemi duhet të lexojë studentin sipas ID-së. |
| RF-BE-05 | Sistemi duhet të regjistrojë studentë. |
| RF-BE-06 | Sistemi duhet të modifikojë studentë. |
| RF-BE-07 | Sistemi duhet të fshijë studentë. |
| RF-BE-08 | Sistemi duhet të lexojë grupet. |
| RF-BE-09 | Sistemi duhet të lexojë lëndët. |
| RF-BE-10 | Sistemi duhet të lexojë regjistrimet. |
| RF-BE-11 | Sistemi duhet të validojë kërkesat HTTP. |
| RF-BE-12 | Sistemi duhet të menaxhojë gabimet. |
| RF-BE-13 | Sistemi duhet të verifikojë autentikimin. |
| RF-BE-14 | Sistemi duhet të kontrollojë autorizimin. |
| RF-BE-15 | Sistemi duhet të mundësojë kërkimin dhe filtrimin e studentëve. |

## 4. Kërkesat jofunksionale

| ID | Kategoria | Përshkrimi |
|---|---|---|
| RNF-BE-01 | Siguria | Endpoint-et e mbrojtura kërkojnë autentikim dhe autorizim. |
| RNF-BE-02 | Modulariteti | Kodi ndahet në Routes, Controllers, Services dhe Middleware. |
| RNF-BE-03 | Mirëmbajtja | Komponentët kanë përgjegjësi të përcaktuara. |
| RNF-BE-04 | Performanca | Operacionet me databazën realizohen në mënyrë asinkrone. |
| RNF-BE-05 | Integriteti | Ruhen kufizimet dhe relacionet ekzistuese PostgreSQL. |
| RNF-BE-06 | Ndërveprueshmëria | API përdor HTTP dhe JSON. |
| RNF-BE-07 | Testueshmëria | Endpoint-et mund të testohen në mënyrë të pavarur. |
| RNF-BE-08 | Konfigurimi | Konfigurimet menaxhohen me variabla mjedisi. |
| RNF-BE-09 | Privatësia | Kredencialet sekrete nuk publikohen në repository. |
| RNF-BE-10 | Dokumentimi | Endpoint-et dhe përgjigjet HTTP dokumentohen. |

## 5. Rregullat e biznesit

- Numri i matrikullimit duhet të jetë unik.
- Emaili duhet të jetë unik.
- Emri dhe mbiemri nuk duhet të jenë bosh.
- Studenti duhet t'i përkasë një grupi ekzistues.
- Studentë të ndryshëm mund të kenë të njëjtin emër.
- Operacionet e mbrojtura kërkojnë autorizim.
- Politikat RLS të databazës duhet të respektohen.
- Të dhënat laboratorike duhet të jenë fiktive.

## 6. Kufizimet

Në këtë laborator nuk ndryshohet modeli
relacional i bazës së të dhënave.

Nuk implementohen ende rolet e avancuara,
moduli i notave dhe publikimi në Production.

Këto funksionalitete trajtohen në laboratorët
pasardhës.

## 7. Kriteret e pranimit

- Serveri HTTP ekzekutohet me sukses.
- REST API komunikon me Supabase.
- Operacionet CRUD funksionojnë.
- Kërkesat e pavlefshme trajtohen.
- Aksesi i paautorizuar refuzohet.
- Frontend-i komunikon me Backend-in.
- Testet dhe dokumentacioni janë të disponueshme.
