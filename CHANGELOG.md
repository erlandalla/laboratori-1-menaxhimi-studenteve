
# Changelog

Ky dokument përmban historikun e ndryshimeve
kryesore të Sistemit të Menaxhimit të Studentëve.

## [lab-05-v1.0] - 2026-12-22

### Added - Shtuar

- Baza relacionale PostgreSQL.
- Integrimi me Supabase.
- Modeli ERD.
- Normalizimi deri në 3NF.
- Tabelat studentet, grupet, lendet dhe regjistrimet.
- Operacionet SQL CRUD dhe JOIN.
- Autentikimi i përdoruesve.
- Politikat Row Level Security.
- Klasat OOP për komunikimin me databazën.
- Paneli System Testing Dashboard.
- 20 teste të automatizuara.
- Eksportimi i raportit CSV.
- Dokumentacioni teknik i databazës.
- Matrica e gjurmueshmërisë.

### Changed - Ndryshuar

- Ruajtja lokale u zëvendësua në aplikacionin
  kryesor me ruajtjen në PostgreSQL.
- U përditësua ndërfaqja e përdoruesit.
- U përshtat modeli i studentit.
- Uniciteti përcaktohet nga matrikullimi dhe emaili,
  jo nga emri dhe mbiemri.
- Operacionet me databazën realizohen në mënyrë
  asinkrone.

### Fixed - Korrigjuar

- Normalizimi i numrit të matrikullimit.
- Identifikimi i rekordeve gjatë testimit.
- Konfigurimi i aksesit anonim.
- Pastrimi i rekordeve të përkohshme.

### Security - Siguria

- Kontrolli i sesionit.
- Kufizimi i aksesit të paautorizuar.
- Validimi i të dhënave.
- Kontrolli i integritetit referencial.
- Parandalimi i dublikatave.

## [lab-03-v1.0]

- Programimi i orientuar nga objektet.
- Modularizimi i kodit JavaScript.
- Testimi i klasave.
- Integrimi me LocalStorage.

## [lab-02-v1.0]

- Analiza e kërkesave.
- Dokumenti SRS.
- Use Case Diagram.
- Activity Diagram.
- Class Diagram.

## [lab-01-v1.0]

- Krijimi fillestar i projektit.
- Ndërfaqja HTML dhe CSS.
- Regjistrimi i studentëve.
- Menaxhimi i listës.
- Kontrolli i versioneve me Git dhe GitHub.
