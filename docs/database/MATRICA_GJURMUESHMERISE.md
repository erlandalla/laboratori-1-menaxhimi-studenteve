
# Matrica e gjurmueshmërisë së kërkesave

## Seminar-Laboratori 5

## 1. Kërkesat funksionale

| ID | Kërkesa | Implementimi | Testi | Mbulimi |
|---|---|---|---|---|
| RF-DB-01 | Regjistrimi | regjistroStudentin() | SYS-TC-10, UAT-03 | I plotë |
| RF-DB-02 | Leximi | merrStudentet() | SYS-TC-06, SYS-TC-11 | I plotë |
| RF-DB-03 | Modifikimi | modifikoStudentin() | SYS-TC-12, UAT-07 | I plotë |
| RF-DB-04 | Fshirja | fshiStudentin() | SYS-TC-18, UAT-12 | I plotë |
| RF-DB-05 | Grupet | merrGrupet() | SYS-TC-07 | I pjesshëm |
| RF-DB-06 | Lëndët | merrLendet() | SYS-TC-08 | I pjesshëm |
| RF-DB-07 | Regjistrimet | merrRegjistrimet() | SYS-TC-09 | I pjesshëm |
| RF-DB-08 | Kërkimi | filtroStudentet() | UAT-09 | I plotë |
| RF-DB-09 | Filtrimi | filtroStudentet() | UAT-10 | I plotë |
| RF-DB-10 | Numërimi | ngarkoTeDhenat() | Kontroll SQL dhe UI | I plotë |
| RF-DB-11 | Validimi | StudentiDB dhe Constraints | UAT-04, UAT-05 | I pjesshëm |
| RF-DB-12 | Dublikatat | UNIQUE Constraints | SYS-TC-14, SYS-TC-15 | I plotë |

## 2. Kërkesat jofunksionale

| ID | Kërkesa | Mekanizmi | Verifikimi |
|---|---|---|---|
| RNF-DB-01 | Integriteti | PK, FK, UNIQUE, CHECK | SQL dhe testet CRUD |
| RNF-DB-02 | Siguria | Auth dhe RLS | SYS-TC-13, 16, 17 |
| RNF-DB-03 | Disponueshmëria | Supabase | Testimi i lidhjes |
| RNF-DB-04 | Performanca | Indekse dhe async | Matje orientuese |
| RNF-DB-05 | Mirëmbajtja | Arkitektura OOP | Code Review |
| RNF-DB-06 | Shkallëzueshmëria | Modeli relacional | Analizë arkitekturore |
| RNF-DB-07 | Privatësia | RLS dhe autorizimi | Testimi i aksesit |

## 3. Interpretimi

Mbulimi i plotë tregon se funksionaliteti
është implementuar dhe ka raste testimi.

Ai nuk nënkupton automatikisht që testet
kanë kaluar.

Mbulimi i pjesshëm tregon se vetëm një
pjesë e kërkesës është implementuar
ose verifikuar.

Grupet, lëndët dhe regjistrimet
menaxhohen në nivel databaze, ndërsa
ndërfaqja aktuale ofron leximin e tyre.

Kërkesat e performancës, disponueshmërisë
dhe shkallëzueshmërisë kërkojnë testime
shtesë për verifikim të plotë.

## 4. Statusi përfundimtar

Statusi përcaktohet pas ekzekutimit
dhe dokumentimit të testeve.
