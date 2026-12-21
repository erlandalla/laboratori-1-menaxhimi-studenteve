
-- =====================================================
-- SEMINAR-LABORATORI 5
-- Commit 04 - Verifikimi i struktures
-- PostgreSQL / Supabase
-- =====================================================


-- TESTI 01
-- Identifikimi i tabelave

SELECT
    table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
  AND table_name IN (
      'grupet',
      'lendet',
      'studentet',
      'regjistrimet'
  )
ORDER BY table_name;


-- TESTI 02
-- Identifikimi i kolonave dhe tipeve

SELECT
    table_name,
    column_name,
    data_type,
    character_maximum_length,
    is_nullable,
    column_default,
    is_identity
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name IN (
      'grupet',
      'lendet',
      'studentet',
      'regjistrimet'
  )
ORDER BY table_name, ordinal_position;


-- TESTI 03
-- Identifikimi i kufizimeve

SELECT
    table_name,
    constraint_name,
    constraint_type
FROM information_schema.table_constraints
WHERE table_schema = 'public'
  AND table_name IN (
      'grupet',
      'lendet',
      'studentet',
      'regjistrimet'
  )
ORDER BY table_name, constraint_type;


-- TESTI 04
-- Identifikimi i Foreign Keys

SELECT
    tc.table_name AS tabela,
    kcu.column_name AS foreign_key,
    ccu.table_name AS tabela_referuar,
    ccu.column_name AS kolona_referuar,
    rc.delete_rule AS on_delete,
    rc.update_rule AS on_update

FROM information_schema.table_constraints tc

JOIN information_schema.key_column_usage kcu
    ON tc.constraint_catalog = kcu.constraint_catalog
    AND tc.constraint_schema = kcu.constraint_schema
    AND tc.constraint_name = kcu.constraint_name

JOIN information_schema.constraint_column_usage ccu
    ON tc.constraint_catalog = ccu.constraint_catalog
    AND tc.constraint_schema = ccu.constraint_schema
    AND tc.constraint_name = ccu.constraint_name

JOIN information_schema.referential_constraints rc
    ON tc.constraint_catalog = rc.constraint_catalog
    AND tc.constraint_schema = rc.constraint_schema
    AND tc.constraint_name = rc.constraint_name

WHERE tc.constraint_type = 'FOREIGN KEY'
  AND tc.table_schema = 'public'
  AND tc.table_name IN (
      'studentet',
      'regjistrimet'
  )
ORDER BY tc.table_name, kcu.column_name;


-- TESTI 05
-- Identifikimi i indekseve

SELECT
    tablename AS tabela,
    indexname AS indeksi,
    indexdef AS perkufizimi
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename IN (
      'grupet',
      'lendet',
      'studentet',
      'regjistrimet'
  )
ORDER BY tablename, indexname;


-- TESTI 06
-- Kontrolli i Row Level Security

SELECT
    schemaname AS skema,
    tablename AS tabela,
    rowsecurity AS rls_aktiv
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN (
      'grupet',
      'lendet',
      'studentet',
      'regjistrimet'
  )
ORDER BY tablename;


-- TESTI 07
-- Kontrolli i numrit te rekordeve

SELECT 'grupet' AS tabela, COUNT(*) AS rekorde
FROM public.grupet

UNION ALL

SELECT 'lendet', COUNT(*)
FROM public.lendet

UNION ALL

SELECT 'studentet', COUNT(*)
FROM public.studentet

UNION ALL

SELECT 'regjistrimet', COUNT(*)
FROM public.regjistrimet;


-- TESTI 08
-- Kontrolli i aksesit nga frontend

SELECT
    r.roli,
    t.tabela,
    HAS_TABLE_PRIVILEGE(
        r.roli, 'public.' || t.tabela, 'SELECT'
    ) AS mund_te_lexoje,
    HAS_TABLE_PRIVILEGE(
        r.roli, 'public.' || t.tabela, 'INSERT'
    ) AS mund_te_shtoje,
    HAS_TABLE_PRIVILEGE(
        r.roli, 'public.' || t.tabela, 'UPDATE'
    ) AS mund_te_modifikoje,
    HAS_TABLE_PRIVILEGE(
        r.roli, 'public.' || t.tabela, 'DELETE'
    ) AS mund_te_fshije
FROM (
    VALUES ('anon'), ('authenticated')
) AS r(roli)
CROSS JOIN (
    VALUES
        ('grupet'),
        ('lendet'),
        ('studentet'),
        ('regjistrimet')
) AS t(tabela);


-- =====================================================
-- FUND
-- Komandat jane vetem per lexim dhe verifikim.
-- =====================================================
