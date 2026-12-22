
-- =====================================================
-- SEMINAR-LABORATORI 5
-- Commit 05 - Testimi i automatizuar
-- =====================================================

BEGIN;

CREATE TEMP TABLE rezultatet_testimit (
    id VARCHAR(20),
    testi TEXT,
    statusi VARCHAR(10),
    detaje TEXT
) ON COMMIT DROP;


DO $$
DECLARE
    v_grupi BIGINT;
    v_studenti BIGINT;
    v_lenda BIGINT;
    v_numri INTEGER;

BEGIN

    SELECT id INTO STRICT v_grupi
    FROM public.grupet
    WHERE emertimi = 'G1'
      AND viti_akademik = '2026-2027';

    SELECT id INTO STRICT v_studenti
    FROM public.studentet
    WHERE nr_matrikullimi = 'ST001';

    SELECT id INTO STRICT v_lenda
    FROM public.lendet
    WHERE kodi = 'IP101';


    -- TESTI 01: INSERT i vlefshem

    BEGIN

        INSERT INTO public.studentet (
            nr_matrikullimi, emri, mbiemri,
            email, grupi_id
        )
        VALUES (
            'TEST-L5-001', 'Student', 'Test',
            'test.l5@example.com', v_grupi
        );

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-15',
            'Regjistrimi i vlefshem',
            'PASS',
            'Studenti u regjistrua'
        );

    EXCEPTION WHEN OTHERS THEN

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-15',
            'Regjistrimi i vlefshem',
            'FAIL', SQLERRM
        );

    END;


    -- TESTI 02: Matrikullimi i dublikuar

    BEGIN

        INSERT INTO public.studentet (
            nr_matrikullimi, emri, mbiemri,
            email, grupi_id
        )
        VALUES (
            'ST001', 'Student', 'Test',
            'test.duplicate@example.com', v_grupi
        );

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-16',
            'Matrikullimi i dublikuar',
            'FAIL', 'Dublikata u pranua'
        );

    EXCEPTION
        WHEN unique_violation THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-16',
                'Matrikullimi i dublikuar',
                'PASS', 'Dublikata u refuzua'
            );

        WHEN OTHERS THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-16',
                'Matrikullimi i dublikuar',
                'FAIL', SQLERRM
            );

    END;


    -- TESTI 03: Email i dublikuar

    BEGIN

        INSERT INTO public.studentet (
            nr_matrikullimi, emri, mbiemri,
            email, grupi_id
        )
        VALUES (
            'TEST-L5-003', 'Student', 'Test',
            'ardit@example.com', v_grupi
        );

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-17',
            'Email i dublikuar',
            'FAIL', 'Email-i u pranua'
        );

    EXCEPTION
        WHEN unique_violation THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-17',
                'Email i dublikuar',
                'PASS', 'Email-i u refuzua'
            );

        WHEN OTHERS THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-17',
                'Email i dublikuar',
                'FAIL', SQLERRM
            );

    END;


    -- TESTI 04: Emri bosh

    BEGIN

        INSERT INTO public.studentet (
            nr_matrikullimi, emri, mbiemri,
            email, grupi_id
        )
        VALUES (
            'TEST-L5-004', '', 'Test',
            'test4@example.com', v_grupi
        );

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-18',
            'Emri bosh',
            'FAIL', 'Emri bosh u pranua'
        );

    EXCEPTION
        WHEN check_violation THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-18',
                'Emri bosh',
                'PASS', 'Emri bosh u refuzua'
            );

        WHEN OTHERS THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-18',
                'Emri bosh',
                'FAIL', SQLERRM
            );

    END;


    -- TESTI 05: Foreign Key i pavlefshem

    BEGIN

        INSERT INTO public.studentet (
            nr_matrikullimi, emri, mbiemri,
            email, grupi_id
        )
        VALUES (
            'TEST-L5-005', 'Student', 'Test',
            'test5@example.com', -1
        );

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-19',
            'Grupi nuk ekziston',
            'FAIL', 'Foreign Key u pranua'
        );

    EXCEPTION
        WHEN foreign_key_violation THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-19',
                'Grupi nuk ekziston',
                'PASS', 'Foreign Key u refuzua'
            );

        WHEN OTHERS THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-19',
                'Grupi nuk ekziston',
                'FAIL', SQLERRM
            );

    END;


    -- TESTI 06: Kredite negative

    BEGIN

        INSERT INTO public.lendet (
            kodi, emertimi, kredite
        )
        VALUES (
            'TEST-L5-006', 'Lenda test', -5
        );

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-20',
            'Kredite negative',
            'FAIL', 'Kreditet u pranuan'
        );

    EXCEPTION
        WHEN check_violation THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-20',
                'Kredite negative',
                'PASS', 'Kreditet u refuzuan'
            );

        WHEN OTHERS THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-20',
                'Kredite negative',
                'FAIL', SQLERRM
            );

    END;


    -- TESTI 07: Regjistrimi i dyfishte

    BEGIN

        INSERT INTO public.regjistrimet (
            studenti_id, lenda_id
        )
        VALUES (v_studenti, v_lenda);

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-21',
            'Regjistrimi i dyfishte',
            'FAIL', 'Dublikata u pranua'
        );

    EXCEPTION
        WHEN unique_violation THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-21',
                'Regjistrimi i dyfishte',
                'PASS', 'Dublikata u refuzua'
            );

        WHEN OTHERS THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-21',
                'Regjistrimi i dyfishte',
                'FAIL', SQLERRM
            );

    END;


    -- TESTI 08: UPDATE

    BEGIN

        UPDATE public.studentet
        SET emri = 'Student i Modifikuar'
        WHERE nr_matrikullimi = 'TEST-L5-001';

        GET DIAGNOSTICS v_numri = ROW_COUNT;

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-22',
            'Modifikimi i studentit',
            CASE WHEN v_numri = 1
                 THEN 'PASS' ELSE 'FAIL' END,
            'Rekorde te modifikuara: ' || v_numri
        );

    EXCEPTION WHEN OTHERS THEN

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-22',
            'Modifikimi i studentit',
            'FAIL', SQLERRM
        );

    END;


    -- TESTI 09: ON DELETE RESTRICT

    BEGIN

        DELETE FROM public.grupet
        WHERE id = v_grupi;

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-23',
            'ON DELETE RESTRICT',
            'FAIL', 'Grupi u fshi'
        );

    EXCEPTION
        WHEN foreign_key_violation THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-23',
                'ON DELETE RESTRICT',
                'PASS', 'Fshirja u refuzua'
            );

        WHEN OTHERS THEN

            INSERT INTO rezultatet_testimit
            VALUES (
                'DB-TC-23',
                'ON DELETE RESTRICT',
                'FAIL', SQLERRM
            );

    END;


    -- TESTI 10: ON DELETE CASCADE

    BEGIN

        INSERT INTO public.regjistrimet (
            studenti_id, lenda_id
        )
        SELECT id, v_lenda
        FROM public.studentet
        WHERE nr_matrikullimi = 'TEST-L5-001';

        IF NOT FOUND THEN
            RAISE EXCEPTION
                'Studenti i testimit nuk ekziston';
        END IF;

        SELECT id INTO STRICT v_studenti
        FROM public.studentet
        WHERE nr_matrikullimi = 'TEST-L5-001';

        DELETE FROM public.studentet
        WHERE id = v_studenti;

        GET DIAGNOSTICS v_numri = ROW_COUNT;

        IF v_numri <> 1 THEN
            RAISE EXCEPTION
                'Studenti nuk u fshi';
        END IF;

        SELECT COUNT(*) INTO v_numri
        FROM public.regjistrimet
        WHERE studenti_id = v_studenti;

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-24',
            'ON DELETE CASCADE',
            CASE WHEN v_numri = 0
                 THEN 'PASS' ELSE 'FAIL' END,
            'Regjistrime te mbetura: ' || v_numri
        );

    EXCEPTION WHEN OTHERS THEN

        INSERT INTO rezultatet_testimit
        VALUES (
            'DB-TC-24',
            'ON DELETE CASCADE',
            'FAIL', SQLERRM
        );

    END;

END $$;


-- =====================================================
-- RAPORTI I TESTIMIT
-- =====================================================

SELECT *
FROM rezultatet_testimit
ORDER BY id;


-- =====================================================
-- PERMBLEDHJA STATISTIKORE
-- =====================================================

SELECT
    COUNT(*) AS total_testet,

    COUNT(*) FILTER (
        WHERE statusi = 'PASS'
    ) AS kaluan,

    COUNT(*) FILTER (
        WHERE statusi = 'FAIL'
    ) AS deshtuan,

    ROUND(
        100.0 * COUNT(*) FILTER (
            WHERE statusi = 'PASS'
        ) / NULLIF(COUNT(*), 0),
        2
    ) AS perqindja_suksesit

FROM rezultatet_testimit;


-- Anulimi i ndryshimeve te testimit

ROLLBACK;
