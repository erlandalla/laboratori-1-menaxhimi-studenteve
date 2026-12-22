
-- =====================================================
-- SEMINAR-LABORATORI 5
-- Commit 05 - Te dhenat fillestare
-- PostgreSQL / Supabase
-- =====================================================

BEGIN;

-- =====================================================
-- 01. GRUPET
-- =====================================================

INSERT INTO public.grupet (
    emertimi,
    viti_akademik
)
VALUES
    ('G1', '2026-2027'),
    ('G2', '2026-2027'),
    ('G3', '2026-2027')
ON CONFLICT (emertimi, viti_akademik)
DO NOTHING;


-- =====================================================
-- 02. LENDET
-- =====================================================

INSERT INTO public.lendet (
    kodi,
    emertimi,
    kredite
)
VALUES
    ('IP101', 'Inxhinieri Programesh', 6),
    ('GIS101', 'Sisteme Informacioni Gjeografik', 6),
    ('DB101', 'Bazat e te Dhenave', 5),
    ('PR101', 'Programim', 6),
    ('RS101', 'Remote Sensing', 5)
ON CONFLICT (kodi)
DO NOTHING;


-- =====================================================
-- 03. STUDENTET
-- =====================================================

INSERT INTO public.studentet (
    nr_matrikullimi,
    emri,
    mbiemri,
    email,
    grupi_id
)

SELECT
    s.matrikullimi,
    s.emri,
    s.mbiemri,
    s.email,
    g.id

FROM (
    VALUES
        ('ST001', 'Ardit', 'Hoxha',
         'ardit@example.com', 'G1'),

        ('ST002', 'Ana', 'Kola',
         'ana@example.com', 'G1'),

        ('ST003', 'Erisa', 'Deda',
         'erisa@example.com', 'G1'),

        ('ST004', 'Elira', 'Leka',
         'elira@example.com', 'G2'),

        ('ST005', 'Andi', 'Meta',
         'andi@example.com', 'G2'),

        ('ST006', 'Sara', 'Basha',
         'sara@example.com', 'G2'),

        ('ST007', 'Ardit', 'Hoxha',
         'ardit2@example.com', 'G2'),

        ('ST008', 'Bora', 'Prenga',
         'bora@example.com', 'G1')

) AS s(
    matrikullimi,
    emri,
    mbiemri,
    email,
    grupi
)

JOIN public.grupet g
    ON g.emertimi = s.grupi
    AND g.viti_akademik = '2026-2027'

ON CONFLICT (nr_matrikullimi)
DO NOTHING;


-- =====================================================
-- 04. REGJISTRIMET NE LENDE
-- =====================================================

INSERT INTO public.regjistrimet (
    studenti_id,
    lenda_id
)

SELECT
    s.id,
    l.id

FROM (
    VALUES
        ('ST001', 'IP101'),
        ('ST001', 'GIS101'),
        ('ST001', 'DB101'),

        ('ST002', 'IP101'),
        ('ST002', 'PR101'),

        ('ST003', 'GIS101'),
        ('ST003', 'DB101'),

        ('ST004', 'IP101'),
        ('ST004', 'PR101'),
        ('ST004', 'RS101'),

        ('ST005', 'DB101'),
        ('ST005', 'PR101'),

        ('ST006', 'GIS101'),
        ('ST006', 'RS101'),

        ('ST007', 'IP101'),
        ('ST007', 'DB101')

) AS r(matrikullimi, kodi_lendes)

JOIN public.studentet s
    ON s.nr_matrikullimi = r.matrikullimi

JOIN public.lendet l
    ON l.kodi = r.kodi_lendes

ON CONFLICT (studenti_id, lenda_id)
DO NOTHING;

COMMIT;

-- =====================================================
-- 05. KONTROLLI I REKORDEVE
-- =====================================================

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
