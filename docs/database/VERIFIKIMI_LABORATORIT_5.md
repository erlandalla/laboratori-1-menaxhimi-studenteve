
# Verifikimi Përfundimtar i Laboratorit 5

## 1. Informacioni akademik

- Universiteti: Universiteti Politeknik i Tiranës
- Fakulteti: Fakulteti i Gjeologjisë dhe i Minierave
- Lënda: Inxhinieri Programesh
- Pedagogu: MSc. Erland Alla
- Viti akademik: 2026-2027
- Data e verifikimit: 22.12.2026

## 2. Objektivi

Verifikimi i integrimit të aplikacionit Web me
bazën relacionale PostgreSQL në Supabase.

## 3. Struktura e databazës

| Tabela | Rekordet e pritshme |
|---|---:|
| studentet | 8 |
| grupet | 3 |
| lendet | 5 |
| regjistrimet | 16 |

## 4. Historiku i testimit

| Ekzekutimi | Total | PASS | FAIL | Suksesi |
|---|---:|---:|---:|---:|
| Fillestar | 20 | 11 | 9 | 55% |
| Pas korrigjimit | 20 | 18 | 2 | 90% |
| Përfundimtar | 20 | 20 | 0 | 100% |

## 5. Rezultatet sipas kategorive

| Kategoria | Total | PASS | FAIL |
|---|---:|---:|---:|
| Unit Testing | 5 | 5 | 0 |
| Integration Testing | 8 | 8 | 0 |
| Security Testing | 5 | 5 | 0 |
| Regression Testing | 2 | 2 | 0 |
| TOTAL | 20 | 20 | 0 |

## 6. Problemet e identifikuara

- Mospërputhja në formatin e matrikullimit.
- Identifikimi i studentit të përkohshëm.
- Dështimi i testeve të varura nga CREATE.
- Konfigurimi i klientit anonim Supabase.
- Mbetja e një rekordi të përkohshëm në databazë.

## 7. Masat korrigjuese

- Normalizimi i matrikullimit.
- Normalizimi i emailit.
- Përmirësimi i identifikimit të rekordeve.
- Korrigjimi i konfigurimit të çelësit publik.
- Pastrimi i rekordeve të testimit.
- Ritestimi i sistemit.

## 8. Testimi manual i ndërfaqes

| ID | Funksionaliteti | Rezultati |
|---|---|---|
| MAN-TC-01 | Autentikimi | Për verifikim |
| MAN-TC-02 | Regjistrimi | Për verifikim |
| MAN-TC-03 | Shfaqja e studentëve | Për verifikim |
| MAN-TC-04 | Modifikimi | Për verifikim |
| MAN-TC-05 | Fshirja | Për verifikim |
| MAN-TC-06 | Kërkimi | Për verifikim |
| MAN-TC-07 | Filtrimi sipas grupit | Për verifikim |
| MAN-TC-08 | Numërimi | Për verifikim |
| MAN-TC-09 | Dalja nga sesioni | Për verifikim |

## 9. Evidenca

- Raporti CSV i testimit.
- System Testing Dashboard.
- Skriptet SQL.
- Rezultatet e verifikimit në Supabase.
- Historiku i commit-eve në GitHub.

## 10. Përfundimi

Laboratori konsiderohet i përfunduar pas verifikimit
të rezultateve të automatizuara, testeve manuale,
pastrimit të të dhënave të përkohshme dhe publikimit
të Release-it përfundimtar.
