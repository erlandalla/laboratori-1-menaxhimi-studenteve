
-- ============================================
-- SEMINAR-LABORATORI 5
-- Inxhinieri Programesh
-- Sistemi i Menaxhimit te Studenteve
-- Commit 03 - Kontrolli i databazes
-- PostgreSQL / Supabase
-- ============================================

-- TESTI 01
-- Identifikimi i versionit PostgreSQL

SELECT version() AS versioni_postgresql;


-- TESTI 02
-- Identifikimi i databazes

SELECT current_database() AS databaza;


-- TESTI 03
-- Identifikimi i skemes aktive

SELECT current_schema() AS skema;


-- TESTI 04
-- Data dhe ora e serverit

SELECT
    CURRENT_DATE AS data,
    CURRENT_TIMESTAMP AS data_ora;


-- TESTI 05
-- Kontrolli i ekzekutimit SQL

SELECT
    'Menaxhimi i Studentëve' AS projekti,
    'PostgreSQL' AS databaza,
    'Supabase' AS platforma,
    'Lidhja funksionon' AS statusi;


-- TESTI 06
-- Identifikimi i tabelave ekzistuese

SELECT
    table_schema,
    table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;


-- ============================================
-- FUND
-- Ky skedar nuk krijon, modifikon ose fshin
-- tabela apo te dhena.
-- ============================================
