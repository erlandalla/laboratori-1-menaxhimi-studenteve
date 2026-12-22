
-- =====================================================
-- SEMINAR-LABORATORI 5
-- Commit 05 - Testimi i automatizuar i databazes
-- PostgreSQL / Supabase
-- Versioni 2 - Pa tabela te perkohshme
-- =====================================================

DO $$
DECLARE

    v_grupi BIGINT;
    v_studenti BIGINT;
    v_lenda BIGINT;
    v_test_studenti BIGINT;
    v_numri INTEGER;

    v_pass INTEGER := 0;
    v_fail INTEGER := 0;

BEGIN

    -- Identifikimi i te dhenave fillestare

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

    RAISE NOTICE '====================================';
    RAISE NOTICE 'RAPORTI I TESTIMIT - LABORATORI 5';
    RAISE NOTICE '====================================';

    -- Blloku i izoluar i testimit

    BEGIN

        -- TESTI 01
        -- Regjistrimi i vlefshem

        BEGIN

            INSERT INTO public.studentet (
                nr_matrikullimi,
                emri,
                mbiemri,
                email,
                grupi_id
            )
            VALUES (
                'TEST-L5-001',
                'Student',
                'Test',
                'test.l5@example.com',
                v_grupi
            )
            RETURNING id INTO v_test_studenti;

            v_pass := v_pass + 1;

            RAISE NOTICE
                'DB-TC-15 | PASS | Regjistrimi i vlefshem';

        EXCEPTION WHEN OTHERS THEN

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-15 | FAIL | %', SQLERRM;

        END;


        -- TESTI 02
        -- Matrikullimi i dublikuar

        BEGIN

            INSERT INTO public.studentet (
                nr_matrikullimi, emri, mbiemri,
                email, grupi_id
            )
            VALUES (
                'ST001', 'Student', 'Test',
                'test.duplicate@example.com',
                v_grupi
            );

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-16 | FAIL | Dublikata u pranua';

        EXCEPTION
            WHEN unique_violation THEN

                v_pass := v_pass + 1;

                RAISE NOTICE
                    'DB-TC-16 | PASS | Matrikullimi i dublikuar u refuzua';

            WHEN OTHERS THEN

                v_fail := v_fail + 1;

                RAISE NOTICE
                    'DB-TC-16 | FAIL | %', SQLERRM;

        END;


        -- TESTI 03
        -- Email i dublikuar

        BEGIN

            INSERT INTO public.studentet (
                nr_matrikullimi, emri, mbiemri,
                email, grupi_id
            )
            VALUES (
                'TEST-L5-003', 'Student', 'Test',
                'ardit@example.com', v_grupi
            );

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-17 | FAIL | Email-i u pranua';

        EXCEPTION
            WHEN unique_violation THEN

                v_pass := v_pass + 1;

                RAISE NOTICE
                    'DB-TC-17 | PASS | Email-i i dublikuar u refuzua';

            WHEN OTHERS THEN

                v_fail := v_fail + 1;

                RAISE NOTICE
                    'DB-TC-17 | FAIL | %', SQLERRM;

        END;


        -- TESTI 04
        -- Emri bosh

        BEGIN

            INSERT INTO public.studentet (
                nr_matrikullimi, emri, mbiemri,
                email, grupi_id
            )
            VALUES (
                'TEST-L5-004', '', 'Test',
                'test4@example.com', v_grupi
            );

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-18 | FAIL | Emri bosh u pranua';

        EXCEPTION
            WHEN check_violation THEN

                v_pass := v_pass + 1;

                RAISE NOTICE
                    'DB-TC-18 | PASS | Emri bosh u refuzua';

            WHEN OTHERS THEN

                v_fail := v_fail + 1;

                RAISE NOTICE
                    'DB-TC-18 | FAIL | %', SQLERRM;

        END;


        -- TESTI 05
        -- Foreign Key i pavlefshem

        BEGIN

            INSERT INTO public.studentet (
                nr_matrikullimi, emri, mbiemri,
                email, grupi_id
            )
            VALUES (
                'TEST-L5-005', 'Student', 'Test',
                'test5@example.com', -1
            );

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-19 | FAIL | Foreign Key u pranua';

        EXCEPTION
            WHEN foreign_key_violation THEN

                v_pass := v_pass + 1;

                RAISE NOTICE
                    'DB-TC-19 | PASS | Foreign Key u refuzua';

            WHEN OTHERS THEN

                v_fail := v_fail + 1;

                RAISE NOTICE
                    'DB-TC-19 | FAIL | %', SQLERRM;

        END;


        -- TESTI 06
        -- Kredite negative

        BEGIN

            INSERT INTO public.lendet (
                kodi, emertimi, kredite
            )
            VALUES (
                'TEST-L5-006', 'Lenda test', -5
            );

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-20 | FAIL | Kreditet negative u pranuan';

        EXCEPTION
            WHEN check_violation THEN

                v_pass := v_pass + 1;

                RAISE NOTICE
                    'DB-TC-20 | PASS | Kreditet negative u refuzuan';

            WHEN OTHERS THEN

                v_fail := v_fail + 1;

                RAISE NOTICE
                    'DB-TC-20 | FAIL | %', SQLERRM;

        END;


        -- TESTI 07
        -- Regjistrimi i dyfishte

        BEGIN

            INSERT INTO public.regjistrimet (
                studenti_id, lenda_id
            )
            VALUES (v_studenti, v_lenda);

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-21 | FAIL | Regjistrimi i dyfishte u pranua';

        EXCEPTION
            WHEN unique_violation THEN

                v_pass := v_pass + 1;

                RAISE NOTICE
                    'DB-TC-21 | PASS | Regjistrimi i dyfishte u refuzua';

            WHEN OTHERS THEN

                v_fail := v_fail + 1;

                RAISE NOTICE
                    'DB-TC-21 | FAIL | %', SQLERRM;

        END;


        -- TESTI 08
        -- Modifikimi i studentit

        BEGIN

            UPDATE public.studentet
            SET emri = 'Student i Modifikuar'
            WHERE id = v_test_studenti;

            GET DIAGNOSTICS v_numri = ROW_COUNT;

            IF v_numri = 1 THEN

                v_pass := v_pass + 1;

                RAISE NOTICE
                    'DB-TC-22 | PASS | Studenti u modifikua';

            ELSE

                v_fail := v_fail + 1;

                RAISE NOTICE
                    'DB-TC-22 | FAIL | Studenti nuk u modifikua';

            END IF;

        EXCEPTION WHEN OTHERS THEN

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-22 | FAIL | %', SQLERRM;

        END;


        -- TESTI 09
        -- ON DELETE RESTRICT

        BEGIN

            DELETE FROM public.grupet
            WHERE id = v_grupi;

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-23 | FAIL | Grupi u fshi';

        EXCEPTION
            WHEN foreign_key_violation THEN

                v_pass := v_pass + 1;

                RAISE NOTICE
                    'DB-TC-23 | PASS | ON DELETE RESTRICT funksionon';

            WHEN OTHERS THEN

                v_fail := v_fail + 1;

                RAISE NOTICE
                    'DB-TC-23 | FAIL | %', SQLERRM;

        END;


        -- TESTI 10
        -- ON DELETE CASCADE

        BEGIN

            IF v_test_studenti IS NULL THEN

                RAISE EXCEPTION
                    'Studenti i testimit nuk ekziston';

            END IF;

            INSERT INTO public.regjistrimet (
                studenti_id, lenda_id
            )
            VALUES (
                v_test_studenti,
                v_lenda
            );

            DELETE FROM public.studentet
            WHERE id = v_test_studenti;

            GET DIAGNOSTICS v_numri = ROW_COUNT;

            IF v_numri <> 1 THEN

                RAISE EXCEPTION
                    'Studenti nuk u fshi';

            END IF;

            SELECT COUNT(*) INTO v_numri
            FROM public.regjistrimet
            WHERE studenti_id = v_test_studenti;

            IF v_numri = 0 THEN

                v_pass := v_pass + 1;

                RAISE NOTICE
                    'DB-TC-24 | PASS | ON DELETE CASCADE funksionon';

            ELSE

                v_fail := v_fail + 1;

                RAISE NOTICE
                    'DB-TC-24 | FAIL | Regjistrimet nuk u fshine';

            END IF;

        EXCEPTION WHEN OTHERS THEN

            v_fail := v_fail + 1;

            RAISE NOTICE
                'DB-TC-24 | FAIL | %', SQLERRM;

        END;


        -- Anulimi i ndryshimeve te testimit
        -- duke perdorur nje nen-transaksion

        RAISE EXCEPTION USING
            ERRCODE = 'Z0001',
            MESSAGE = 'Anulimi i ndryshimeve te testimit';

    EXCEPTION
        WHEN SQLSTATE 'Z0001' THEN

            RAISE NOTICE
                'Ndryshimet e testimit u anuluan';

    END;


    -- RAPORTI PERFUNDIMTAR

    RAISE NOTICE '====================================';
    RAISE NOTICE 'TOTALI: %', v_pass + v_fail;
    RAISE NOTICE 'PASS: %', v_pass;
    RAISE NOTICE 'FAIL: %', v_fail;

    RAISE NOTICE 'SUKSESI: % %',
        ROUND(
            100.0 * v_pass /
            NULLIF(v_pass + v_fail, 0),
            2
        ), '%';

    RAISE NOTICE '====================================';

    IF v_fail > 0 OR v_pass <> 10 THEN

        RAISE EXCEPTION
            'Testimi deshtoi: PASS %, FAIL %',
            v_pass, v_fail;

    END IF;

END $$;
