
-- =====================================================
-- SEMINAR-LABORATORI 5
-- Commit 05 - Kerkesat JOIN
-- =====================================================


-- =====================================================
-- 01. INNER JOIN
-- Studentet dhe grupet e tyre
-- =====================================================

SELECT
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri,
    g.emertimi AS grupi,
    g.viti_akademik

FROM public.studentet s

INNER JOIN public.grupet g
    ON s.grupi_id = g.id

ORDER BY s.nr_matrikullimi;


-- =====================================================
-- 02. LEFT JOIN
-- Te gjitha grupet, edhe ato pa studente
-- =====================================================

SELECT
    g.emertimi AS grupi,
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri

FROM public.grupet g

LEFT JOIN public.studentet s
    ON g.id = s.grupi_id

ORDER BY g.emertimi, s.nr_matrikullimi;


-- =====================================================
-- 03. RIGHT JOIN
-- Te gjitha grupet, edhe ato pa studente
-- =====================================================

SELECT
    g.emertimi AS grupi,
    s.emri,
    s.mbiemri

FROM public.studentet s

RIGHT JOIN public.grupet g
    ON s.grupi_id = g.id

ORDER BY g.emertimi;


-- =====================================================
-- 04. FULL OUTER JOIN
-- Te gjitha rekordet nga te dyja tabelat
-- =====================================================

SELECT
    g.emertimi AS grupi,
    s.emri,
    s.mbiemri

FROM public.grupet g

FULL OUTER JOIN public.studentet s
    ON g.id = s.grupi_id;


-- =====================================================
-- 05. JOIN ME TRI TABELA
-- Studentet dhe lendet ku jane regjistruar
-- =====================================================

SELECT
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri,
    l.kodi,
    l.emertimi AS lenda,
    l.kredite

FROM public.regjistrimet r

INNER JOIN public.studentet s
    ON r.studenti_id = s.id

INNER JOIN public.lendet l
    ON r.lenda_id = l.id

ORDER BY s.nr_matrikullimi, l.kodi;


-- =====================================================
-- 06. JOIN ME KATER TABELA
-- Raporti i plote i regjistrimeve
-- =====================================================

SELECT
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri,
    g.emertimi AS grupi,
    g.viti_akademik,
    l.kodi,
    l.emertimi AS lenda,
    l.kredite,
    r.data_regjistrimit

FROM public.regjistrimet r

JOIN public.studentet s
    ON r.studenti_id = s.id

JOIN public.grupet g
    ON s.grupi_id = g.id

JOIN public.lendet l
    ON r.lenda_id = l.id

ORDER BY s.nr_matrikullimi, l.kodi;


-- =====================================================
-- 07. STUDENTET PA REGJISTRIME
-- =====================================================

SELECT
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri

FROM public.studentet s

LEFT JOIN public.regjistrimet r
    ON s.id = r.studenti_id

WHERE r.id IS NULL;


-- =====================================================
-- 08. GRUPET PA STUDENTE
-- =====================================================

SELECT
    g.emertimi,
    g.viti_akademik

FROM public.grupet g

LEFT JOIN public.studentet s
    ON g.id = s.grupi_id

WHERE s.id IS NULL;


-- =====================================================
-- 09. STUDENTET E NJE LENDE SPECIFIKE
-- =====================================================

SELECT
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri,
    l.emertimi AS lenda

FROM public.studentet s

JOIN public.regjistrimet r
    ON s.id = r.studenti_id

JOIN public.lendet l
    ON r.lenda_id = l.id

WHERE l.kodi = 'IP101'

ORDER BY s.mbiemri, s.emri;
