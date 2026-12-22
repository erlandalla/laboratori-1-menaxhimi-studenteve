
# Plani i testimit të sistemit

## Seminar-Laboratori 5
### Inxhinieri Programesh

**Projekti:** Menaxhimi i Studentëve

**Faza:** Commit 09

## 1. Qëllimi

Verifikimi dhe validimi i sistemit të
menaxhimit të studentëve, të implementuar
me JavaScript, OOP, PostgreSQL dhe Supabase.

## 2. Objekti i testimit

- Ndërfaqja HTML dhe CSS.
- Logjika JavaScript.
- Klasat OOP.
- Supabase REST API.
- PostgreSQL.
- Supabase Authentication.
- Row Level Security.

## 3. Mjedisi i testimit

| Komponenti | Teknologjia |
|---|---|
| Zhvillimi | StackBlitz |
| Serveri | Vite |
| Frontend | HTML, CSS, JavaScript |
| Databaza | PostgreSQL |
| Platforma | Supabase |
| Versionimi | GitHub |

## 4. Strategjia e testimit

| Kategoria | Metoda | Numri |
|---|---|---:|
| Unit Testing | Automatike | 5 |
| Integration Testing | Automatike | 8 |
| Security dhe Integrity Testing | Automatike | 5 |
| Regression Testing | Automatike | 2 |
| System dhe Acceptance Testing | Manuale | 15 |
| Totali | | 35 |

Kontrollet SQL dhe testet historike
ekzekutohen gjithashtu, por nuk përfshihen
në totalin e 35 skenarëve të rinj.

## 5. Parakushtet

- Databaza është konfiguruar.
- Tabelat dhe marrëdhëniet ekzistojnë.
- Politikat RLS janë aktive.
- Përdoruesi i testimit është autorizuar.
- Aplikacioni ekzekutohet pa gabime sintaksore.
- Përdoren vetëm të dhëna fiktive.

## 6. Kriteret e pranimit

- 20 testet automatike kalojnë.
- 15 testet manuale kalojnë.
- Nuk ka defekte kritike të pazgjidhura.
- Integriteti referencial ruhet.
- Aksesi i paautorizuar refuzohet.
- Rekordet e testimit pastrohen.

## 7. Menaxhimi i defekteve

Çdo defekt dokumentohet me:

- Identifikues unik.
- Përshkrimin.
- Hapat e riprodhimit.
- Rezultatin e pritshëm.
- Rezultatin aktual.
- Nivelin e rëndësisë.
- Statusin.
- Zgjidhjen.

## 8. Skedarët e testimit

- [System Testing Dashboard](../../tests/system.html)
- [Motori i testimit](../../tests/testetSistemit.js)
- [Raporti i testimit](RAPORTI_TESTIMIT.md)
- [Matrica e gjurmueshmërisë](MATRICA_GJURMUESHMERISE.md)
- [Raporti i defekteve](RAPORTI_DEFEKTEVE.md)

## 9. Kufizimet

Testimi realizohet në mjedis mësimor.

Nuk përfshin testim të ngarkesës,
penetration testing të plotë,
testim të automatizuar të shfletuesit
apo auditim profesional të sigurisë.

Testet e integrimit përdorin databazën
mësimore dhe krijojnë përkohësisht
rekorde të identifikueshme.
