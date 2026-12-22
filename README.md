
# Sistemi i Menaxhimit të Studentëve

## Universiteti Politeknik i Tiranës

**Fakulteti:** Fakulteti i Gjeologjisë dhe i Minierave  
**Lënda:** Inxhinieri Programesh  
**Pedagogu:** MSc. Erland Alla  
**Viti akademik:** 2026-2027  
**Versioni:** Lab 05 - v1.0

---

## 1. Përshkrimi i projektit

Sistemi i Menaxhimit të Studentëve është një aplikacion
Web i zhvilluar në kuadër të lëndës Inxhinieri Programesh.

Projekti demonstron ciklin e zhvillimit të një sistemi
software, duke filluar nga analiza e kërkesave, modelimi,
implementimi, testimi dhe deri te publikimi i sistemit.

Në Laboratorin 5, sistemi integrohet me një bazë
relacionale të të dhënave PostgreSQL, të administruar
nëpërmjet platformës Supabase.

## 2. Objektivat e projektit

- Analiza e kërkesave funksionale dhe jofunksionale.
- Modelimi i sistemit nëpërmjet diagrameve UML.
- Programimi i orientuar nga objektet (OOP).
- Projektimi i bazës relacionale të të dhënave.
- Modelimi ERD dhe normalizimi deri në 3NF.
- Implementimi i operacioneve CRUD.
- Integrimi i JavaScript me PostgreSQL.
- Autentikimi dhe kontrolli i aksesit.
- Testimi dhe dokumentimi i sistemit.
- Menaxhimi i versioneve në GitHub.

## 3. Teknologjitë e përdorura

| Teknologjia | Përdorimi |
|---|---|
| HTML5 | Struktura e ndërfaqes |
| CSS3 | Dizajni i aplikacionit |
| JavaScript | Logjika e sistemit |
| OOP | Organizimi i klasave |
| PostgreSQL | Baza relacionale e të dhënave |
| SQL | Manipulimi dhe kërkimi i të dhënave |
| Supabase | Databaza, API dhe autentikimi |
| RLS | Kontrolli i aksesit në rekorde |
| Git | Kontrolli i versioneve |
| GitHub | Menaxhimi i repository |
| StackBlitz | Mjedisi i zhvillimit |
| diagrams.net | Modelimi UML dhe ERD |
| Markdown | Dokumentimi teknik |

## 4. Funksionalitetet kryesore

- Autentikimi i përdoruesit.
- Regjistrimi i studentëve.
- Shfaqja e listës së studentëve.
- Modifikimi i të dhënave.
- Fshirja e studentëve.
- Kërkimi i studentëve.
- Organizimi i studentëve sipas grupeve.
- Numërimi i studentëve.
- Kontrolli i vlefshmërisë së të dhënave.
- Parandalimi i matrikullimeve të dyfishta.
- Parandalimi i emaileve të dyfishta.
- Ruajtja e të dhënave në PostgreSQL.
- Kontrolli i aksesit në databazë.

## 5. Arkitektura e sistemit

```mermaid
flowchart TD
    A[Perdoruesi] --> B[HTML dhe CSS]
    B --> C[JavaScript]
    C --> D[Klasat OOP]
    D --> E[Supabase Client]
    E --> F[Supabase API]
    E --> G[Supabase Auth]
    F --> H[Row Level Security]
    H --> I[(PostgreSQL)]
```

Sistemi organizohet në shtresa të veçanta:

1. Shtresa e prezantimit.
2. Shtresa e logjikës së aplikacionit.
3. Shtresa e aksesit në të dhëna.
4. Shtresa e autentikimit dhe autorizimit.
5. Shtresa e ruajtjes së të dhënave.

## 6. Modeli i bazës së të dhënave

Baza e të dhënave përmban katër tabela:

| Tabela | Përshkrimi |
|---|---|
| studentet | Të dhënat e studentëve |
| grupet | Grupet mësimore |
| lendet | Lëndët dhe kreditet |
| regjistrimet | Regjistrimet e studentëve në lëndë |

### Diagrami ERD

```mermaid
erDiagram
    GRUPET ||--o{ STUDENTET : permban
    STUDENTET ||--o{ REGJISTRIMET : kryen
    LENDET ||--o{ REGJISTRIMET : perfshin
```

Modeli është normalizuar deri në Formën e Tretë
Normale (3NF).

## 7. Operacionet CRUD

| Operacioni | SQL | Përshkrimi |
|---|---|---|
| Create | INSERT | Regjistrimi i studentit |
| Read | SELECT | Leximi i të dhënave |
| Update | UPDATE | Modifikimi i studentit |
| Delete | DELETE | Fshirja e studentit |

## 8. Siguria

Sistemi përdor:

- Supabase Authentication.
- Row Level Security (RLS).
- Kontrollin e sesionit.
- Autorizimin e përdoruesve.
- Kufizimet PRIMARY KEY dhe FOREIGN KEY.
- Kufizimet UNIQUE, NOT NULL dhe CHECK.
- Validimin e të dhënave në aplikacion.

Çelësat sekretë, fjalëkalimet dhe kredencialet
administrative nuk duhet të publikohen në GitHub.

Projekti përdor vetëm të dhëna fiktive për qëllime
mësimore.

## 9. Testimi i sistemit

Sistemi përfshin 20 teste të automatizuara.

| Kategoria | Numri i testeve |
|---|---:|
| Unit Testing | 5 |
| Integration Testing | 8 |
| Security Testing | 5 |
| Regression Testing | 2 |
| TOTAL | 20 |

Paneli i testimit:

[System Testing Dashboard](tests/system.html)

Raporti i testimit:

[Raporti CSV](docs/database/raporti-testimit-lab05.csv)

## 10. Instalimi dhe ekzekutimi

1. Klono repository nga GitHub.
2. Hap projektin në StackBlitz.
3. Krijo një projekt në Supabase.
4. Ekzekuto skriptet SQL sipas rendit të dokumentuar.
5. Konfiguro URL-në dhe çelësin publik Supabase.
6. Konfiguro autentikimin dhe autorizimin.
7. Ekzekuto aplikacionin.
8. Identifikohu me përdoruesin e autorizuar.
9. Verifiko funksionalitetet dhe ekzekuto testet.

## 11. Dokumentacioni

- [Specifikimi i kërkesave](docs/SRS.md)
- [Dokumentacioni UML](docs/uml/)
- [Dokumentacioni i databazës](docs/database/)
- [Skriptet SQL](database/)
- [Testet e automatizuara](tests/)
- [Arkitektura e sistemit](docs/database/ARKITEKTURA_SISTEMIT.md)
- [Udhëzuesi i instalimit](docs/database/INSTALIMI_DHE_PERDORIMI.md)
- [Matrica e gjurmueshmërisë](docs/database/MATRICA_GJURMUESHMERISE.md)
- [Verifikimi përfundimtar](docs/VERIFIKIMI_LABORATORIT_5.md)
- [Historiku i ndryshimeve](CHANGELOG.md)

## 12. Historiku i zhvillimit të Laboratorit 5

| Commit | Përshkrimi |
|---|---|
| 01 | Analiza e kërkesave të databazës |
| 02 | Modelimi ERD dhe normalizimi |
| 03 | Konfigurimi i Supabase |
| 04 | Implementimi i tabelave PostgreSQL |
| 05 | Operacionet CRUD, JOIN dhe testimi SQL |
| 06 | Siguria dhe lidhja me JavaScript |
| 07 | Përshtatja e klasave OOP |
| 08 | Integrimi i ndërfaqes |
| 09 | Testimi i sistemit |
| 10 | Dokumentimi dhe publikimi |

## 13. Kufizimet e projektit

Projekti është zhvilluar për qëllime akademike.

Përdorimi në një mjedis real institucional kërkon
kontrolle shtesë të sigurisë, privatësisë, performancës,
kopjeve rezervë dhe administrimit të përdoruesve.

## 14. Informacioni akademik

Universiteti Politeknik i Tiranës  
Fakulteti i Gjeologjisë dhe i Minierave  
Inxhinieri Programesh  
MSc. Erland Alla  
Viti akademik 2026-2027
