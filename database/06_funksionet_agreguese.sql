
-- =====================================================
-- SEMINAR-LABORATORI 5
-- Commit 05 - Funksionet agreguese
-- =====================================================


-- 01. COUNT
-- Numri total i studenteve

SELECT COUNT(*) AS total_studentet
FROM public.studentet;


-- 02. COUNT + GROUP BY
-- Numri i studenteve sipas grupit

SELECT
    g.emertimi AS grupi,
    COUNT(s.id) AS numri_studenteve

FROM public.grupet g

LEFT JOIN public.studentet s
    ON g.id = s.grupi_id

GROUP BY g.id, g.emertimi

ORDER BY g.emertimi;


-- 03. COUNT + GROUP BY
-- Numri i studenteve sipas lendes

SELECT
    l.kodi,
    l.emertimi AS lenda,
    COUNT(r.id) AS numri_studenteve

FROM public.lendet l

LEFT JOIN public.regjistrimet r
    ON l.id = r.lenda_id

GROUP BY l.id, l.kodi, l.emertimi

ORDER BY numri_studenteve DESC, l.kodi;


-- 04. SUM
-- Kreditet totale te lendeve

SELECT SUM(kredite) AS kredite_totale
FROM public.lendet;


-- 05. AVG
-- Mesatarja e krediteve

SELECT ROUND(AVG(kredite), 2)
    AS mesatarja_krediteve
FROM public.lendet;


-- 06. MIN dhe MAX

SELECT
    MIN(kredite) AS minimumi,
    MAX(kredite) AS maksimumi
FROM public.lendet;


-- 07. Kreditet e regjistruara per student

SELECT
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri,
    COUNT(r.id) AS numri_lendeve,
    COALESCE(SUM(l.kredite), 0)
        AS kredite_totale

FROM public.studentet s

LEFT JOIN public.regjistrimet r
    ON s.id = r.studenti_id

LEFT JOIN public.lendet l
    ON r.lenda_id = l.id

GROUP BY
    s.id,
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri

ORDER BY kredite_totale DESC,
         s.nr_matrikullimi;


-- 08. HAVING
-- Studentet me te pakten tri lende

SELECT
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri,
    COUNT(r.id) AS numri_lendeve

FROM public.studentet s

JOIN public.regjistrimet r
    ON s.id = r.studenti_id

GROUP BY
    s.id,
    s.nr_matrikullimi,
    s.emri,
    s.mbiemri

HAVING COUNT(r.id) >= 3;


-- 09. Raporti i pergjithshem

SELECT
    (SELECT COUNT(*) FROM public.studentet)
        AS total_studentet,

    (SELECT COUNT(*) FROM public.grupet)
        AS total_grupet,

    (SELECT COUNT(*) FROM public.lendet)
        AS total_lendet,

    (SELECT COUNT(*) FROM public.regjistrimet)
        AS total_regjistrimet;
