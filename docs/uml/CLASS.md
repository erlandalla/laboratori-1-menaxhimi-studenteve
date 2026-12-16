
# Diagrami i Klasave - Class Diagram

## Seminar-Laboratori 3

## 1. Qëllimi

Diagrami i klasave paraqet strukturën statike
të sistemit të Menaxhimit të Studentëve.

Në Laboratorin 2 diagrami përfaqësonte modelin
konceptual të sistemit.

Në Laboratorin 3 modeli është implementuar
nëpërmjet klasave JavaScript dhe është përditësuar
sipas strukturës së kodit.

## 2. Diagrami UML

![Diagrami i klasave](diagrami-klasave.png)

[Skedari burimor Draw.io](diagrami-klasave.drawio)

## 3. Klasa Studenti

### Përgjegjësia

Përfaqëson entitetin student dhe menaxhon
atributin e emrit.

### Atributet

| Atributi | Tipi | Dukshmëria |
|---|---|---|
| emri | String | Private |

### Metodat

| Metoda | Përshkrimi |
|---|---|
| constructor(emri) | Krijon objektin |
| merrEmrin() | Kthen emrin |
| ndryshoEmrin(emri) | Ndryshon emrin |

Validimi i plotë i rregullave të biznesit
realizohet nga MenaxhuesiStudenteve.

## 4. Klasa RuajtjaLokale

### Përgjegjësia

Menaxhon ruajtjen dhe rikthimin e të dhënave
nga localStorage.

### Atributet

| Atributi | Tipi | Dukshmëria |
|---|---|---|
| celesi | String | Private |

### Metodat

| Metoda | Përshkrimi |
|---|---|
| constructor(celesi) | Konfiguron çelësin |
| lexoStudentet() | Lexon dhe rikrijon objektet |
| ruajStudentet(studentet) | Serializon dhe ruan objektet |

Klasa mbështet formatin fillestar dhe formatin
e ri të të dhënave.

## 5. Klasa MenaxhuesiStudenteve

### Përgjegjësia

Implementon logjikën funksionale të sistemit
dhe operacionet CRUD.

### Atributet

| Atributi | Tipi | Dukshmëria |
|---|---|---|
| studentet | Studenti[] | Private |
| ruajtja | RuajtjaLokale | Private |

### Metodat publike

| Metoda | Përgjegjësia |
|---|---|
| constructor(ruajtja) | Inicializon sistemin |
| validoEmrin(emri) | Kontrollon vlefshmërinë |
| regjistroStudentin(emri) | Regjistron studentin |
| modifikoStudentin(index, emri) | Modifikon studentin |
| fshiStudentin(index) | Fshin studentin |
| kerkoStudentet(tekst) | Kërkon studentët |
| kerkoStudentetMeIndekse(tekst) | Kthen rezultatet dhe indekset origjinale |
| numeroStudentet() | Kthen numrin total |

### Metodat private

| Metoda | Përgjegjësia |
|---|---|
| normalizoEmrin(emri) | Normalizon emrin |
| ekzistonStudenti(emri, index) | Kontrollon dublikatat |
| kontrolloIndeksin(index) | Verifikon indeksin |
| perditesoListen(lista) | Ruan dhe përditëson listën |

## 6. Marrëdhëniet ndërmjet klasave

### MenaxhuesiStudenteve - Studenti

Lloji: Asociim i orientuar.

Një objekt MenaxhuesiStudenteve menaxhon
zero ose më shumë objekte Studenti.

Shumëfishësia: 1 me 0..*.

### MenaxhuesiStudenteve - RuajtjaLokale

Lloji: Asociim i orientuar.

Menaxhuesi ruan një referencë ndaj komponentit
të ruajtjes së të dhënave.

Komponenti i ruajtjes injektohet në konstruktor.

### RuajtjaLokale - Studenti

Lloji: Varësi (Dependency).

RuajtjaLokale përdor klasën Studenti për
rikrijimin e objekteve nga të dhënat JSON.

## 7. Parimet e programimit OOP

### Enkapsulimi

Atributet private deklarohen me simbolin #
dhe nuk aksesohen drejtpërdrejt nga jashtë klasës.

### Abstraksioni

Komponentët ekspozojnë metodat e nevojshme
pa zbuluar detajet e implementimit të brendshëm.

### Separation of Concerns

Modeli, logjika e biznesit, ruajtja dhe ndërfaqja
kanë përgjegjësi të ndara.

### Dependency Injection

Komponenti i ruajtjes i transmetohet
MenaxhuesiStudenteve nëpërmjet konstruktorit.

Kjo mundëson zëvendësimin e tij me një
implementim të simuluar gjatë testimit.

## 8. Ndryshimet nga modeli konceptual

| Elementi | Ndryshimi |
|---|---|
| Studenti | Implementimi me atribut privat |
| MenaxhuesiStudenteve | Shtimi i metodave ndihmëse private |
| Kërkimi | Ruajtja e indeksit origjinal |
| RuajtjaLokale | Mbështetja e dy formateve JSON |
| Ruajtja | Injektimi i varësisë |
| Testimi | Izolimi i të dhënave të testimit |

## 9. Kufizimet e modelit

Sistemi nuk implementon trashëgimi të klasave.

Identifikimi i studentëve realizohet ende
nëpërmjet indeksit në listë.

Në versionet e ardhshme parashikohet
përdorimi i identifikuesve unikë.

---

Modeli UML përfaqëson implementimin
e Seminar-Laboratorit 3.
