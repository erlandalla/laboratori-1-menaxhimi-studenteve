
# Modelimi i bazës së të dhënave

## Seminar-Laboratori 5
### Inxhinieri Programesh

**Projekti:** Sistemi i Menaxhimit të Studentëve

## 1. Qëllimi

Ky dokument përshkruan modelin konceptual,
logjik dhe fizik të bazës së të dhënave.

## 2. Modeli konceptual

Entitetet kryesore janë:

- Studenti
- Grupi
- Lënda
- Regjistrimi

## 3. Modeli logjik

### Marrëdhëniet

| Entiteti A | Kardinaliteti | Entiteti B |
|---|---|---|
| Grupi | 1:N | Studenti |
| Studenti | 1:N | Regjistrimi |
| Lënda | 1:N | Regjistrimi |
| Studenti | N:M | Lënda |

Marrëdhënia N:M implementohet nëpërmjet
tabelës ndërmjetëse regjistrimet.

## 4. Diagrami ERD

![Diagrami ERD](diagrami-erd.png)

[Skedari i editueshëm Draw.io](diagrami-erd.drawio)

## 5. Modeli fizik

### 5.1 Tabela grupet

| Atributi | Tipi | Kufizimi |
|---|---|---|
| id | BIGINT | PK, IDENTITY |
| emertimi | VARCHAR(50) | NOT NULL |
| viti_akademik | VARCHAR(9) | NOT NULL |

Kufizim i përbërë:

UNIQUE (emertimi, viti_akademik)

### 5.2 Tabela studentet

| Atributi | Tipi | Kufizimi |
|---|---|---|
| id | BIGINT | PK, IDENTITY |
| nr_matrikullimi | VARCHAR(30) | UNIQUE, NOT NULL |
| emri | VARCHAR(60) | NOT NULL |
| mbiemri | VARCHAR(60) | NOT NULL |
| email | VARCHAR(254) | UNIQUE, NOT NULL |
| grupi_id | BIGINT | FK, NOT NULL |
| krijuar_me | TIMESTAMPTZ | DEFAULT NOW(), NOT NULL |

Çelësi i huaj:

grupi_id REFERENCES grupet(id)

Emri dhe mbiemri nuk duhet të jenë bosh.

Email-i duhet të normalizohet në shkronja të vogla.

### 5.3 Tabela lendet

| Atributi | Tipi | Kufizimi |
|---|---|---|
| id | BIGINT | PK, IDENTITY |
| kodi | VARCHAR(20) | UNIQUE, NOT NULL |
| emertimi | VARCHAR(150) | NOT NULL |
| kredite | NUMERIC(4,1) | CHECK > 0, NOT NULL |

### 5.4 Tabela regjistrimet

| Atributi | Tipi | Kufizimi |
|---|---|---|
| id | BIGINT | PK, IDENTITY |
| studenti_id | BIGINT | FK, NOT NULL |
| lenda_id | BIGINT | FK, NOT NULL |
| data_regjistrimit | DATE | DEFAULT CURRENT_DATE, NOT NULL |

Çelësat e huaj:

studenti_id REFERENCES studentet(id)

lenda_id REFERENCES lendet(id)

Kufizim i përbërë:

UNIQUE (studenti_id, lenda_id)

## 6. Integriteti i të dhënave

### Integriteti i entitetit

Çdo tabelë ka një Primary Key unik.

### Integriteti referencial

Foreign Key garanton që rekordet e referuara
ekzistojnë në tabelat përkatëse.

### Integriteti i domenit

Tipet e të dhënave dhe kufizimet CHECK
përcaktojnë vlerat e lejuara.

## 7. Politikat e fshirjes

| Marrëdhënia | ON DELETE |
|---|---|
| grupet - studentet | RESTRICT |
| studentet - regjistrimet | CASCADE |
| lendet - regjistrimet | RESTRICT |

Fshirja e një grupi që përmban studentë
nuk lejohet.

Fshirja e një studenti fshin edhe
regjistrimet e tij në lëndë.

Fshirja e një lënde me regjistrime
nuk lejohet.

## 8. Siguria

Të gjitha tabelat do të përdorin RLS.

Politikat e aksesit do të implementohen
gjatë konfigurimit të sigurisë.

Do të përdoren vetëm të dhëna fiktive.

## 9. Përfundime

Modeli fizik do të implementohet në PostgreSQL
nëpërmjet platformës Supabase.

Ky dokument përfaqëson projektimin e databazës,
jo implementimin e saj përfundimtar.
