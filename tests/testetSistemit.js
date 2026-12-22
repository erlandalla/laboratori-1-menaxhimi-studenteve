
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 09 - Testimi i sistemit
// Versioni i korrigjuar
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
// 01. KONFIGURIMI SUPABASE
// =====================================================

// KUJDES:
// Vendos URL dhe publishable/anon key
// nga skedari js/supabaseClient.js.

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
// 03. FUNKSIONET NDIHMESE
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


function normalizoMatrikullimin(vlera) {

    return String(vlera ?? "")
        .trim()
        .toUpperCase();

}


function normalizoEmailin(vlera) {

    return String(vlera ?? "")
        .trim()
        .toLowerCase();

}


function merrMatrikullimin(studenti) {

    return normalizoMatrikullimin(

        studenti?.nrMatrikullimi ??
        studenti?.nr_matrikullimi

    );

}


function merrGrupinId(studenti) {

    return Number(

        studenti?.grupiId ??
        studenti?.grupi_id

    );

}


function eshteStudentiTest(studenti) {

    return merrMatrikullimin(studenti) ===
        normalizoMatrikullimin(kodiTest);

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

        nr_matrikullimi:
            normalizoMatrikullimin(kodiTest),

        emri: "Student",

        mbiemri: "Test",

        email:
            normalizoEmailin(emailTest),

        grupi_id:
            Number(grupet[0].id)

    };

}


// =====================================================
// 06. UNIT TESTING
// =====================================================

async function unitTesting() {

    // SYS-TC-01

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


    // SYS-TC-02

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


    // SYS-TC-03 - KORRIGJUAR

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

                typeof db.nr_matrikullimi === "string" &&

                normalizoMatrikullimin(
                    db.nr_matrikullimi
                ) === kodiTest,

                "Matrikullimi nuk u konvertua. " +
                "Pritej: " + kodiTest +
                " | Aktual: " + db.nr_matrikullimi

            );

            assert(

                typeof db.email === "string" &&

                normalizoEmailin(db.email) === emailTest,

                "Emaili nuk u konvertua."

            );

            return "Matrikullimi dhe emaili u verifikuan.";

        }
    );


    // SYS-TC-04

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


    // SYS-TC-05

    await test(
        "SYS-TC-05",
        "Unit",
        "Kontrolli i grupit të studentit",
        () => {

            const studenti = new StudentiDB(
                krijoTeDhenaTesti()
            );

            assert(

                merrGrupinId(studenti) ===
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

    // SYS-TC-06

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


    // SYS-TC-07

    await test(
        "SYS-TC-07",
        "Integration",
        "Leximi i grupeve",
        async () => {

            const lista =
                await menaxhuesi.merrGrupet();

            assert(
                Array.isArray(lista) &&
                lista.length > 0,
                "Nuk u gjetën grupe."
            );

            return `${lista.length} grupe.`;

        }
    );


    // SYS-TC-08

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


    // SYS-TC-09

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


    // SYS-TC-10 - KORRIGJUAR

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
                eshteStudentiTest
            );

            assert(

                studentiTest,

                "Studenti nuk u identifikua. " +
                "Matrikullimi: " + kodiTest

            );

            assert(

                normalizoEmailin(studentiTest.email) ===
                emailTest,

                "Emaili i studentit nuk përputhet."

            );

            assert(
                studentiTest.id != null,
                "Studenti nuk ka ID."
            );

            return "Studenti u regjistrua. ID: " +
                studentiTest.id;

        }
    );


    // SYS-TC-11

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

                studenti &&
                eshteStudentiTest(studenti),

                "Studenti nuk u gjet."

            );

            return "Studenti u lexua sipas ID.";

        }
    );


    // SYS-TC-12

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

                studenti?.mbiemri === "Modifikuar",

                "Ndryshimi nuk u ruajt."

            );

            return "Modifikimi u ruajt në PostgreSQL.";

        }
    );

}


// =====================================================
// 08. SECURITY TESTING
// =====================================================

async function kerkeseAnonime(tabela, parametrat = "") {

    assert(

        SUPABASE_URL.startsWith("https://") &&

        !SUPABASE_URL.includes("VENDOS_") &&

        !SUPABASE_KEY.includes("VENDOS_") &&

        SUPABASE_KEY.length > 20,

        "Plotëso konfigurimin Supabase."

    );

    assert(

        !SUPABASE_KEY.startsWith("sb_secret_"),

        "Nuk lejohet përdorimi i secret key."

    );

    const headers = {

        apikey: SUPABASE_KEY

    };

    // Legacy anon key

    if (SUPABASE_KEY.startsWith("eyJ")) {

        const pjesa = SUPABASE_KEY.split(".")[1];

        const payload = JSON.parse(

            atob(
                pjesa.replaceAll("-", "+")
                    .replaceAll("_", "/")
            )

        );

        assert(
            payload.role === "anon",
            "Përdor vetëm legacy anon key."
        );

        headers.Authorization =
            `Bearer ${SUPABASE_KEY}`;

    } else {

        assert(

            SUPABASE_KEY.startsWith("sb_publishable_"),

            "Çelësi duhet të jetë publishable ose anon."

        );

    }

    const url =

        SUPABASE_URL.trim().replace(/\/+$/, "") +

        "/rest/v1/" +

        tabela +

        parametrat;

    return fetch(url, {

        method: "GET",

        headers,

        credentials: "omit",

        cache: "no-store"

    });

}


async function kontrolloAksesinAnonim(tabela) {

    const response = await kerkeseAnonime(

        tabela,

        "?select=id&limit=1"

    );

    const data = await response.json();

    if (response.ok) {

        assert(

            Array.isArray(data) &&
            data.length === 0,

            "Tabela " + tabela +
            " ekspozon rekorde publikisht."

        );

        return "Nuk u ekspozuan rekorde anonime.";

    }

    assert(

        [401, 403].includes(response.status) &&

        data.code === "42501",

        "Përgjigje e papritur: " +
        response.status +
        " | " +
        (data.message || data.code || "")

    );

    return "Aksesi anonim u refuzua.";

}


async function securityTesting() {

    // SYS-TC-13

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

            return "Sesioni është aktiv.";

        }
    );


    // SYS-TC-14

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

                    email: `dup-${emailTest}`

                }),

                error =>

                    error?.code === "23505" ||

                    /ekziston|duplicate|unique|dublikat/i.test(
                        gabimi(error)
                    )

            );

            return "Matrikullimi i dyfishtë u refuzua.";

        }
    );


    // SYS-TC-15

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

                    /ekziston|duplicate|unique|dublikat/i.test(
                        gabimi(error)
                    )

            );

            return "Emaili i dyfishtë u refuzua.";

        }
    );


    // SYS-TC-16

    await test(
        "SYS-TC-16",
        "Security",
        "Refuzimi i aksesit anonim te studentët",
        async () => {

            const lista =
                await menaxhuesi.merrStudentet();

            assert(
                lista.length > 0,
                "Nuk ka rekorde për verifikimin e RLS."
            );

            return kontrolloAksesinAnonim(
                "studentet"
            );

        }
    );


    // SYS-TC-17

    await test(
        "SYS-TC-17",
        "Security",
        "Refuzimi i aksesit anonim te regjistrimet",
        async () => {

            const lista =
                await merrRegjistrimet();

            assert(
                lista.length > 0,
                "Nuk ka regjistrime për verifikimin e RLS."
            );

            return kontrolloAksesinAnonim(
                "regjistrimet"
            );

        }
    );

}


// =====================================================
// 09. DELETE TESTING
// =====================================================

async function testiFshirjes() {

    // SYS-TC-18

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

                !lista.some(eshteStudentiTest),

                "Studenti nuk u fshi."

            );

            studentiTest = null;

            return "Studenti u fshi nga databaza.";

        }
    );

}


// =====================================================
// 10. REGRESSION TESTING
// =====================================================

async function regressionTesting() {

    // SYS-TC-19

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
                    s => ids.has(merrGrupinId(s))
                ),

                "U gjet student pa grup të vlefshëm."

            );

            return "Integriteti referencial është ruajtur.";

        }
    );


    // SYS-TC-20

    await test(
        "SYS-TC-20",
        "Regression",
        "Kontrolli i dublikatave ekzistuese",
        async () => {

            const studentet =
                await menaxhuesi.merrStudentet();

            const matrikullimet = new Set(

                studentet.map(
                    s => merrMatrikullimin(s)
                )

            );

            const emailet = new Set(

                studentet.map(
                    s => normalizoEmailin(s.email)
                )

            );

            assert(

                studentet.every(
                    s => merrMatrikullimin(s) &&
                         normalizoEmailin(s.email)
                ),

                "Ka matrikullime ose emaile bosh."

            );

            assert(

                matrikullimet.size === studentet.length &&

                emailet.size === studentet.length,

                "U gjetën të dhëna të dyfishta."

            );

            return "Nuk u gjetën dublikata.";

        }
    );

}


// =====================================================
// 11. PASTRIMI I REKORDEVE TE TESTIMIT
// =====================================================

function eshteRekordIPerkohshem(studenti) {

    const matrikullimi =
        merrMatrikullimin(studenti);

    const emaili =
        normalizoEmailin(studenti.email);

    const matrikullimTesti =

        matrikullimi === kodiTest ||

        matrikullimi === kodiTest + "-D";

    const emailTesti =

        emaili === emailTest ||

        emaili === "dup-" + emailTest;

    return matrikullimTesti && emailTesti;

}


async function pastroTestimin() {

    if (!kodiTest || !emailTest) return;

    const lista =
        await menaxhuesi.merrStudentet();

    const testet = lista.filter(
        eshteRekordIPerkohshem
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
            eshteRekordIPerkohshem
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
    kodiTest = "";
    emailTest = "";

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

        // KORRIGJIMI KRYESOR:
        // Matrikullimi gjenerohet me shkronja te medha.

        const identifikuesi =

            crypto.randomUUID()
                .replaceAll("-", "")
                .slice(0, 20)
                .toUpperCase();

        kodiTest = "SYS-" + identifikuesi;

        emailTest =

            identifikuesi.toLowerCase() +
            "@example.com";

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

        await kontrolloSesionin();

    }

}


// =====================================================
// 13. EKSPORTIMI I RAPORTIT CSV
// =====================================================

function eksportoRaportin() {

    function csv(vlera) {

        let teksti = String(vlera ?? "");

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

shfaqRezultatet();

kontrolloSesionin();


// =====================================================
// FUND - COMMIT 09
// =====================================================
