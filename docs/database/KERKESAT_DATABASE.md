
# Analiza e kërkesave të bazës së të dhënave

## Seminar-Laboratori 5
### Inxhinieri Programesh

**Projekti:** Sistemi i Menaxhimit të Studentëve

**Teknologjia:** PostgreSQL dhe Supabase

---

## 1. Hyrje

Ky dokument përshkruan kërkesat për projektimin,
implementimin dhe integrimin e një baze relacionale
të dhënash në Sistemin e Menaxhimit të Studentëve.

Versioni ekzistues përdor localStorage për ruajtjen
e të dhënave në shfletues.

Versioni i ri do të përdorë PostgreSQL,
të hostuar në platformën Supabase.

## 2. Qëllimi

Qëllimi është krijimi i një baze të dhënash
të strukturuar, relacionale dhe të aksesueshme online,
e cila mbështet funksionalitetet ekzistuese
dhe zgjerimin e mëtejshëm të sistemit.

## 3. Problemet e sistemit ekzistues

- Ruajtja e të dhënave vetëm në shfletues.
- Mungesa e identifikuesve unikë.
- Mungesa e marrëdhënieve ndërmjet entiteteve.
- Mungesa e integritetit referencial.
- Mungesa e kontrollit të aksesit.
- Kufizimet në raportimin e të dhënave.
- Mungesa e një sistemi relacional të ruajtjes.

## 4. Entitetet e sistemit

### 4.1 Studenti

Përfaqëson një student të regjistruar në sistem.

Atributet:

- id
- nr_matrikullimi
- emri
- mbiemri
- email
- grupi_id
- krijuar_me

### 4.2 Grupi

Përfaqëson grupin mësimor të studentëve.

Atributet:

- id
- emertimi
- viti_akademik

### 4.3 Lënda

Përfaqëson një lëndë mësimore.

Atributet:

- id
- kodi
- emertimi
- kredite

### 4.4 Regjistrimi

Përfaqëson regjistrimin e një studenti në një lëndë.

Atributet:

- id
- studenti_id
- lenda_id
- data_regjistrimit

## 5. Kërkesat funksionale

| ID | Kërkesa | Përshkrimi |
|---|---|---|
| RF-DB-01 | Regjistrimi i studentit | Sistemi duhet të ruajë studentë të rinj |
| RF-DB-02 | Leximi i studentëve | Sistemi duhet të shfaqë studentët |
| RF-DB-03 | Modifikimi | Sistemi duhet të ndryshojë të dhënat |
| RF-DB-04 | Fshirja | Sistemi duhet të mundësojë fshirjen e studentëve |
| RF-DB-05 | Menaxhimi i grupeve | Sistemi duhet të ruajë grupet mësimore |
| RF-DB-06 | Menaxhimi i lëndëve | Sistemi duhet të ruajë lëndët |
| RF-DB-07 | Regjistrimi në lëndë | Sistemi duhet të lidhë studentët me lëndët |
| RF-DB-08 | Kërkimi | Sistemi duhet të mundësojë kërkimin e studentëve |
| RF-DB-09 | Filtrimi | Sistemi duhet të filtrojë studentët sipas grupit |
| RF-DB-10 | Numërimi | Sistemi duhet të llogarisë numrin e studentëve |
| RF-DB-11 | Validimi | Sistemi duhet të refuzojë të dhënat e pavlefshme |
| RF-DB-12 | Parandalimi i dublikatave | Sistemi duhet të parandalojë regjistrimet e dyfishta |

## 6. Kërkesat jofunksionale

| ID | Kërkesa | Përshkrimi |
|---|---|---|
| RNF-DB-01 | Integriteti | Të dhënat duhet të jenë konsistente |
| RNF-DB-02 | Siguria | Aksesi duhet të kontrollohet |
| RNF-DB-03 | Disponueshmëria | Databaza duhet të jetë e aksesueshme online |
| RNF-DB-04 | Performanca | Kërkesat SQL duhet të ekzekutohen në mënyrë efikase |
| RNF-DB-05 | Mirëmbajtja | Struktura duhet të jetë e dokumentuar |
| RNF-DB-06 | Shkallëzueshmëria | Modeli duhet të mbështesë zgjerime të ardhshme |
| RNF-DB-07 | Privatësia | Të dhënat duhet të mbrohen nga aksesi i paautorizuar |

Disponueshmëria dhe performanca varen gjithashtu
nga kufizimet e platformës së hostimit.

## 7. Rregullat e biznesit

| ID | Rregulli |
|---|---|
| RB-DB-01 | Çdo student duhet të ketë identifikues unik |
| RB-DB-02 | Numri i matrikullimit duhet të jetë unik |
| RB-DB-03 | Email-i duhet të jetë unik |
| RB-DB-04 | Emri dhe mbiemri nuk duhet të jenë bosh |
| RB-DB-05 | Çdo student duhet t'i përkasë një grupi ekzistues |
| RB-DB-06 | Një grup mund të përmbajë shumë studentë |
| RB-DB-07 | Çdo lëndë duhet të ketë kod unik |
| RB-DB-08 | Kreditet duhet të jenë pozitive |
| RB-DB-09 | Një student mund të regjistrohet në shumë lëndë |
| RB-DB-10 | Një lëndë mund të ketë shumë studentë |
| RB-DB-11 | Studenti nuk mund të regjistrohet dy herë në të njëjtën lëndë |
| RB-DB-12 | Regjistrimi duhet të referojë një student dhe një lëndë ekzistuese |
| RB-DB-13 | Studentë të ndryshëm mund të kenë emër dhe mbiemër të njëjtë |

## 8. Marrëdhëniet ndërmjet entiteteve

### Grupi - Studenti

Marrëdhënie One-to-Many (1:N).

Një grup mund të ketë zero ose shumë studentë.

Çdo student i përket një grupi.

### Studenti - Lënda

Marrëdhënie Many-to-Many (N:M).

Një student mund të regjistrohet në shumë lëndë.

Një lëndë mund të ketë shumë studentë.

Marrëdhënia implementohet nëpërmjet
entitetit ndërmjetës Regjistrimi.

### Studenti - Regjistrimi

Marrëdhënie One-to-Many (1:N).

### Lënda - Regjistrimi

Marrëdhënie One-to-Many (1:N).

## 9. Teknologjitë e përzgjedhura

| Teknologjia | Përgjegjësia |
|---|---|
| PostgreSQL | Menaxhimi relacional i të dhënave |
| Supabase | Hostimi online dhe shërbimet API |
| SQL | Krijimi dhe manipulimi i të dhënave |
| REST API | Komunikimi me aplikacionin |
| JavaScript | Logjika e aplikacionit |
| Draw.io | Modelimi ERD |
| GitHub | Kontrolli i versioneve |
| StackBlitz | Mjedisi i zhvillimit |

## 10. Siguria e sistemit

Sistemi duhet të përdorë:

- Row Level Security (RLS).
- Politika të kontrollit të aksesit.
- Validimin e të dhënave.
- Kufizimet e databazës.
- Komunikimin nëpërmjet HTTPS.

Çelësat sekretë dhe fjalëkalimet nuk duhet
të publikohen në repository.

Në laborator do të përdoren vetëm të dhëna fiktive.

## 11. Kriteret e pranimit

- [ ] Entitetet janë identifikuar.
- [ ] Kërkesat janë dokumentuar.
- [ ] Rregullat e biznesit janë përcaktuar.
- [ ] Marrëdhëniet janë identifikuar.
- [ ] Diagrami ERD është ndërtuar.
- [ ] Databaza është normalizuar.
- [ ] Tabelat janë implementuar.
- [ ] Operacionet SQL janë testuar.
- [ ] Siguria është konfiguruar.
- [ ] Aplikacioni është integruar me databazën.

## 12. Përfundime

Analiza e kërkesave përbën fazën fillestare
të zhvillimit të bazës së të dhënave.

Rezultatet e kësaj faze do të përdoren
për modelimin konceptual, logjik dhe fizik
të databazës PostgreSQL.
