
# Normalizimi i bazës së të dhënave

## Seminar-Laboratori 5
### Inxhinieri Programesh

## 1. Përkufizimi

Normalizimi është procesi i organizimit të të
dhënave në tabela relacionale për reduktimin
e redundancës dhe eliminimin e anomalive.

## 2. Anomalitë

### Anomalia e shtimit

Pamundësia për të shtuar një lëndë pa pasur
një student të regjistruar në të.

### Anomalia e modifikimit

Ndryshimi i emërtimit të një lënde në disa
rekorde mund të krijojë mospërputhje.

### Anomalia e fshirjes

Fshirja e studentit të fundit të një lënde
mund të shkaktojë humbjen e informacionit
për vetë lëndën.

## 3. Forma e panormalizuar (UNF)

| Matrikullimi | Studenti | Grupi | Lëndët |
|---|---|---|---|
| ST001 | Ardit Hoxha | G1 | IP101, GIS101 |
| ST002 | Ana Kola | G1 | IP101 |
| ST003 | Erisa Deda | G2 | GIS101, DB101 |

Kolona Lëndët përmban vlera të shumëfishta.

## 4. Forma e parë normale (1NF)

Çdo atribut duhet të përmbajë një vlerë
atomike dhe jo grupe të përsëritura.

| Matrikullimi | Studenti | Grupi | Lënda |
|---|---|---|---|
| ST001 | Ardit Hoxha | G1 | IP101 |
| ST001 | Ardit Hoxha | G1 | GIS101 |
| ST002 | Ana Kola | G1 | IP101 |
| ST003 | Erisa Deda | G2 | GIS101 |
| ST003 | Erisa Deda | G2 | DB101 |

## 5. Forma e dytë normale (2NF)

Tabela duhet të jetë në 1NF.

Çdo atribut joçelës duhet të varet
plotësisht nga çdo çelës kandidat.

Çelësi i përbërë i regjistrimit:

(nr_matrikullimi, kodi_lendes)

Varësitë funksionale:

- nr_matrikullimi -> emri, mbiemri, email, grupi_id
- kodi_lendes -> emertimi, kredite
- (nr_matrikullimi, kodi_lendes) -> data_regjistrimit

Për eliminimin e varësive të pjesshme
krijohen tabelat:

- studentet
- lendet
- regjistrimet

## 6. Forma e tretë normale (3NF)

Tabela duhet të jetë në 2NF.

Eliminohen varësitë tranzitive të
atributeve joçelës.

Shembull:

studenti_id -> grupi_id -> viti_akademik

Viti akademik duhet të ruhet në tabelën
grupet dhe jo në tabelën studentet.

## 7. Modeli përfundimtar

| Tabela | Primary Key | Foreign Key |
|---|---|---|
| grupet | id | - |
| studentet | id | grupi_id |
| lendet | id | - |
| regjistrimet | id | studenti_id, lenda_id |

Çelësat alternativë:

- studentet: nr_matrikullimi, email
- grupet: (emertimi, viti_akademik)
- lendet: kodi
- regjistrimet: (studenti_id, lenda_id)

## 8. Përfitimet

- Reduktimi i redundancës.
- Eliminimi i varësive të panevojshme.
- Përmirësimi i integritetit të të dhënave.
- Mirëmbajtja më e lehtë.
- Organizimi logjik i informacionit.

## 9. Verifikimi

- [ ] Atributet përmbajnë vlera atomike.
- [ ] Nuk ka grupe të përsëritura.
- [ ] Nuk ka varësi të pjesshme.
- [ ] Nuk ka varësi tranzitive të atributeve joçelës.
- [ ] Primary Keys janë përcaktuar.
- [ ] Foreign Keys janë përcaktuar.
- [ ] Marrëdhëniet janë dokumentuar.

## 10. Përfundime

Modeli i propozuar plotëson kërkesat e
formës së tretë normale (3NF), bazuar
në varësitë funksionale dhe rregullat
e biznesit të përcaktuara për laboratorin.

![Diagrami ERD](diagrami-erd.png)
