-- SEMINAR-LABORATORI 5
-- Commit 07 - Autorizimi CRUD

BEGIN;

REVOKE ALL ON TABLE
    public.studentet,
    public.grupet,
    public.lendet,
    public.regjistrimet
FROM PUBLIC, anon, authenticated;

GRANT USAGE ON SCHEMA public
TO authenticated;

GRANT SELECT ON TABLE
    public.studentet,
    public.grupet,
    public.lendet,
    public.regjistrimet
TO authenticated;

GRANT INSERT, UPDATE, DELETE
ON public.studentet
TO authenticated;

GRANT USAGE ON SEQUENCE
    public.studentet_id_seq
TO authenticated;

ALTER TABLE public.studentet ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grupet ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lendet ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.regjistrimet ENABLE ROW LEVEL SECURITY;

-- Heqja e politikave publike te Commit 06

DROP POLICY IF EXISTS studentet_lexim_demo ON public.studentet;
DROP POLICY IF EXISTS grupet_lexim_demo ON public.grupet;
DROP POLICY IF EXISTS lendet_lexim_demo ON public.lendet;
DROP POLICY IF EXISTS regjistrimet_lexim_demo ON public.regjistrimet;

-- Politikat e reja

DROP POLICY IF EXISTS studentet_crud ON public.studentet;
CREATE POLICY studentet_crud
ON public.studentet
FOR ALL
TO authenticated
USING (auth.uid() = '996a37bc-9da7-454c-8b61-a25233a253ac'::uuid)
WITH CHECK (auth.uid() = '996a37bc-9da7-454c-8b61-a25233a253ac'::uuid);

DROP POLICY IF EXISTS grupet_lexim ON public.grupet;
CREATE POLICY grupet_lexim
ON public.grupet
FOR SELECT
TO authenticated
USING (auth.uid() = '996a37bc-9da7-454c-8b61-a25233a253ac'::uuid);

DROP POLICY IF EXISTS lendet_lexim ON public.lendet;
CREATE POLICY lendet_lexim
ON public.lendet
FOR SELECT
TO authenticated
USING (auth.uid() = '996a37bc-9da7-454c-8b61-a25233a253ac'::uuid);

DROP POLICY IF EXISTS regjistrimet_lexim ON public.regjistrimet;
CREATE POLICY regjistrimet_lexim
ON public.regjistrimet
FOR SELECT
TO authenticated
USING (auth.uid() = '996a37bc-9da7-454c-8b61-a25233a253ac'::uuid);

COMMIT;

SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public'
AND tablename IN (
    'studentet', 'grupet',
    'lendet', 'regjistrimet'
)
ORDER BY tablename;