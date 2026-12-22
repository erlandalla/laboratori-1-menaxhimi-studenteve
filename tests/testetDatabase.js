
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 06 - Testimi i lidhjes me Supabase
// =====================================================

const butoni = document.getElementById("ekzekuto");

const statusi = document.getElementById("statusi");

const tabela = document.getElementById("rezultatet");

const permbledhja =
    document.getElementById("permbledhja");

const listaStudenteve =
    document.getElementById("listaStudenteve");

let rezultatet = [];


// =====================================================
// 01. FUNKSIONET NDIHMESE
// =====================================================

function kontrollo(kushti, mesazhi) {

    if (!kushti) {
        throw new Error(mesazhi);
    }
}


function krijoQelize(teksti) {

    const td = document.createElement("td");

    td.textContent = teksti ?? "-";

    return td;
}


function shfaqRezultatet() {

    tabela.innerHTML = "";

    rezultatet.forEach(rezultati => {

        const tr = document.createElement("tr");

        tr.appendChild(krijoQelize(rezultati.id));

        tr.appendChild(krijoQelize(rezultati.testi));

        const qelizaStatusit =
            krijoQelize(rezultati.statusi);

        qelizaStatusit.className =
            rezultati.statusi.toLowerCase();

        tr.appendChild(qelizaStatusit);

        tr.appendChild(krijoQelize(rezultati.detaje));

        tabela.appendChild(tr);

    });

    const pass = rezultatet.filter(
        r => r.statusi === "PASS"
    ).length;

    const fail = rezultatet.filter(
        r => r.statusi === "FAIL"
    ).length;

    permbledhja.textContent =
        `Totali: ${rezultatet.length} | ` +
        `PASS: ${pass} | FAIL: ${fail}`;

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
            detaje: error.message || String(error)
        });

    }

    shfaqRezultatet();

}


// =====================================================
// 02. SHFAQJA E STUDENTEVE
// =====================================================

function shfaqStudentet(studentet) {

    listaStudenteve.innerHTML = "";

    studentet.forEach(studenti => {

        const tr = document.createElement("tr");

        tr.appendChild(
            krijoQelize(studenti.nr_matrikullimi)
        );

        tr.appendChild(
            krijoQelize(studenti.emri)
        );

        tr.appendChild(
            krijoQelize(studenti.mbiemri)
        );

        tr.appendChild(
            krijoQelize(studenti.grupet?.emertimi)
        );

        listaStudenteve.appendChild(tr);

    });

}


// =====================================================
// 03. EKZEKUTIMI I TESTEVE
// =====================================================

async function ekzekutoTestet() {

    rezultatet = [];

    tabela.innerHTML = "";

    listaStudenteve.innerHTML = "";

    ["studentet", "grupet", "lendet", "regjistrimet"]
        .forEach(id => {
            document.getElementById(id).textContent = "-";
        });

    butoni.disabled = true;

    statusi.textContent = "Duke u lidhur...";

    statusi.className = "status";

    try {

        const {
            supabase,
            kontrolloLidhjen,
            merrStudentet,
            merrGrupet,
            merrLendet,
            merrRegjistrimet,
            merrStudentetMeGrupet
        } = await import("../js/supabaseClient.js");


        // TESTI 01 - Lidhja me databazen

        await testo(
            "DB-TC-25",
            "Lidhja me Supabase",
            async () => {

                const rezultati =
                    await kontrolloLidhjen();

                kontrollo(
                    rezultati.statusi === "CONNECTED",
                    "Lidhja nuk u realizua."
                );

                statusi.textContent = "Connected";
                statusi.className = "pass";

                return "Lidhja u realizua.";

            }
        );


        // TESTI 02 - Leximi i studenteve

        await testo(
            "DB-TC-26",
            "Leximi i studenteve",
            async () => {

                const data = await merrStudentet();

                document.getElementById(
                    "studentet"
                ).textContent = data.length;

                kontrollo(
                    data.length === 8,
                    `Priteshin 8, u gjeten ${data.length}.`
                );

                return `${data.length} studente.`;

            }
        );


        // TESTI 03 - Leximi i grupeve

        await testo(
            "DB-TC-27",
            "Leximi i grupeve",
            async () => {

                const data = await merrGrupet();

                document.getElementById(
                    "grupet"
                ).textContent = data.length;

                kontrollo(
                    data.length === 3,
                    `Priteshin 3, u gjeten ${data.length}.`
                );

                return `${data.length} grupe.`;

            }
        );


        // TESTI 04 - Leximi i lendeve

        await testo(
            "DB-TC-28",
            "Leximi i lendeve",
            async () => {

                const data = await merrLendet();

                document.getElementById(
                    "lendet"
                ).textContent = data.length;

                kontrollo(
                    data.length === 5,
                    `Priteshin 5, u gjeten ${data.length}.`
                );

                return `${data.length} lende.`;

            }
        );


        // TESTI 05 - Leximi i regjistrimeve

        await testo(
            "DB-TC-29",
            "Leximi i regjistrimeve",
            async () => {

                const data =
                    await merrRegjistrimet();

                document.getElementById(
                    "regjistrimet"
                ).textContent = data.length;

                kontrollo(
                    data.length === 16,
                    `Priteshin 16, u gjeten ${data.length}.`
                );

                return `${data.length} regjistrime.`;

            }
        );


        // TESTI 06 - Marredhenia student-grup

        await testo(
            "DB-TC-30",
            "Marredhenia student-grup",
            async () => {

                const data =
                    await merrStudentetMeGrupet();

                kontrollo(
                    data.length === 8,
                    "Numri i studenteve nuk perputhet."
                );

                kontrollo(
                    data.every(s =>
                        s.grupet?.emertimi
                    ),
                    "Nje student nuk ka grup."
                );

                shfaqStudentet(data);

                return "Marredheniet funksionojne.";

            }
        );


        // TESTI 07 - Bllokimi i UPDATE

        await testo(
            "DB-TC-31",
            "Bllokimi i shkrimit",
            async () => {

                // Perdorim nje ID qe nuk ekziston,
                // qe testi te mos ndryshoje rekorde.

                const { error } = await supabase
                    .from("studentet")
                    .update({
                        emri: "Test"
                    })
                    .eq("id", -1);

                kontrollo(
                    error && error.code === "42501",
                    "Pritej refuzimi i privilegjit UPDATE."
                );

                return "UPDATE u refuzua: 42501.";

            }
        );


        if (
            rezultatet[0]?.statusi !== "PASS"
        ) {
            statusi.textContent = "Disconnected";
            statusi.className = "fail";
        }

        console.table(rezultatet);

    } catch (error) {

        statusi.textContent = "Connection Error";

        statusi.className = "fail";

        permbledhja.textContent =
            error.message || String(error);

        console.error(error);

    } finally {

        butoni.disabled = false;

    }

}


// =====================================================
// 04. EVENTET
// =====================================================

butoni.addEventListener(
    "click",
    ekzekutoTestet
);


// Ekzekutimi automatik kur hapet faqja

ekzekutoTestet();
