
# Arkitektura OOP dhe integrimi me PostgreSQL

## Seminar-Laboratori 5
### Inxhinieri Programesh

**Projekti:** Sistemi i Menaxhimit të Studentëve

**Faza:** Commit 07

## 1. Qëllimi

Përshtatja e arkitekturës së orientuar nga objektet
për komunikimin me databazën PostgreSQL në Supabase.

## 2. Arkitektura

Sistemi ndahet në shtresat:

- Presentation Layer
- Business Logic Layer
- Data Access Layer
- Database Layer

## 3. Klasat

| Klasa | Përgjegjësia |
|---|---|
| StudentiDB | Modelimi dhe validimi i studentit |
| Autentikimi | Identifikimi dhe sesioni |
| RuajtjaDatabase | Komunikimi me PostgreSQL |
| MenaxhuesiStudenteveDB | Logjika e biznesit |

## 4. Parimet OOP

### Enkapsulimi

Atributet private mbrohen nga aksesi direkt.

### Abstragimi

Komunikimi me databazën fshihet pas metodave
të klasës RuajtjaDatabase.

### Repository Pattern

Logjika e ruajtjes ndahet nga logjika e biznesit.

### Dependency Injection

Menaxhuesi merr objektin e ruajtjes
nëpërmjet konstruktorit.

## 5. Diagrami i klasave

![Diagrami UML](diagrami-klasave-db.png)

[Diagrami i editueshëm](diagrami-klasave-db.drawio)

## 6. Skedarët e implementimit

- [Politikat CRUD](../../database/09_autorizimi_crud.sql)
- [StudentiDB](../../js/studentiDB.js)
- [Autentikimi](../../js/autentikimi.js)
- [RuajtjaDatabase](../../js/ruajtjaDatabase.js)
- [MenaxhuesiStudenteveDB](../../js/menaxhuesiStudenteveDB.js)

## 7. Siguria

Autentikimi realizohet me Supabase Auth.

Autorizimi realizohet me privilegjet PostgreSQL
dhe politikat Row Level Security.

Aksesi anonim është bllokuar.

Vetëm përdoruesi me UUID të autorizuar
mund të kryejë operacione CRUD mbi studentët.

Grupet, lëndët dhe regjistrimet janë vetëm
për lexim nga aplikacioni.

Fshirja e studentit fshin edhe regjistrimet
e tij në lëndë përmes ON DELETE CASCADE.

## 8. Operacionet CRUD

| Operacioni | Metoda |
|---|---|
| CREATE | regjistroStudentin() |
| READ | merrStudentet() |
| UPDATE | modifikoStudentin() |
| DELETE | fshiStudentin() |

## 9. Testet e automatizuara

| ID | Testi | Statusi |
|---|---|---|
| DB-TC-32 | Autentikimi | Për t'u testuar |
| DB-TC-33 | Krijimi i objektit | Për t'u testuar |
| DB-TC-34 | Validimi i emailit | Për t'u testuar |
| DB-TC-35 | Leximi i grupeve | Për t'u testuar |
| DB-TC-36 | Leximi i studentëve | Për t'u testuar |
| DB-TC-37 | Regjistrimi | Për t'u testuar |
| DB-TC-38 | Leximi sipas ID | Për t'u testuar |
| DB-TC-39 | Refuzimi i dublikatës | Për t'u testuar |
| DB-TC-40 | Modifikimi | Për t'u testuar |
| DB-TC-41 | Kërkimi | Për t'u testuar |
| DB-TC-42 | Fshirja | Për t'u testuar |
| DB-TC-43 | Numri përfundimtar | Për t'u testuar |

## 10. Raporti i testimit

Data:

Testet totale: 12

PASS:

FAIL:

Përqindja e suksesit:

## 11. Verifikimi i sigurisë

- [ ] Aksesi anonim është refuzuar.
- [ ] Përdoruesi i autorizuar mund të kryejë CRUD.
- [ ] Përdoruesi tjetër nuk autorizohet.
- [ ] RLS është aktiv.
- [ ] Fjalëkalimet nuk janë publikuar.

## 12. Kufizimet

Aplikacioni kryesor vazhdon të përdorë
arkitekturën e mëparshme LocalStorage.

Klasat e reja përdorin PostgreSQL.

Testimi kryhet me të dhëna fiktive.

Testet CRUD përdorin kërkesa të veçanta HTTP
dhe pastrim të rekordit të testimit.

Kërkimi realizohet në JavaScript mbi listën
e marrë nga databaza.

Autorizimi është konfiguruar për një
përdorues të përcaktuar të laboratorit.

## 13. Përfundime

Arkitektura OOP është përgatitur për integrimin
me ndërfaqen kryesore të aplikacionit.

Faza pasuese është integrimi i ndërfaqes
me klasat e reja dhe databazën PostgreSQL.
