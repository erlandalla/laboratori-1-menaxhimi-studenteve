
# Sistemi i Menaxhimit të Studentëve

## Inxhinieri Programesh

**Universiteti Politeknik i Tiranës**  
**Fakulteti i Gjeologjisë dhe i Minierave**  
**Viti akademik: 2026–2027**  
**Pedagog: MSc. Erland Alla**

---

## 1. Përshkrimi i projektit

Sistemi i Menaxhimit të Studentëve është një aplikacion
web edukativ, i zhvilluar në mënyrë inkrementale gjatë
seminareve dhe laboratorëve të lëndës Inxhinieri Programesh.

Projekti demonstron zbatimin praktik të ciklit të jetës
së zhvillimit të programeve (SDLC), duke përfshirë:

- Analizën e kërkesave.
- Specifikimin e kërkesave të programit (SRS).
- Modelimin UML.
- Projektimin e arkitekturës.
- Implementimin e programit.
- Programimin e orientuar nga objektet (OOP).
- Testimin manual dhe të automatizuar.
- Kontrollin e versioneve me Git dhe GitHub.
- Dokumentimin dhe publikimin e versioneve.

## 2. Zhvillimi inkremental

| Laboratori | Përmbajtja | Versioni |
|---|---|---|
| Laboratori 1 | Implementimi fillestar dhe funksionet CRUD | lab-01-v1.0 |
| Laboratori 2 | Analiza e kërkesave, SRS dhe modelimi UML | lab-02-v1.0 |
| Laboratori 3 | Arkitektura OOP, refaktorimi dhe testimi | lab-03-v1.0 |

## 3. Funksionalitetet

- Regjistrimi i studentëve.
- Shfaqja e listës së studentëve.
- Modifikimi i studentëve.
- Fshirja e studentëve.
- Kërkimi dinamik sipas emrit.
- Numërimi automatik i studentëve.
- Validimi i të dhënave.
- Parandalimi i dublikatave.
- Ruajtja lokale e të dhënave.
- Migrimi i formatit të mëparshëm të të dhënave.
- Testimi i automatizuar i klasave.

## 4. Teknologjitë

| Teknologjia | Përdorimi |
|---|---|
| HTML5 | Struktura e ndërfaqes |
| CSS3 | Dizajni dhe paraqitja grafike |
| JavaScript ES6+ | Logjika funksionale |
| JavaScript Classes | Programimi OOP |
| ES Modules | Organizimi modular i kodit |
| JSON | Serializimi i të dhënave |
| localStorage | Ruajtja lokale |
| Vite | Serveri i zhvillimit |
| Git | Kontrolli i versioneve |
| GitHub | Menaxhimi i repository-t |
| StackBlitz | Mjedisi i zhvillimit |
| diagrams.net | Modelimi UML |

## 5. Arkitektura e sistemit

Aplikacioni është organizuar sipas parimit
Separation of Concerns, duke ndarë përgjegjësitë
e ndërfaqes, logjikës dhe ruajtjes së të dhënave.

```mermaid
flowchart TD
    A[index.html - Nderfaqja] --> B[script.js - Eventet]
    B --> C[MenaxhuesiStudenteve]
    C --> D[Studenti]
    C --> E[RuajtjaLokale]
    E --> F[localStorage]
    E -. Rikrijon objektet .-> D
```

### Komponentët kryesorë

| Komponenti | Përgjegjësia |
|---|---|
| Studenti | Modelimi i entitetit student |
| MenaxhuesiStudenteve | Logjika e biznesit dhe operacionet CRUD |
| RuajtjaLokale | Leximi dhe ruajtja e të dhënave |
| script.js | Komunikimi me ndërfaqen |
| testet.js | Ekzekutimi i testeve të automatizuara |

## 6. Konceptet OOP të implementuara

- Klasa dhe objekte.
- Konstruktorët.
- Atributet private.
- Metodat publike dhe private.
- Enkapsulimi.
- Abstraksioni.
- Bashkëpunimi ndërmjet objekteve.
- Injektimi i varësive (Dependency Injection).

## 7. Dokumentacioni

### Analiza dhe specifikimi

- [Dokumenti SRS](docs/SRS.md)
- [Verifikimi i Laboratorit 2](docs/VERIFIKIMI_LABORATORIT_2.md)

### Modelimi UML

- [Diagrami i rasteve të përdorimit](docs/uml/USE_CASE.md)
- [Diagrami i aktiviteteve](docs/uml/ACTIVITY.md)
- [Diagrami i klasave](docs/uml/CLASS.md)

![Diagrami i klasave](docs/uml/diagrami-klasave.png)

### Testimi

- [Dokumentacioni fillestar i testimit](docs/TESTIMI.md)
- [Verifikimi i Laboratorit 3](docs/VERIFIKIMI_LABORATORIT_3.md)

## 8. Testimi i automatizuar

Sistemi përmban 23 raste testimi të automatizuara.

| Komponenti | Numri i testeve |
|---|---:|
| Studenti | 3 |
| RuajtjaLokale | 6 |
| MenaxhuesiStudenteve | 12 |
| Integrimi | 2 |
| Gjithsej | 23 |

Testet organizohen sipas modelit AAA:

1. Arrange - Përgatitja.
2. Act - Ekzekutimi.
3. Assert - Verifikimi.

Testimi realizohet nëpërmjet një Test Runner
të implementuar me JavaScript, pa framework
të jashtëm testimi.

Testet përdorin një çelës të izoluar në localStorage,
pa ndryshuar të dhënat e aplikacionit.

## 9. Ekzekutimi i projektit

Klononi repository-n:

```bash
git clone https://github.com/erlandalla/laboratori-1-menaxhimi-studenteve.git
```

Hyni në dosjen e projektit:

```bash
cd laboratori-1-menaxhimi-studenteve
```

Ekzekutoni serverin e zhvillimit:

```bash
npx --yes vite --host 0.0.0.0 --port 5173
```

Aplikacioni:

http://localhost:5173/

Sistemi i testimit:

http://localhost:5173/tests/index.html

## 10. Ruajtja dhe migrimi i të dhënave

| Çelësi | Përshkrimi |
|---|---|
| studentet | Formati fillestar |
| studentet_v3 | Formati i arkitekturës OOP |
| studentet_test_lab03_automatizuar | Të dhënat e testimit |

Migrimi kryhet gjatë inicializimit të aplikacionit,
kur çelësi studentet_v3 nuk ekziston.

Të dhënat fillestare nuk fshihen.

## 11. Kufizimet aktuale

- Sistemi nuk përmban backend.
- Nuk përdoret bazë relacionale e të dhënave.
- Nuk implementohet autentikimi.
- Nuk implementohen role dhe autorizime.
- Të dhënat ruhen vetëm në shfletues.
- Studentët identifikohen sipas emrit dhe pozicionit në listë.
- Nuk rekomandohet ruajtja e të dhënave reale personale.

## 12. Zhvillimet e ardhshme

- Identifikues unik për çdo student.
- Numri i matrikullimit.
- Email-i dhe grupi mësimor.
- Bazë relacionale e të dhënave PostgreSQL.
- Backend dhe REST API.
- Autentikimi dhe autorizimi.
- Raportimi dhe eksportimi i të dhënave.
- Testimi i API-ve.

---

Projekt edukativ në kuadër të lëndës
Inxhinieri Programesh.

FGJM - Universiteti Politeknik i Tiranës.
