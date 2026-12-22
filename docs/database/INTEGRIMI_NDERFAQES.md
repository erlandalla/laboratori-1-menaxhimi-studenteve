
# Integrimi i ndërfaqes me PostgreSQL

## Seminar-Laboratori 5
### Inxhinieri Programesh

**Projekti:** Sistemi i Menaxhimit të Studentëve

**Faza:** Commit 08

## 1. Qëllimi

Integrimi i ndërfaqes së aplikacionit me
arkitekturën OOP dhe databazën PostgreSQL.

## 2. Skedarët e modifikuar

- [index.html](../../index.html)
- [styles.css](../../css/styles.css)
- [script.js](../../js/script.js)

## 3. Arkitektura

Aplikacioni përbëhet nga katër shtresa:

- Presentation Layer
- Business Logic Layer
- Data Access Layer
- Database Layer

Ndërfaqja komunikon me klasën
MenaxhuesiStudenteveDB.

Klasa RuajtjaDatabase realizon komunikimin
me PostgreSQL nëpërmjet Supabase Client.

## 4. Funksionalitetet

- Autentikimi me email dhe fjalëkalim.
- Menaxhimi i sesionit.
- Regjistrimi i studentëve.
- Leximi i studentëve.
- Modifikimi i studentëve.
- Fshirja me konfirmim.
- Kërkimi sipas emrit, matrikullimit dhe emailit.
- Filtrimi sipas grupit.
- Numërimi i studentëve.
- Statistikat e databazës.
- Rifreskimi i të dhënave.
- Mesazhet e suksesit dhe gabimeve.
- Responsive Design.

## 5. Menaxhimi i gjendjes

Gjendja e aplikacionit ruhet në një objekt
JavaScript që përmban përdoruesin, studentët,
grupet dhe statusin e operacioneve.

## 6. Programimi asinkron

Komunikimi me databazën realizohet me
async dhe await.

Promise.all përdoret për ngarkimin paralel
të të dhënave të pavarura.

## 7. Siguria

Aplikacioni përdor Supabase Auth dhe RLS.

Vetëm përdoruesi i autorizuar mund të
kryejë operacione CRUD mbi studentët.

Të dhënat paraqiten me textContent për të
shmangur interpretimin e tyre si HTML.

Fshirja kërkon konfirmimin e përdoruesit.

## 8. Persistenca

Studentët ruhen në PostgreSQL.

LocalStorage nuk përdoret më për ruajtjen
e rekordeve të studentëve.

Supabase Auth mund të përdorë ruajtjen
lokale për administrimin e sesionit.

Të dhënat e versionit të vjetër nuk
migrohen automatikisht.

## 9. Verifikimi manual

| ID | Testi | Statusi |
|---|---|---|
| UI-TC-01 | Regjistrimi | Për t'u testuar |
| UI-TC-02 | Modifikimi | Për t'u testuar |
| UI-TC-03 | Kërkimi | Për t'u testuar |
| UI-TC-04 | Filtrimi | Për t'u testuar |
| UI-TC-05 | Refuzimi i dublikatave | Për t'u testuar |
| UI-TC-06 | Fshirja dhe konfirmimi | Për t'u testuar |
| UI-TC-07 | Persistenca | Për t'u testuar |
| UI-TC-08 | Logout | Për t'u testuar |
| UI-TC-09 | Responsive Design | Për t'u testuar |

## 10. Kriteret e pranimit

- [ ] Aplikacioni hapet pa gabime.
- [ ] Autentikimi funksionon.
- [ ] Të dhënat merren nga PostgreSQL.
- [ ] Operacionet CRUD funksionojnë.
- [ ] Kërkimi dhe filtrimi funksionojnë.
- [ ] Statistikat përditësohen.
- [ ] Logout funksionon.
- [ ] Ndërfaqja përshtatet me pajisjet.
- [ ] Të dhënat e testimit janë pastruar.

## 11. Kufizimet

Aplikacioni është projekt mësimor dhe
përdor vetëm të dhëna fiktive.

Kërkimi dhe filtrimi realizohen në frontend
mbi listën e ngarkuar.

Nuk është implementuar faqëzimi i serverit.

Autorizimi është konfiguruar për një
përdorues të përcaktuar.

Grupet, lëndët dhe regjistrimet janë vetëm
për lexim nga ndërfaqja.

Nuk është implementuar migrimi automatik
i studentëve nga LocalStorage.

## 12. Përfundime

Ndërfaqja e aplikacionit është integruar
me arkitekturën OOP dhe PostgreSQL.

Faza pasuese përfshin testimin sistematik,
verifikimin dhe validimin e aplikacionit.
