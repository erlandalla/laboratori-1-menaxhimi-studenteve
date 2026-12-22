
# Siguria dhe lidhja me Supabase

## Seminar-Laboratori 5
### Inxhinieri Programesh

**Projekti:** Sistemi i Menaxhimit të Studentëve

**Faza:** Commit 06

## 1. Qëllimi

Implementimi i komunikimit ndërmjet aplikacionit
JavaScript dhe databazës PostgreSQL në Supabase.

## 2. Teknologjitë

- HTML5
- CSS3
- JavaScript ES Modules
- Supabase JavaScript Client v2
- REST API
- HTTPS
- JSON
- PostgreSQL
- Row Level Security

## 3. Arkitektura

```mermaid
flowchart TD
    A[Frontend HTML CSS JavaScript]
    B[Supabase JavaScript Client]
    C[REST API - PostgREST]
    D[Privilegjet dhe RLS]
    E[(PostgreSQL)]

    A <--> B
    B <--> C
    C <--> D
    D <--> E
```

## 4. Skedarët

- [Politikat e sigurisë](../../database/08_politikat_sigurise.sql)
- [Konfigurimi](../../js/supabaseConfig.js)
- [Supabase Client](../../js/supabaseClient.js)
- [Ndërfaqja e testimit](../../tests/database.html)
- [Testet e integrimit](../../tests/testetDatabase.js)

## 5. Konfigurimi

Lidhja realizohet duke përdorur:

- Project URL
- Publishable API Key ose anon key

Çelësat sekretë dhe fjalëkalimet e databazës
nuk duhet të publikohen në frontend.

## 6. Siguria

RLS është aktiv në katër tabelat.

Në këtë fazë lejohen vetëm operacionet SELECT
për rolet anon dhe authenticated.

| Operacioni | Statusi |
|---|---|
| SELECT | Lejohet |
| INSERT | Bllokohet |
| UPDATE | Bllokohet |
| DELETE | Bllokohet |

Politikat e leximit janë të përkohshme
dhe përdoren vetëm me të dhëna fiktive.

## 7. Programimi asinkron

Komunikimi me databazën realizohet
nëpërmjet funksioneve async dhe await.

Gabimet trajtohen me try, catch dhe finally.

## 8. Funksionet e implementuara

- kontrolloLidhjen()
- merrStudentet()
- merrGrupet()
- merrLendet()
- merrRegjistrimet()
- merrStudentetMeGrupet()

## 9. Testet e integrimit

| ID | Testi | Statusi |
|---|---|---|
| DB-TC-25 | Lidhja me Supabase | Për t'u testuar |
| DB-TC-26 | Leximi i studentëve | Për t'u testuar |
| DB-TC-27 | Leximi i grupeve | Për t'u testuar |
| DB-TC-28 | Leximi i lëndëve | Për t'u testuar |
| DB-TC-29 | Leximi i regjistrimeve | Për t'u testuar |
| DB-TC-30 | Marrëdhënia student-grup | Për t'u testuar |
| DB-TC-31 | Bllokimi i UPDATE | Për t'u testuar |

## 10. Raporti i testimit

Data:

Testet totale: 7

PASS:

FAIL:

Përqindja e suksesit:

## 11. Kriteret e pranimit

- [ ] Është konfiguruar Supabase Client.
- [ ] Janë implementuar politikat RLS.
- [ ] Është realizuar lidhja me databazën.
- [ ] Janë lexuar të katër tabelat.
- [ ] Janë verifikuar marrëdhëniet.
- [ ] Është testuar bllokimi i UPDATE.
- [ ] Janë dokumentuar rezultatet.

## 12. Kufizimet

Aplikacioni kryesor vazhdon të përdorë LocalStorage.

Faqja e testimit përdor PostgreSQL.

Autentikimi dhe autorizimi individual
nuk janë implementuar ende.

Testet presin të dhënat fillestare të laboratorit.

Politikat publike nuk janë të përshtatshme
për të dhëna reale personale.

## 13. Përfundime

Shtresa e komunikimit me databazën është
përgatitur për integrimin me arkitekturën OOP.

Në fazën pasuese do të përshtaten klasat
e sistemit për ruajtjen në PostgreSQL.
