
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 07 - Testimi i arkitektures OOP
// =====================================================

import { StudentiDB } from "../js/studentiDB.js";

import { Autentikimi } from "../js/autentikimi.js";

import {
    MenaxhuesiStudenteveDB
} from "../js/menaxhuesiStudenteveDB.js";

import { supabase } from "../js/supabaseClient.js";

const auth = new Autentikimi();

const menaxhuesi = new MenaxhuesiStudenteveDB();

const $ = id => document.getElementById(id);

let rezultatet = [];
let perdoruesi = null;
let neProces = false;


// =====================================================
// 01. FUNKSIONET NDIHMESE
// =====================================================

function kontrollo(kushti, mesazhi) {

    if (!kushti) {
        throw new Error(mesazhi);
    }

}

function mesazhiGabimit(error) {

    return error?.message ||
        JSON.stringify(error) ||
        String(error);

}

function shfaqStatusin(teksti, klasa = "") {

    $("statusi").textContent = teksti;

    $("statusi").className = klasa;

}

function perditesoButonat() {

    $("hyr").disabled =
        neProces || Boolean(perdoruesi);

    $("dil").disabled =
        neProces || !perdoruesi;

    $("ekzekuto").disabled =
        neProces || !perdoruesi;

    $("email").disabled =
        neProces || Boolean(perdoruesi);

    $("password").disabled =
        neProces || Boolean(perdoruesi);

}

function shfaqRezultatet() {

    $("rezultatet").innerHTML = "";

    for (const r of rezultatet) {

        const tr = document.createElement("tr");

        for (const fusha of [
            "id", "testi", "statusi", "detaje"
        ]) {

            const td = document.createElement("td");

            td.textContent = r[fusha];

            if (fusha === "statusi") {

                td.className =
                    r.statusi.toLowerCase();

            }

            tr.appendChild(td);

        }

        $("rezultatet").appendChild(tr);

    }

    $("totali").textContent = rezultatet.length;

    $("pass").textContent = rezultatet.filter(
        r => r.statusi === "PASS"
    ).length;

    $("fail").textContent = rezultatet.filter(
        r => r.statusi === "FAIL"
    ).length;

}

async function testo(id, emri, veprimi) {

    try {

        const detaje = await veprimi();

        rezultatet.push({
            id,
            testi: emri,
            statusi: "PASS",
            detaje: detaje || "Testi kaloi."
        });

    } catch (error) {

        rezultatet.push({
            id,
            testi: emri,
            statusi: "FAIL",
            detaje: mesazhiGabimit(error)
        });

    }

    shfaqRezultatet();

}


// =====================================================
// 02. AUTENTIKIMI
// =====================================================

$("loginForm").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        neProces = true;
        perditesoButonat();

        try {

            perdoruesi = await auth.hyr(
                $("email").value,
                $("password").value
            );

            $("password").value = "";

            shfaqStatusin(
                `Identifikuar: ${perdoruesi.email}`,
                "pass"
            );

        } catch (error) {

            shfaqStatusin(
                mesazhiGabimit(error),
                "fail"
            );

        } finally {

            neProces = false;
            perditesoButonat();

        }

    }
);

$("dil").addEventListener("click", async () => {

    neProces = true;
    perditesoButonat();

    try {

        await auth.dil();

        perdoruesi = null;

        rezultatet = [];

        shfaqRezultatet();

        shfaqStatusin("Nuk jeni identifikuar.");

        $("permbledhja").textContent =
            "Identifikohu per te filluar testimin.";

    } catch (error) {

        shfaqStatusin(
            mesazhiGabimit(error),
            "fail"
        );

    } finally {

        neProces = false;
        perditesoButonat();

    }

});


// =====================================================
// 03. TESTET OOP DHE CRUD
// =====================================================

async function ekzekutoTestet() {

    if (!perdoruesi || neProces) return;

    neProces = true;

    perditesoButonat();

    rezultatet = [];

    shfaqRezultatet();

    $("permbledhja").textContent =
        "Testimi eshte duke u ekzekutuar...";

    let grupiId = null;
    let numriFillestar = null;
    let studentiTest = null;

    const kodiUnik = crypto.randomUUID()
        .replaceAll("-", "")
        .slice(0, 20);

    const teDhenat = {
        nr_matrikullimi: `TEST-${kodiUnik}`,
        emri: "Student",
        mbiemri: "Test",
        email: `test.${kodiUnik}@example.com`,
        grupi_id: null
    };

    try {

        // DB-TC-32 - Autentikimi

        await testo(
            "DB-TC-32",
            "Autentikimi",
            async () => {

                const user = await auth.merrPerdoruesin();

                kontrollo(
                    user?.id === perdoruesi.id,
                    "Perdoruesi nuk u verifikua."
                );

                return "Identiteti u verifikua.";

            }
        );


        // DB-TC-33 - Krijimi i objektit

        await testo(
            "DB-TC-33",
            "Krijimi i objektit StudentiDB",
            async () => {

                const s = new StudentiDB({
                    nr_matrikullimi: "MODEL001",
                    emri: "Ardit",
                    mbiemri: "Hoxha",
                    email: "model@example.com",
                    grupi_id: 1
                });

                kontrollo(
                    s.emriPlote === "Ardit Hoxha",
                    "Objekti nuk u krijua sakte."
                );

                kontrollo(
                    s.toDatabase().grupi_id === 1,
                    "Konvertimi nuk funksionon."
                );

                return "Objekti dhe konvertimi funksionojne.";

            }
        );


        // DB-TC-34 - Validimi

        await testo(
            "DB-TC-34",
            "Validimi i emailit",
            async () => {

                let uRefuzua = false;

                try {

                    new StudentiDB({
                        nr_matrikullimi: "MODEL002",
                        emri: "Ardit",
                        mbiemri: "Hoxha",
                        email: "email-i-gabuar",
                        grupi_id: 1
                    });

                } catch (error) {

                    uRefuzua =
                        error.message === "Email i pavlefshem.";

                }

                kontrollo(
                    uRefuzua,
                    "Email-i i pavlefshem nuk u refuzua."
                );

                return "Validimi funksionon.";

            }
        );


        // DB-TC-35 - Grupet

        await testo(
            "DB-TC-35",
            "Leximi i grupeve",
            async () => {

                const grupet =
                    await menaxhuesi.merrGrupet();

                kontrollo(
                    grupet.length === 3,
                    "Priteshin 3 grupe."
                );

                grupiId = grupet[0].id;

                teDhenat.grupi_id = grupiId;

                return `${grupet.length} grupe.`;

            }
        );


        // DB-TC-36 - Leximi

        await testo(
            "DB-TC-36",
            "Leximi i studenteve",
            async () => {

                const studentet =
                    await menaxhuesi.merrStudentet();

                numriFillestar =
                    await menaxhuesi.numeroStudentet();

                kontrollo(
                    numriFillestar === 8 &&
                    studentet.length === 8,
                    "Priteshin 8 studente fillestare."
                );

                kontrollo(
                    studentet.every(
                        s => s instanceof StudentiDB
                    ),
                    "Konvertimi ne objekte deshtoi."
                );

                return `${numriFillestar} studente.`;

            }
        );


        // DB-TC-37 - CREATE

        await testo(
            "DB-TC-37",
            "Regjistrimi i studentit",
            async () => {

                kontrollo(
                    grupiId !== null,
                    "Nuk u gjet grupi i testimit."
                );

                studentiTest =
                    await menaxhuesi.regjistroStudentin(
                        teDhenat
                    );

                kontrollo(
                    studentiTest.id != null,
                    "Studenti nuk u regjistrua."
                );

                return `ID e krijuar: ${studentiTest.id}`;

            }
        );


        // DB-TC-38 - READ

        await testo(
            "DB-TC-38",
            "Leximi sipas ID",
            async () => {

                kontrollo(
                    studentiTest,
                    "Studenti i testimit mungon."
                );

                const s =
                    await menaxhuesi.merrStudentin(
                        studentiTest.id
                    );

                kontrollo(
                    s.nrMatrikullimi ===
                        teDhenat.nr_matrikullimi.toUpperCase(),
                    "Rekordi nuk perputhet."
                );

                return s.emriPlote;

            }
        );


        // DB-TC-39 - Dublikata

        await testo(
            "DB-TC-39",
            "Refuzimi i dublikates",
            async () => {

                kontrollo(
                    studentiTest,
                    "Studenti i testimit mungon."
                );

                const { data, error } = await supabase
                    .from("studentet")
                    .insert(studentiTest.toDatabase())
                    .select("id")
                    .single();

                if (!error && data) {

                    // Pastrimi nese kufizimi UNIQUE mungon

                    await menaxhuesi.fshiStudentin(data.id);

                }

                kontrollo(
                    error?.code === "23505",
                    "Pritej gabimi UNIQUE 23505."
                );

                return "Dublikata u refuzua.";

            }
        );


        // DB-TC-40 - UPDATE

        await testo(
            "DB-TC-40",
            "Modifikimi i studentit",
            async () => {

                kontrollo(
                    studentiTest,
                    "Studenti i testimit mungon."
                );

                studentiTest =
                    await menaxhuesi.modifikoStudentin(
                        studentiTest.id,
                        {
                            emri: "Studenti",
                            mbiemri: "Modifikuar"
                        }
                    );

                kontrollo(
                    studentiTest.emriPlote ===
                        "Studenti Modifikuar",
                    "Modifikimi deshtoi."
                );

                return studentiTest.emriPlote;

            }
        );


        // DB-TC-41 - SEARCH

        await testo(
            "DB-TC-41",
            "Kerkimi i studentit",
            async () => {

                kontrollo(
                    studentiTest,
                    "Studenti i testimit mungon."
                );

                const lista =
                    await menaxhuesi.kerkoStudentet(
                        teDhenat.nr_matrikullimi,
                        grupiId
                    );

                kontrollo(
                    lista.length === 1 &&
                    lista[0].id === studentiTest.id,
                    "Kerkimi nuk dha rezultatin e pritur."
                );

                return "Studenti u gjet.";

            }
        );


        // DB-TC-42 - DELETE

        await testo(
            "DB-TC-42",
            "Fshirja e studentit",
            async () => {

                kontrollo(
                    studentiTest,
                    "Studenti i testimit mungon."
                );

                const id = studentiTest.id;

                await menaxhuesi.fshiStudentin(id);

                studentiTest = null;

                const lista =
                    await menaxhuesi.merrStudentet();

                kontrollo(
                    !lista.some(s => s.id === id),
                    "Studenti nuk u fshi."
                );

                return "Studenti u fshi me sukses.";

            }
        );


        // DB-TC-43 - Kontrolli perfundimtar

        await testo(
            "DB-TC-43",
            "Numri perfundimtar",
            async () => {

                const numri =
                    await menaxhuesi.numeroStudentet();

                kontrollo(
                    numriFillestar === 8 &&
                    numri === numriFillestar,
                    `Priteshin 8 studente, u gjeten ${numri}.`
                );

                return `${numri} studente.`;

            }
        );


    } finally {

        // Pastrimi i rekordit te perkohshem
        // nese nje nga testet nuk perfundoi.

        let gabimPastrimi = "";

        if (studentiTest?.id != null) {

            try {

                await menaxhuesi.fshiStudentin(
                    studentiTest.id
                );

            } catch (error) {

                gabimPastrimi =
                    mesazhiGabimit(error);

            }

        }

        const pass = rezultatet.filter(
            r => r.statusi === "PASS"
        ).length;

        const fail = rezultatet.filter(
            r => r.statusi === "FAIL"
        ).length;

        $("permbledhja").textContent =
            `Totali: ${rezultatet.length} | ` +
            `PASS: ${pass} | FAIL: ${fail}` +
            (gabimPastrimi
                ? ` | Gabim pastrimi: ${gabimPastrimi}`
                : "");

        console.table(rezultatet);

        neProces = false;

        perditesoButonat();

    }

}

$("ekzekuto").addEventListener(
    "click",
    ekzekutoTestet
);


// =====================================================
// 04. KONTROLLI I SESIONIT EKZISTUES
// =====================================================

async function inicializo() {

    neProces = true;

    perditesoButonat();

    try {

        const sesioni = await auth.merrSesionin();

        if (sesioni) {

            perdoruesi =
                await auth.merrPerdoruesin();

            shfaqStatusin(
                `Identifikuar: ${perdoruesi.email}`,
                "pass"
            );

        } else {

            shfaqStatusin("Nuk jeni identifikuar.");

        }

    } catch (error) {

        perdoruesi = null;

        shfaqStatusin(
            mesazhiGabimit(error),
            "fail"
        );

    } finally {

        neProces = false;

        perditesoButonat();

    }

}

inicializo();
