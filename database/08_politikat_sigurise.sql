
-- =====================================================
-- SEMINAR-LABORATORI 5
-- Commit 06 - Siguria dhe lidhja me JavaScript
-- PostgreSQL / Supabase
-- =====================================================

BEGIN;

-- =====================================================
-- 01. AKTIVIZIMI I RLS
-- =====================================================

ALTER TABLE public.grupet
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.lendet
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.studentet
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.regjistrimet
    ENABLE ROW LEVEL SECURITY;


-- =====================================================
-- 02. KUFIZIMI I PRIVILEGJEVE
-- =====================================================

REVOKE ALL ON TABLE
    public.grupet,
    public.lendet,
    public.studentet,
    public.regjistrimet
FROM PUBLIC, anon, authenticated;


-- =====================================================
-- 03. LEJIMI I LEXIMIT
-- =====================================================

GRANT USAGE ON SCHEMA public
TO anon, authenticated;

GRANT SELECT ON TABLE
    public.grupet,
    public.lendet,
    public.studentet,
    public.regjistrimet
TO anon, authenticated;


-- =====================================================
-- 04. POLITIKAT RLS - GRUPET
-- =====================================================

DROP POLICY IF EXISTS grupet_lexim_demo
ON public.grupet;

CREATE POLICY grupet_lexim_demo
ON public.grupet
FOR SELECT
TO anon, authenticated
USING (true);


-- =====================================================
-- 05. POLITIKAT RLS - LENDET
-- =====================================================

DROP POLICY IF EXISTS lendet_lexim_demo
ON public.lendet;

CREATE POLICY lendet_lexim_demo
ON public.lendet
FOR SELECT
TO anon, authenticated
USING (true);


-- =====================================================
-- 06. POLITIKAT RLS - STUDENTET
-- =====================================================

DROP POLICY IF EXISTS studentet_lexim_demo
ON public.studentet;

CREATE POLICY studentet_lexim_demo
ON public.studentet
FOR SELECT
TO anon, authenticated
USING (true);


-- =====================================================
-- 07. POLITIKAT RLS - REGJISTRIMET
-- =====================================================

DROP POLICY IF EXISTS regjistrimet_lexim_demo
ON public.regjistrimet;

CREATE POLICY regjistrimet_lexim_demo
ON public.regjistrimet
FOR SELECT
TO anon, authenticated
USING (true);

COMMIT;


-- =====================================================
-- 08. VERIFIKIMI I POLITIKAVE
-- =====================================================

SELECT
    schemaname,
    tablename,
    policyname,
    roles,
    cmd,
    qual
FROM pg_policies
WHERE schemaname = 'public'
AND tablename IN (
    'grupet',
    'lendet',
    'studentet',
    'regjistrimet'
)
ORDER BY tablename, policyname;
