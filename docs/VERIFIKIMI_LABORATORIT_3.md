
# Verifikimi dhe Validimi i Laboratorit 3

## Inxhinieri Programesh

## 1. Qëllimi

Ky dokument përshkruan procesin e verifikimit
dhe validimit të Sistemit të Menaxhimit të Studentëve
pas implementimit të arkitekturës OOP.

Objektivat janë:

- Verifikimi i implementimit të kërkesave.
- Kontrolli i funksionimit të klasave.
- Kontrolli i integrimit ndërmjet komponentëve.
- Identifikimi i gabimeve të mundshme.
- Parandalimi i regresioneve funksionale.
- Dokumentimi i rezultateve të testimit.

## 2. Verifikimi dhe validimi

### Verifikimi (Verification)

Kontrollon nëse sistemi është ndërtuar
sipas specifikimeve dhe projektimit.

Pyetja kryesore:

A po e ndërtojmë produktin në mënyrën e duhur?

### Validimi (Validation)

Kontrollon nëse sistemi plotëson nevojat
dhe pritshmëritë e përdoruesit.

Pyetja kryesore:

A po ndërtojmë produktin e duhur?

## 3. Matrica e gjurmueshmërisë

Requirements Traceability Matrix (RTM)

| ID | Kërkesa funksionale | Komponenti | Rastet e testimit |
|---|---|---|---|
| RF-01 | Regjistrimi | MenaxhuesiStudenteve | L3-TC-10 |
| RF-02 | Validimi | MenaxhuesiStudenteve | L3-TC-03, L3-TC-11 |
| RF-03 | Parandalimi i dublikatave | MenaxhuesiStudenteve | L3-TC-12, L3-TC-14 |
| RF-04 | Shfaqja e listës | script.js | L3-TM-01 |
| RF-05 | Modifikimi | MenaxhuesiStudenteve | L3-TC-02, L3-TC-13, L3-TC-14, L3-TC-17 |
| RF-06 | Fshirja | MenaxhuesiStudenteve | L3-TC-15, L3-TC-18, L3-TC-21 |
| RF-07 | Kërkimi | MenaxhuesiStudenteve | L3-TC-16, L3-TC-17, L3-TC-18 |
| RF-08 | Numërimi | MenaxhuesiStudenteve | L3-TC-10, L3-TC-19 |
| RF-09 | Ruajtja lokale | RuajtjaLokale | L3-TC-04 deri L3-TC-09, L3-TC-20, L3-TC-23 |
| RF-10 | Mesazhet e sistemit | script.js | L3-TM-02, L3-TM-03, L3-TM-04 |

TC - Test Case i automatizuar.

TM - Test Manual.

## 4. Kërkesat jofunksionale

| ID | Kërkesa | Metoda e verifikimit |
|---|---|---|
| RNF-01 | Përdorshmëria | Testimi manual i ndërfaqes |
| RNF-02 | Përshtatja me ekranet | Testimi në desktop dhe mobile |
| RNF-03 | Performanca | Vëzhgimi gjatë përdorimit |
| RNF-04 | Mirëmbajtja | Inspektimi i strukturës së kodit |
| RNF-05 | Siguria dhe privatësia | Analiza e kufizimeve të localStorage |

Kërkesat jofunksionale nuk konsiderohen
automatikisht të plotësuara vetëm nga kalimi
i testeve të klasave.

## 5. Rastet e testimit të automatizuar

| ID | Komponenti | Rasti i testimit | Rezultati i pritshëm |
|---|---|---|---|
| L3-TC-01 | Studenti | Krijimi i objektit | Emri normalizohet |
| L3-TC-02 | Studenti | Ndryshimi i emrit | Emri përditësohet |
| L3-TC-03 | Studenti | Tipi i pavlefshëm | Gjenerohet gabim |
| L3-TC-04 | RuajtjaLokale | Lista bosh | Kthehet listë bosh |
| L3-TC-05 | RuajtjaLokale | Serializimi JSON | Ruhet formati i ri |
| L3-TC-06 | RuajtjaLokale | Formati fillestar | Të dhënat lexohen |
| L3-TC-07 | RuajtjaLokale | Rikrijimi i objekteve | Krijohen objekte Studenti |
| L3-TC-08 | RuajtjaLokale | JSON i dëmtuar | Gjenerohet gabim |
| L3-TC-09 | RuajtjaLokale | Strukturë e pavlefshme | Gjenerohet gabim |
| L3-TC-10 | Menaxhuesi | Regjistrimi | Studenti shtohet |
| L3-TC-11 | Menaxhuesi | Validimi | Emrat e pavlefshëm refuzohen |
| L3-TC-12 | Menaxhuesi | Dublikatat | Dublikatat refuzohen |
| L3-TC-13 | Menaxhuesi | Modifikimi | Emri përditësohet |
| L3-TC-14 | Menaxhuesi | Dublikatat gjatë modifikimit | Modifikimi refuzohet |
| L3-TC-15 | Menaxhuesi | Fshirja | Studenti largohet |
| L3-TC-16 | Menaxhuesi | Kërkimi | Kthehen rezultatet e sakta |
| L3-TC-17 | Menaxhuesi | Modifikimi gjatë filtrimit | Modifikohet studenti i duhur |
| L3-TC-18 | Menaxhuesi | Fshirja gjatë filtrimit | Fshihet studenti i duhur |
| L3-TC-19 | Menaxhuesi | Numërimi | Numri total mbetet i saktë |
| L3-TC-20 | Integrimi | Ruajtja dhe rileximi | Të dhënat rikthehen |
| L3-TC-21 | Menaxhuesi | Indeksi i pavlefshëm | Veprimi refuzohet |
| L3-TC-22 | Menaxhuesi | Enkapsulimi | Gjendja e brendshme mbrohet |
| L3-TC-23 | Integrimi | Dështimi i ruajtjes | Lista mbetet e pandryshuar |

## 6. Testimi manual i ndërfaqes

| ID | Veprimi | Rezultati i pritshëm |
|---|---|---|
| L3-TM-01 | Hapja e aplikacionit | Lista shfaqet saktë |
| L3-TM-02 | Lista pa studentë | Shfaqet mesazhi për listën bosh |
| L3-TM-03 | Kërkimi pa rezultate | Shfaqet mesazhi përkatës |
| L3-TM-04 | Regjistrimi i emrit të pavlefshëm | Shfaqet mesazhi i gabimit |
| L3-TM-05 | Regjistrimi nga formulari | Studenti shfaqet në listë |
| L3-TM-06 | Klikimi i butonit Modifiko | Studenti modifikohet |
| L3-TM-07 | Klikimi i butonit Fshi | Studenti fshihet |
| L3-TM-08 | Rifreskimi i faqes | Të dhënat ruhen |
| L3-TM-09 | Migrimi nga versioni fillestar | Të dhënat transferohen |
| L3-TM-10 | Hapja në ekran të vogël | Ndërfaqja mbetet e përdorshme |

## 7. Mjedisi i testimit

- Mjedisi: StackBlitz.
- Serveri: Vite.
- Gjuha: JavaScript ES6+.
- Ruajtja: localStorage.
- Test Runner: JavaScript.
- Adresa relative: /tests/index.html.

## 8. Izolimi i testimit

Testet përdorin çelësin:

studentet_test_lab03_automatizuar

Të dhënat e aplikacionit ruhen në:

studentet_v3

Çdo test përgatit gjendjen fillestare
dhe rikthen gjendjen e mëparshme pas ekzekutimit.

## 9. Raporti i ekzekutimit

| Treguesi | Rezultati |
|---|---|
| Data e testimit | Për t'u plotësuar |
| Teste të planifikuara | 23 |
| Teste të ekzekutuara | Për t'u konfirmuar |
| Teste të kaluara | Për t'u konfirmuar |
| Teste të dështuara | Për t'u konfirmuar |
| Shkalla e suksesit | Për t'u konfirmuar |
| Statusi përfundimtar | Për t'u konfirmuar |

Rezultatet plotësohen sipas raportit
real të gjeneruar nga Test Runner.

## 10. Kriteret e pranimit

Laboratori konsiderohet i përfunduar kur:

- [ ] Të 23 testet automatike kalojnë.
- [ ] Funksionet CRUD punojnë normalisht.
- [ ] Nuk ka humbje të të dhënave gjatë migrimit.
- [ ] Ndërfaqja funksionon normalisht.
- [ ] Diagrami UML përputhet me implementimin.
- [ ] Dokumentacioni është përditësuar.
- [ ] Ndryshimet janë publikuar në GitHub.

## 11. Kufizimet e testimit

Testimi i automatizuar mbulon klasat dhe
bashkëpunimin ndërmjet tyre.

Testet e MenaxhuesiStudenteve që përdorin
RuajtjaLokale përfshijnë edhe testim integrimi.

Testimi i ndërfaqes dhe migrimi i plotë
gjatë inicializimit realizohen manualisht.

Nuk është matur përqindja e mbulimit të kodit
(Code Coverage).

Kalimi i të gjitha testeve nuk garanton
mungesën absolute të gabimeve.

## 12. Përfundime

Arkitektura OOP mundëson ndarjen e përgjegjësive,
organizimin modular të kodit dhe përmirësimin
e testueshmërisë së sistemit.

Dokumentimi dhe gjurmueshmëria e kërkesave
mundësojnë vazhdimin e zhvillimit inkremental
në laboratorët pasardhës.
