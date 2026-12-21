
-- =====================================================
-- SEMINAR-LABORATORI 5
-- Inxhinieri Programesh
-- Sistemi i Menaxhimit te Studenteve
-- Commit 04 - Implementimi i databazes
-- PostgreSQL / Supabase
-- =====================================================

BEGIN;

-- =====================================================
-- 01. TABELA GRUPET
-- =====================================================

CREATE TABLE public.grupet (

    id BIGINT GENERATED ALWAYS AS IDENTITY,

    emertimi VARCHAR(50) NOT NULL,

    viti_akademik VARCHAR(9) NOT NULL,

    CONSTRAINT pk_grupet
        PRIMARY KEY (id),

    CONSTRAINT uq_grupet_emertimi_viti
        UNIQUE (emertimi, viti_akademik),

    CONSTRAINT chk_grupet_emertimi
        CHECK (BTRIM(emertimi) <> ''),

    CONSTRAINT chk_grupet_viti
        CHECK (
            CASE
                WHEN viti_akademik ~ '^[0-9]{4}-[0-9]{4}$'
                THEN
                    RIGHT(viti_akademik, 4)::INTEGER =
                    LEFT(viti_akademik, 4)::INTEGER + 1
                ELSE FALSE
            END
        )
);


-- =====================================================
-- 02. TABELA LENDET
-- =====================================================

CREATE TABLE public.lendet (

    id BIGINT GENERATED ALWAYS AS IDENTITY,

    kodi VARCHAR(20) NOT NULL,

    emertimi VARCHAR(150) NOT NULL,

    kredite NUMERIC(4,1) NOT NULL,

    CONSTRAINT pk_lendet
        PRIMARY KEY (id),

    CONSTRAINT uq_lendet_kodi
        UNIQUE (kodi),

    CONSTRAINT chk_lendet_kodi
        CHECK (BTRIM(kodi) <> ''),

    CONSTRAINT chk_lendet_emertimi
        CHECK (BTRIM(emertimi) <> ''),

    CONSTRAINT chk_lendet_kredite
        CHECK (
            kredite > 0
            AND kredite <> 'NaN'::NUMERIC
        )
);


-- =====================================================
-- 03. TABELA STUDENTET
-- =====================================================

CREATE TABLE public.studentet (

    id BIGINT GENERATED ALWAYS AS IDENTITY,

    nr_matrikullimi VARCHAR(30) NOT NULL,

    emri VARCHAR(60) NOT NULL,

    mbiemri VARCHAR(60) NOT NULL,

    email VARCHAR(254) NOT NULL,

    grupi_id BIGINT NOT NULL,

    krijuar_me TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT pk_studentet
        PRIMARY KEY (id),

    CONSTRAINT uq_studentet_matrikullimi
        UNIQUE (nr_matrikullimi),

    CONSTRAINT uq_studentet_email
        UNIQUE (email),

    CONSTRAINT chk_studentet_matrikullimi
        CHECK (BTRIM(nr_matrikullimi) <> ''),

    CONSTRAINT chk_studentet_emri
        CHECK (BTRIM(emri) <> ''),

    CONSTRAINT chk_studentet_mbiemri
        CHECK (BTRIM(mbiemri) <> ''),

    CONSTRAINT chk_studentet_email
        CHECK (
            email = LOWER(BTRIM(email))
            AND email ~
            '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
        ),

    CONSTRAINT fk_studentet_grupet
        FOREIGN KEY (grupi_id)
        REFERENCES public.grupet(id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT
);


-- =====================================================
-- 04. TABELA REGJISTRIMET
-- =====================================================

CREATE TABLE public.regjistrimet (

    id BIGINT GENERATED ALWAYS AS IDENTITY,

    studenti_id BIGINT NOT NULL,

    lenda_id BIGINT NOT NULL,

    data_regjistrimit DATE NOT NULL
        DEFAULT CURRENT_DATE,

    CONSTRAINT pk_regjistrimet
        PRIMARY KEY (id),

    CONSTRAINT uq_regjistrimet_studenti_lenda
        UNIQUE (studenti_id, lenda_id),

    CONSTRAINT fk_regjistrimet_studentet
        FOREIGN KEY (studenti_id)
        REFERENCES public.studentet(id)
        ON DELETE CASCADE
        ON UPDATE RESTRICT,

    CONSTRAINT fk_regjistrimet_lendet
        FOREIGN KEY (lenda_id)
        REFERENCES public.lendet(id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT
);


-- =====================================================
-- 05. KRIJIMI I INDEKSEVE
-- =====================================================

CREATE INDEX idx_studentet_grupi_id
    ON public.studentet(grupi_id);

CREATE INDEX idx_regjistrimet_lenda_id
    ON public.regjistrimet(lenda_id);

CREATE INDEX idx_studentet_mbiemri_emri
    ON public.studentet(mbiemri, emri);


-- =====================================================
-- 06. AKTIVIZIMI I ROW LEVEL SECURITY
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
-- 07. KUFIZIMI I AKSESIT NGA FRONTEND
-- =====================================================

REVOKE ALL ON TABLE
    public.grupet,
    public.lendet,
    public.studentet,
    public.regjistrimet
FROM PUBLIC, anon, authenticated;


-- =====================================================
-- 08. DOKUMENTIMI I TABELAVE
-- =====================================================

COMMENT ON TABLE public.grupet IS
    'Grupet mesimore te studenteve';

COMMENT ON TABLE public.lendet IS
    'Lendet mesimore dhe kreditet';

COMMENT ON TABLE public.studentet IS
    'Te dhenat e studenteve te regjistruar';

COMMENT ON TABLE public.regjistrimet IS
    'Regjistrimet e studenteve ne lendet mesimore';


-- =====================================================
-- 09. PERFUNDIMI I TRANSAKSIONIT
-- =====================================================

COMMIT;


-- =====================================================
-- FUND
-- =====================================================
