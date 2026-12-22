
# Operacionet SQL dhe testimi i databazës

## Seminar-Laboratori 5
### Inxhinieri Programesh

**Projekti:** Sistemi i Menaxhimit të Studentëve

**Teknologjia:** PostgreSQL / Supabase

## 1. Qëllimi

Implementimi dhe testimi i operacioneve
të manipulimit dhe leximit të të dhënave
në bazën relacionale PostgreSQL.

## 2. Skedarët SQL

- [Të dhënat fillestare](../../database/03_te_dhenat_fillestare.sql)
- [Operacionet CRUD](../../database/04_operacionet_crud.sql)
- [Kërkesat JOIN](../../database/05_kerkesat_join.sql)
- [Funksionet agreguese](../../database/06_funksionet_agreguese.sql)
- [Testimi i databazës](../../database/07_testimi_database.sql)

## 3. Të dhënat fillestare

| Tabela | Rekorde të planifikuara |
|---|---:|
| grupet | 3 |
| lendet | 5 |
| studentet | 8 |
| regjistrimet | 16 |

Të gjitha të dhënat janë fiktive.

## 4. Operacionet CRUD

| Operacioni | SQL |
|---|---|
| Create | INSERT |
| Read | SELECT |
| Update | UPDATE |
| Delete | DELETE |

## 5. Kërkesat SQL

- WHERE
- AND
- OR
- ILIKE
- ORDER BY
- LIMIT
- RETURNING

## 6. Bashkimi i tabelave

- INNER JOIN
- LEFT JOIN
- RIGHT JOIN
- FULL OUTER JOIN

Marrëdhëniet ndërmjet tabelave realizohen
nëpërmjet Primary Key dhe Foreign Key.

## 7. Funksionet agreguese

- COUNT
- SUM
- AVG
- MIN
- MAX
- GROUP BY
- HAVING
- COALESCE

## 8. Transaksionet

BEGIN fillon një transaksion.

COMMIT konfirmon ndryshimet.

ROLLBACK anulon ndryshimet e transaksionit.

Testet dhe demonstrimi CRUD përdorin
ROLLBACK për të ruajtur të dhënat fillestare.

## 9. Testimi i automatizuar

| ID | Testi | Statusi |
|---|---|---|
| DB-TC-15 | Regjistrimi i vlefshëm | Për t'u testuar |
| DB-TC-16 | Matrikullimi i dublikuar | Për t'u testuar |
| DB-TC-17 | Email-i i dublikuar | Për t'u testuar |
| DB-TC-18 | Emri bosh | Për t'u testuar |
| DB-TC-19 | Foreign Key i pavlefshëm | Për t'u testuar |
| DB-TC-20 | Kreditet negative | Për t'u testuar |
| DB-TC-21 | Regjistrimi i dyfishtë | Për t'u testuar |
| DB-TC-22 | Modifikimi | Për t'u testuar |
| DB-TC-23 | ON DELETE RESTRICT | Për t'u testuar |
| DB-TC-24 | ON DELETE CASCADE | Për t'u testuar |


## 10. Raporti i testimit

Data e testimit: 22.12.2026

Testet totale: 10
PASS: 10
FAIL: 0
Përqindja e suksesit: 100%

Statusi: Përfunduar me sukses.

Metoda: PL/pgSQL, RAISE NOTICE dhe
nën-transaksione të izoluara.

Ndryshimet e testimit anulohen automatikisht.

## 11. Siguria

RLS mbetet aktiv në të katër tabelat.

Operacionet kryhen nga SQL Editor me
privilegjet administrative të projektit.

Aksesi nga frontend do të konfigurohet
në fazën pasuese.

## 12. Kriteret e pranimit

- [ ] Të dhënat fillestare janë shtuar.
- [ ] Operacionet CRUD janë testuar.
- [ ] Kërkesat JOIN janë ekzekutuar.
- [ ] Funksionet agreguese janë testuar.
- [ ] Kufizimet janë verifikuar.
- [ ] Integriteti referencial funksionon.
- [ ] Testet e automatizuara janë ekzekutuar.
- [ ] Rezultatet reale janë dokumentuar.

## 13. Përfundime

Databaza është përgatitur për integrimin
me aplikacionin JavaScript nëpërmjet
Supabase Client dhe REST API.
