
# Matrica e Gjurmueshmërisë së Kërkesave

## 1. Qëllimi

Matrica lidh kërkesat e databazës me implementimin
dhe rastet përkatëse të testimit.

## 2. Kërkesat funksionale

| ID | Kërkesa | Implementimi | Testi |
|---|---|---|---|
| RF-DB-01 | Regjistrimi | INSERT / OOP | SYS-TC-10 |
| RF-DB-02 | Leximi | SELECT / OOP | SYS-TC-06, 11 |
| RF-DB-03 | Modifikimi | UPDATE / OOP | SYS-TC-12 |
| RF-DB-04 | Fshirja | DELETE / OOP | SYS-TC-18 |
| RF-DB-05 | Grupet | Tabela grupet | SYS-TC-07 |
| RF-DB-06 | Lëndët | Tabela lendet | SYS-TC-08 |
| RF-DB-07 | Regjistrimet | Tabela regjistrimet | SYS-TC-09, DB-TC-21 |
| RF-DB-08 | Kërkimi | Ndërfaqja / JavaScript | Test manual |
| RF-DB-09 | Filtrimi sipas grupit | Ndërfaqja / JavaScript | Test manual |
| RF-DB-10 | Numërimi | COUNT / JavaScript | Test manual |
| RF-DB-11 | Validimi | OOP / CHECK | DB-TC-18, 19, 20 |
| RF-DB-12 | Dublikatat | UNIQUE | SYS-TC-14, 15, 20 |

## 3. Kërkesat jofunksionale

| ID | Kërkesa | Implementimi | Verifikimi |
|---|---|---|---|
| RNF-DB-01 | Integriteti | PK, FK, UNIQUE | SYS-TC-19, 20 |
| RNF-DB-02 | Siguria | Auth dhe RLS | SYS-TC-13, 16, 17 |
| RNF-DB-03 | Disponueshmëria | Supabase | Test lidhjeje |
| RNF-DB-04 | Performanca | Indekset SQL | Matje orientuese |
| RNF-DB-05 | Mirëmbajtja | OOP dhe modulariteti | Rishikim kodi |
| RNF-DB-06 | Shkallëzueshmëria | PostgreSQL | Rishikim arkitekture |
| RNF-DB-07 | Privatësia | RLS dhe të dhëna fiktive | Rishikim sigurie |

## 4. Rregullat e biznesit

| Rregulli | Mekanizmi |
|---|---|
| Identifikues unik | PRIMARY KEY |
| Matrikullim unik | UNIQUE |
| Email unik | UNIQUE |
| Emri dhe mbiemri jo bosh | NOT NULL / CHECK |
| Grupi duhet të ekzistojë | FOREIGN KEY |
| Kodi i lëndës unik | UNIQUE |
| Kreditet pozitive | CHECK |
| Regjistrim unik student-lëndë | UNIQUE |
| Fshirja e varësive të studentit | ON DELETE CASCADE |
| Mbrojtja e grupeve të referuara | ON DELETE RESTRICT |

## 5. Interpretimi

Testet e automatizuara verifikojnë funksionalitetet
e mbuluara nga rastet përkatëse të testimit.

Kërkimi, filtrimi dhe numërimi në ndërfaqe kërkojnë
gjithashtu verifikim manual.

Disponueshmëria afatgjatë, performanca nën ngarkesë
dhe shkallëzueshmëria nuk konsiderohen plotësisht
të verifikuara vetëm nga testet funksionale.
