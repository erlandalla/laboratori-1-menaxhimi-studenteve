
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 09 - Testimi i sistemit
// =====================================================

import { StudentiDB }
    from "../js/studentiDB.js";

import { Autentikimi }
    from "../js/autentikimi.js";

import { MenaxhuesiStudenteveDB }
    from "../js/menaxhuesiStudenteveDB.js";

import {
    merrLendet,
    merrRegjistrimet
} from "../js/supabaseClient.js";


// =====================================================
// 01. KONFIGURIMI I TESTIMIT ANONIM
// =====================================================

// Vendos te njejten URL dhe publishable/anon key
// qe ke perdorur ne Commit 06.

const SUPABASE_URL =
    "https://oupyiybtgetladpenlvu.supabase.co";

const SUPABASE_KEY =
    "Vsb_publishable_4ZaDuyi6CvHln_TVDuwjGw_2D9eROcU";


// =====================================================
// 02. INICIALIZIMI
// =====================================================

const auth = new Autentikimi();

const menaxhuesi =
    new MenaxhuesiStudenteveDB();

const $ = id => document.getElementById(id);

const TOTAL_TESTE = 20;

let rezultatet = [];

let neProces = false;

let grupet = [];

let studentiTest = null;

let kodiTest = "";

let emailTest = "";


// =====================================================
// 03. FUNKSIONET E TESTIMIT
// =====================================================

function assert(kushti, mesazhi) {

    if (!kushti) {

        throw new Error(mesazhi);

    }

}


function gabimi(error) {

    return error?.message ||
        error?.details ||
        String(error);

}


async function pritGabim(veprimi, kontrolli) {

    let error = null;

    try {

        await veprimi();

    } catch (e) {

        error = e;

    }

    assert(
        error !== null,
        "Operacioni duhej të refuzohej."
    );

    if (kontrolli) {

        assert(
            kontrolli(error),
            "Gabim i papritur: " + gabimi(error)
        );

    }

}


async function test(id, kategoria, emri, veprimi) {

    const fillimi = performance.now();

    let statusi = "PASS";

    let detaje = "Testi kaloi.";

    try {

        const rezultati = await veprimi();

        if (typeof rezultati === "string") {

            detaje = rezultati;

        }

    } catch (error) {

        statusi = "FAIL";

        detaje = gabimi(error);

    }

    const koha = Math.round(
        performance.now() - fillimi
    );

    rezultatet.push({

        id,

        kategoria,

        emri,

        statusi,

        detaje,

        koha

    });

    shfaqRezultatet();

}


// =====================================================
// 04. RAPORTI VIZUAL
// =====================================================

function shfaqRezultatet() {

    const total = rezultatet.length;

    const pass = rezultatet.filter(
        r => r.statusi === "PASS"
    ).length;

    const fail = total - pass;

    $("total").textContent = total;

    $("passed").textContent = pass;

    $("failed").textContent = fail;

    $("percentage").textContent = total

        ? ((pass / total) * 100).toFixed(1) + "%"

        : "0%";

    $("progressBar").style.width =

        (total / TOTAL_TESTE * 100) + "%";

    $("progressText").textContent =

        `${total} / ${TOTAL_TESTE} teste`;

    const tbody = $("results");

    tbody.replaceChildren();

    for (const r of rezultatet) {

        const tr = document.createElement("tr");

        const vlerat = [

            r.id,

            r.kategoria,

            r.emri,

            r.statusi,

            r.detaje,

            r.koha + " ms"

        ];

        vlerat.forEach((vlera, index) => {

            const td = document.createElement("td");

            td.textContent = vlera;

            if (index === 3) {

                td.className =
                    r.statusi.toLowerCase();

            }

            tr.appendChild(td);

        });

        tbody.appendChild(tr);

    }

    shfaqKategorite();

}


function shfaqKategorite() {

    const kategorite = [

        "Unit",

        "Integration",

        "Security",

        "Regression"

    ];

    const container = $("categories");

    container.replaceChildren();

    for (const kategoria of kategorite) {

        const testet = rezultatet.filter(

            r => r.kategoria === kategoria

        );

        const pass = testet.filter(

            r => r.statusi === "PASS"

        ).length;

        const total = testet.length;

        const perqindja = total

            ? pass / total * 100

            : 0;

        const div = document.createElement("div");

        div.className = "category";

        const heading =
            document.createElement("div");

        heading.className = "category-heading";

        const emri =
            document.createElement("strong");

        emri.textContent =
            kategoria + " Testing";

        const numri =
            document.createElement("span");

        numri.textContent =
            `${pass}/${total} PASS`;

        heading.append(emri, numri);

        const track =
            document.createElement("div");

        track.className = "category-track";

        const fill =
            document.createElement("div");

        fill.className = "category-fill";

        fill.style.width = perqindja + "%";

        track.appendChild(fill);

        div.append(heading, track);

        container.appendChild(div);

    }

}


// =====================================================
// 05. TE DHENAT E TESTIMIT
// =====================================================

function krijoTeDhenaTesti() {

    assert(
        grupet.length > 0,
        "Nuk ka grupe të disponueshme."
    );

    return {

        nr_matrikullimi: kodiTest,

        emri: "Student",

        mbiemri: "Test",

        email: emailTest,

        grupi_id: Number(grupet[0].id)

    };

}


// =====================================================
// 06. UNIT TESTING
// =====================================================

async function unitTesting() {

    await test(
        "SYS-TC-01",
        "Unit",
        "Krijimi i objektit StudentiDB",
        () => {

            const studenti = new StudentiDB(
                krijoTeDhenaTesti()
            );

            assert(
                studenti instanceof StudentiDB,
                "Objekti nuk u krijua."
            );

        }
    );


    await test(
        "SYS-TC-02",
        "Unit",
        "Kontrolli i emrit të plotë",
        () => {

            const studenti = new StudentiDB(
                krijoTeDhenaTesti()
            );

            assert(
                studenti.emriPlote === "Student Test",
                "Emri i plotë nuk është i saktë."
            );

        }
    );


    await test(
        "SYS-TC-03",
        "Unit",
        "Konvertimi në formatin e databazës",
        () => {

            const studenti = new StudentiDB(
                krijoTeDhenaTesti()
            );

            const db = studenti.toDatabase();

            assert(
                db.nr_matrikullimi === kodiTest,
                "Matrikullimi nuk u konvertua."
            );

            assert(
                db.email === emailTest,
                "Emaili nuk u konvertua."
            );

        }
    );


    await test(
        "SYS-TC-04",
        "Unit",
        "Konvertimi nga databaza në objekt",
        () => {

            const studenti = StudentiDB.fromDatabase({

                ...krijoTeDhenaTesti(),

                id: 999999

            });

            assert(
                studenti instanceof StudentiDB,
                "Konvertimi dështoi."
            );

            assert(
                Number(studenti.id) === 999999,
                "ID nuk u ruajt."
            );

        }
    );


    await test(
        "SYS-TC-05",
        "Unit",
        "Kontrolli i grupit të studentit",
        () => {

            const studenti = new StudentiDB(
                krijoTeDhenaTesti()
            );

            assert(
                Number(studenti.grupiId) ===
                Number(grupet[0].id),
                "Grupi nuk është i saktë."
            );

        }
    );

}


// =====================================================
// 07. INTEGRATION TESTING
// =====================================================

async function integrationTesting() {

    await test(
        "SYS-TC-06",
        "Integration",
        "Leximi i studentëve",
        async () => {

            const lista =
                await menaxhuesi.merrStudentet();

            assert(
                Array.isArray(lista),
                "Rezultati nuk është listë."
            );

            return `${lista.length} studentë.`;

        }
    );


    await test(
        "SYS-TC-07",
        "Integration",
        "Leximi i grupeve",
        async () => {

            const lista =
                await menaxhuesi.merrGrupet();

            assert(
                lista.length > 0,
                "Nuk u gjetën grupe."
            );

            return `${lista.length} grupe.`;

        }
    );


    await test(
        "SYS-TC-08",
        "Integration",
        "Leximi i lëndëve",
        async () => {

            const lista = await merrLendet();

            assert(
                Array.isArray(lista),
                "Lëndët nuk u lexuan."
            );

            return `${lista.length} lëndë.`;

        }
    );


    await test(
        "SYS-TC-09",
        "Integration",
        "Leximi i regjistrimeve",
        async () => {

            const lista = await merrRegjistrimet();

            assert(
                Array.isArray(lista),
                "Regjistrimet nuk u lexuan."
            );

            return `${lista.length} regjistrime.`;

        }
    );


    await test(
        "SYS-TC-10",
        "Integration",
        "CREATE - Regjistrimi",
        async () => {

            await menaxhuesi.regjistroStudentin(
                krijoTeDhenaTesti()
            );

            const lista =
                await menaxhuesi.merrStudentet();

            studentiTest = lista.find(

                s => s.nrMatrikullimi === kodiTest

            );

            assert(
                studentiTest,
                "Studenti nuk u regjistrua."
            );

            return "ID: " + studentiTest.id;

        }
    );


    await test(
        "SYS-TC-11",
        "Integration",
        "READ - Leximi sipas ID",
        async () => {

            assert(
                studentiTest,
                "Testi CREATE nuk kaloi."
            );

            const studenti =
                await menaxhuesi.merrStudentin(
                    studentiTest.id
                );

            assert(
                studenti?.nrMatrikullimi === kodiTest,
                "Studenti nuk u gjet."
            );

        }
    );


    await test(
        "SYS-TC-12",
        "Integration",
        "UPDATE - Modifikimi",
        async () => {

            assert(
                studentiTest,
                "Studenti i testimit mungon."
            );

            await menaxhuesi.modifikoStudentin(

                studentiTest.id,

                {

                    ...krijoTeDhenaTesti(),

                    mbiemri: "Modifikuar"

                }

            );

            const studenti =
                await menaxhuesi.merrStudentin(
                    studentiTest.id
                );

            assert(
                studenti.mbiemri === "Modifikuar",
                "Ndryshimi nuk u ruajt."
            );

        }
    );

}


// =====================================================
// 08. SECURITY TESTING
// =====================================================

// Kerkese REST pa sesionin e perdoruesit.
// Publishable/anon key nuk eshte service_role.

async function kerkeseAnonime(tabela, parametrat = "") {

    assert(

        SUPABASE_URL.startsWith("https://") &&

        !SUPABASE_KEY.startsWith("VENDOS_"),

        "Plotëso konfigurimin Supabase."

    );

    const headers = {

        apikey: SUPABASE_KEY

    };

    // Legacy anon key eshte JWT.
    // Publishable key nuk vendoset si Bearer JWT.

    if (SUPABASE_KEY.startsWith("eyJ")) {

        headers.Authorization =
            `Bearer ${SUPABASE_KEY}`;

    }

    const url =

        SUPABASE_URL.replace(/\/$/, "") +

        "/rest/v1/" +

        tabela +

        parametrat;

    return fetch(url, {

        method: "GET",

        headers

    });

}


async function securityTesting() {

    await test(
        "SYS-TC-13",
        "Security",
        "Verifikimi i sesionit",
        async () => {

            const sesioni =
                await auth.merrSesionin();

            const perdoruesi =
                await auth.merrPerdoruesin();

            assert(
                sesioni && perdoruesi,
                "Sesioni nuk është i vlefshëm."
            );

        }
    );


    await test(
        "SYS-TC-14",
        "Security",
        "Bllokimi i matrikullimit të dyfishtë",
        async () => {

            assert(
                studentiTest,
                "Studenti i testimit mungon."
            );

            await pritGabim(

                () => menaxhuesi.regjistroStudentin({

                    ...krijoTeDhenaTesti(),

                    email:
                        `dup-${emailTest}`

                }),

                error =>

                    error?.code === "23505" ||

                    /ekziston|duplicate|unique/i.test(
                        gabimi(error)
                    )

            );

        }
    );


    await test(
        "SYS-TC-15",
        "Security",
        "Bllokimi i emailit të dyfishtë",
        async () => {

            assert(
                studentiTest,
                "Studenti i testimit mungon."
            );

            await pritGabim(

                () => menaxhuesi.regjistroStudentin({

                    ...krijoTeDhenaTesti(),

                    nr_matrikullimi:
                        kodiTest + "-D"

                }),

                error =>

                    error?.code === "23505" ||

                    /ekziston|duplicate|unique/i.test(
                        gabimi(error)
                    )

            );

        }
    );


    await test(
        "SYS-TC-16",
        "Security",
        "Refuzimi i aksesit anonim te studentët",
        async () => {

            const response = await kerkeseAnonime(

                "studentet",

                "?select=id&limit=1"

            );

            if (response.ok) {

                const data = await response.json();

                assert(
                    Array.isArray(data) &&
                    data.length === 0,
                    "Studentët janë të aksesueshëm publikisht."
                );

                return "RLS nuk ekspozoi rekorde.";

            }

            const data = await response.json();

            assert(

                [401, 403].includes(response.status) &&

                data.code === "42501",

                "Përgjigje e papritur: " +
                response.status

            );

            return "Aksesi anonim u refuzua.";

        }
    );


    await test(
        "SYS-TC-17",
        "Security",
        "Refuzimi i aksesit anonim te regjistrimet",
        async () => {

            const response = await kerkeseAnonime(

                "regjistrimet",

                "?select=id&limit=1"

            );

            if (response.ok) {

                const data = await response.json();

                assert(
                    Array.isArray(data) &&
                    data.length === 0,
                    "Regjistrimet janë publike."
                );

                return "RLS nuk ekspozoi rekorde.";

            }

            const data = await response.json();

            assert(

                [401, 403].includes(response.status) &&

                data.code === "42501",

                "Përgjigje e papritur: " +
                response.status

            );

            return "Aksesi anonim u refuzua.";

        }
    );

}


// =====================================================
// 09. PERFUNDIMI I CRUD
// =====================================================

async function testiFshirjes() {

    await test(
        "SYS-TC-18",
        "Integration",
        "DELETE - Fshirja",
        async () => {

            assert(
                studentiTest,
                "Studenti i testimit mungon."
            );

            await menaxhuesi.fshiStudentin(
                studentiTest.id
            );

            const lista =
                await menaxhuesi.merrStudentet();

            assert(

                !lista.some(
                    s => s.nrMatrikullimi === kodiTest
                ),

                "Studenti nuk u fshi."

            );

            studentiTest = null;

        }
    );

}


// =====================================================
// 10. REGRESSION TESTING
// =====================================================

async function regressionTesting() {

    await test(
        "SYS-TC-19",
        "Regression",
        "Integriteti student-grup",
        async () => {

            const studentet =
                await menaxhuesi.merrStudentet();

            const grupetAktuale =
                await menaxhuesi.merrGrupet();

            const ids = new Set(

                grupetAktuale.map(
                    g => Number(g.id)
                )

            );

            assert(

                studentet.every(
                    s => ids.has(Number(s.grupiId))
                ),

                "U gjet student pa grup të vlefshëm."

            );

        }
    );


    await test(
        "SYS-TC-20",
        "Regression",
        "Kontrolli i dublikatave ekzistuese",
        async () => {

            const studentet =
                await menaxhuesi.merrStudentet();

            const matrikullimet = new Set(

                studentet.map(
                    s => s.nrMatrikullimi
                )

            );

            const emailet = new Set(

                studentet.map(
                    s => s.email
                )

            );

            assert(

                matrikullimet.size === studentet.length &&

                emailet.size === studentet.length,

                "U gjetën të dhëna të dyfishta."

            );

        }
    );

}


// =====================================================
// 11. PASTRIMI I TE DHENAVE TE TESTIMIT
// =====================================================

async function pastroTestimin() {

    if (!kodiTest) return;

    const lista =
        await menaxhuesi.merrStudentet();

    const testet = lista.filter(

        s =>

            s.nrMatrikullimi === kodiTest ||

            s.nrMatrikullimi === kodiTest + "-D"

    );

    for (const studenti of testet) {

        await menaxhuesi.fshiStudentin(
            studenti.id
        );

    }

    const kontrolli =
        await menaxhuesi.merrStudentet();

    assert(

        !kontrolli.some(

            s =>

                s.nrMatrikullimi === kodiTest ||

                s.nrMatrikullimi === kodiTest + "-D"

        ),

        "Pastrimi i rekordeve të testimit dështoi."

    );

    studentiTest = null;

}


// =====================================================
// 12. EKZEKUTIMI I TESTEVE
// =====================================================

async function ekzekutoTestet() {

    if (neProces) return;

    neProces = true;

    rezultatet = [];

    studentiTest = null;

    grupet = [];

    const identifikuesi =
        crypto.randomUUID().replaceAll("-", "")
            .slice(0, 20);

    kodiTest = "SYS-" + identifikuesi;

    emailTest =
        identifikuesi + "@example.com";

    $("runTests").disabled = true;

    $("exportReport").disabled = true;

    $("loginButton").disabled = true;

    $("logoutButton").disabled = true;

    $("statusi").textContent =
        "Duke ekzekutuar testet...";

    shfaqRezultatet();

    let gabimEkzekutimi = "";

    let gabimPastrimi = "";

    try {

        grupet = await menaxhuesi.merrGrupet();

        assert(
            grupet.length > 0,
            "Databaza nuk ka grupe."
        );

        await unitTesting();

        await integrationTesting();

        await securityTesting();

        await testiFshirjes();

        await regressionTesting();

    } catch (error) {

        gabimEkzekutimi = gabimi(error);

    } finally {

        try {

            await pastroTestimin();

        } catch (error) {

            gabimPastrimi = gabimi(error);

        }

        neProces = false;

        $("runTests").disabled = false;

        $("loginButton").disabled = false;

        $("logoutButton").disabled = false;

        $("exportReport").disabled =
            rezultatet.length === 0;

        const deshtuan = rezultatet.filter(

            r => r.statusi === "FAIL"

        ).length;

        if (gabimPastrimi) {

            $("statusi").textContent =

                "KUJDES: Pastrimi dështoi. " +

                "Kontrollo rekordin " + kodiTest +

                ". " + gabimPastrimi;

        } else if (gabimEkzekutimi) {

            $("statusi").textContent =

                "Testimi u ndërpre: " +

                gabimEkzekutimi;

        } else if (

            rezultatet.length === TOTAL_TESTE &&

            deshtuan === 0

        ) {

            $("statusi").textContent =

                "Të gjitha testet kaluan. " +

                "Rekordet e testimit u pastruan.";

        } else {

            $("statusi").textContent =

                `Testimi përfundoi me ` +

                `${deshtuan} teste të dështuara.`;

        }

    }

}


// =====================================================
// 13. EKSPORTIMI I RAPORTIT CSV
// =====================================================

function eksportoRaportin() {

    function csv(vlera) {

        let teksti = String(vlera ?? "");

        // Mbrojtje ndaj formulave ne spreadsheet.

        if (/^[=+\-@\t\r]/.test(teksti)) {

            teksti = "'" + teksti;

        }

        return '"' +

            teksti.replaceAll('"', '""') +

            '"';

    }

    const rreshtat = [

        [

            "ID",

            "Kategoria",

            "Testi",

            "Rezultati",

            "Detaje",

            "Koha_ms"

        ],

        ...rezultatet.map(r => [

            r.id,

            r.kategoria,

            r.emri,

            r.statusi,

            r.detaje,

            r.koha

        ])

    ];

    const permbajtja =

        "\uFEFF" +

        rreshtat.map(

            r => r.map(csv).join(",")

        ).join("\r\n");

    const blob = new Blob(

        [permbajtja],

        { type: "text/csv;charset=utf-8;" }

    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "raporti-testimit-lab05.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(
        () => URL.revokeObjectURL(url),
        1000
    );

}


// =====================================================
// 14. AUTENTIKIMI
// =====================================================

async function kontrolloSesionin() {

    try {

        const perdoruesi =
            await auth.merrPerdoruesin();

        $("runTests").disabled =
            !perdoruesi || neProces;

        $("authStatus").textContent = perdoruesi

            ? "Autentikuar: " + perdoruesi.email

            : "Nuk ka sesion aktiv.";

    } catch (error) {

        $("runTests").disabled = true;

        $("authStatus").textContent =
            "Identifikohu për të vazhduar.";

    }

}


$("loginForm").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        if (neProces) return;

        $("loginButton").disabled = true;

        try {

            await auth.hyr(

                $("email").value,

                $("password").value

            );

            $("password").value = "";

            await kontrolloSesionin();

        } catch (error) {

            $("authStatus").textContent =
                gabimi(error);

        } finally {

            $("loginButton").disabled = false;

        }

    }
);


$("logoutButton").addEventListener(
    "click",
    async () => {

        if (neProces) return;

        try {

            await auth.dil();

            await kontrolloSesionin();

        } catch (error) {

            $("authStatus").textContent =
                gabimi(error);

        }

    }
);


// =====================================================
// 15. EVENT LISTENERS
// =====================================================

$("runTests").addEventListener(

    "click",

    ekzekutoTestet

);

$("exportReport").addEventListener(

    "click",

    eksportoRaportin

);

kontrolloSesionin();
