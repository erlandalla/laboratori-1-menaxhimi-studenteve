
-- =====================================================
-- SEMINAR-LABORATORI 5
-- Commit 05 - Operacionet CRUD
-- =====================================================

BEGIN;

-- =====================================================
-- CREATE - INSERT
-- =====================================================

INSERT INTO public.studentet (
    nr_matrikullimi,
    emri,
    mbiemri,
    email,
    grupi_id
)
VALUES (
    'DEMO-CRUD-001',
    'Alban',
    'Test',
    'alban.crud@example.com',
    (
        SELECT id
        FROM public.grupet
        WHERE emertimi = 'G1'
          AND viti_akademik = '2026-2027'
    )
)
RETURNING *;


-- =====================================================
-- READ - SELECT
-- =====================================================

-- Leximi i te gjithe studenteve

SELECT *
FROM public.studentet;


-- Leximi i kolonave te perzgjedhura

SELECT
    nr_matrikullimi,
    emri,
    mbiemri,
    email
FROM public.studentet;


-- Kerkimi sipas matrikullimit

SELECT *
FROM public.studentet
WHERE nr_matrikullimi = 'ST001';


-- Kerkimi sipas emrit

SELECT *
FROM public.studentet
WHERE emri = 'Ardit';


-- Kerkimi pa dallim shkronjash

SELECT *
FROM public.studentet
WHERE emri ILIKE '%ard%';


-- Kerkimi sipas emrit ose mbiemrit

SELECT *
FROM public.studentet
WHERE emri ILIKE '%hoxha%'
   OR mbiemri ILIKE '%hoxha%';


-- Renditja alfabetike

SELECT *
FROM public.studentet
ORDER BY mbiemri ASC, emri ASC;


-- Kufizimi i rezultateve

SELECT *
FROM public.studentet
ORDER BY id
LIMIT 5;


-- =====================================================
-- UPDATE - MODIFIKIMI
-- =====================================================

UPDATE public.studentet
SET
    emri = 'Alban i Modifikuar',
    email = 'alban.modifikuar@example.com'
WHERE nr_matrikullimi = 'DEMO-CRUD-001'
RETURNING *;


-- Verifikimi i modifikimit

SELECT *
FROM public.studentet
WHERE nr_matrikullimi = 'DEMO-CRUD-001';


-- =====================================================
-- DELETE - FSHIRJA
-- =====================================================

DELETE FROM public.studentet
WHERE nr_matrikullimi = 'DEMO-CRUD-001'
RETURNING *;


-- Verifikimi i fshirjes

SELECT *
FROM public.studentet
WHERE nr_matrikullimi = 'DEMO-CRUD-001';


-- Anulimi i ndryshimeve te demonstrimit

ROLLBACK;
