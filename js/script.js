
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 08 - Integrimi i nderfaqes
// =====================================================

import { Autentikimi } from "./autentikimi.js";

import {
    MenaxhuesiStudenteveDB
} from "./menaxhuesiStudenteveDB.js";

import {
    merrLendet,
    merrRegjistrimet
} from "./supabaseClient.js";


// =====================================================
// 01. INICIALIZIMI I OBJEKTEVE
// =====================================================

const auth = new Autentikimi();

const menaxhuesi =
    new MenaxhuesiStudenteveDB();

const $ = id => document.getElementById(id);


// =====================================================
// 02. GJENDJA E APLIKACIONIT
// =====================================================

const gjendja = {

    perdoruesi: null,

    studentet: [],

    grupet: [],

    idModifikimi: null,

    idFshirjeje: null,

    neProces: false,

    gati: false

};


// =====================================================
// 03. FUNKSIONET NDIHMESE
// =====================================================

function mesazhiGabimit(error) {

    return error?.message ||
        error?.details ||
        String(error);

}


function shfaqMesazh(
    elementi,
    mesazhi,
    tipi = "info"
) {

    elementi.textContent = mesazhi;

    elementi.className = `message ${tipi}`;

}


function mesazhAplikacioni(
    mesazhi,
    tipi = "info"
) {

    shfaqMesazh(
        $("appMessage"),
        mesazhi,
        tipi
    );

}


function statusiLidhjes(statusi, teksti) {

    $("connectionStatus").className =
        `connection-status ${statusi}`;

    $("connectionText").textContent = teksti;

}


function perditesoKontrollet() {

    const bllokuar =
        gjendja.neProces || !gjendja.gati;

    $("loginButton").disabled =
        gjendja.neProces;

    $("logoutButton").disabled =
        gjendja.neProces;

    $("refreshButton").disabled =
        gjendja.neProces;

    $("saveButton").disabled =
        bllokuar;

    $("cancelButton").disabled =
        bllokuar;

    $("confirmDelete").disabled =
        bllokuar;

    $("cancelDelete").disabled =
        gjendja.neProces;

    $("kerko").disabled = bllokuar;

    $("filterGrupi").disabled = bllokuar;

    $("studentForm")
        .querySelectorAll("input, select")
        .forEach(elementi => {

            elementi.disabled = bllokuar;

        });

    $("listaStudenteve")
        .querySelectorAll("button")
        .forEach(button => {

            button.disabled = bllokuar;

        });

}


function vendosProcesin(aktiv) {

    gjendja.neProces = aktiv;

    perditesoKontrollet();

}


// =====================================================
// 04. AUTENTIKIMI
// =====================================================

function shfaqLogin() {

    gjendja.gati = false;

    $("appPage").hidden = true;

    $("loginPage").hidden = false;

    $("loginPassword").value = "";

    perditesoKontrollet();

}


function shfaqAplikacionin() {

    $("loginPage").hidden = true;

    $("appPage").hidden = false;

    $("userEmail").textContent =
        gjendja.perdoruesi?.email || "-";

}


$("loginForm").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        if (gjendja.neProces) return;

        vendosProcesin(true);

        shfaqMesazh(
            $("loginMessage"),
            "Duke u identifikuar...",
            "info"
        );

        try {

            gjendja.perdoruesi = await auth.hyr(
                $("loginEmail").value,
                $("loginPassword").value
            );

            $("loginPassword").value = "";

            $("loginMessage").textContent = "";

            shfaqAplikacionin();

            await ngarkoTeDhenat();

        } catch (error) {

            if (gjendja.perdoruesi) {

                mesazhAplikacioni(
                    mesazhiGabimit(error),
                    "error"
                );

            } else {

                shfaqMesazh(
                    $("loginMessage"),
                    mesazhiGabimit(error),
                    "error"
                );

            }

        } finally {

            vendosProcesin(false);

        }

    }
);


$("logoutButton").addEventListener(
    "click",
    async () => {

        if (gjendja.neProces) return;

        vendosProcesin(true);

        try {

            await auth.dil();

            gjendja.perdoruesi = null;

            pastroGjendjen();

            shfaqLogin();

            shfaqMesazh(
                $("loginMessage"),
                "Dolët nga llogaria me sukses.",
                "success"
            );

        } catch (error) {

            mesazhAplikacioni(
                mesazhiGabimit(error),
                "error"
            );

        } finally {

            vendosProcesin(false);

        }

    }
);


function pastroGjendjen() {

    gjendja.studentet = [];

    gjendja.grupet = [];

    gjendja.gati = false;

    gjendja.idFshirjeje = null;

    $("listaStudenteve").replaceChildren();

    $("userEmail").textContent = "-";

    $("kerko").value = "";

    $("filterGrupi").value = "";

    $("appMessage").textContent = "";

    if ($("deleteDialog").open) {

        $("deleteDialog").close();

    }

    ["totalStudents", "totalGroups",
     "totalSubjects", "totalEnrollments"]
        .forEach(id => {

            $(id).textContent = "-";

        });

    pastroFormularin();

    mbushGrupet();

    $("tableSummary").textContent = "";

    $("emptyState").hidden = true;

}


// =====================================================
// 05. NGARKIMI I TE DHENAVE
// =====================================================

async function ngarkoTeDhenat() {

    gjendja.gati = false;

    perditesoKontrollet();

    statusiLidhjes(
        "",
        "Duke ngarkuar..."
    );

    try {

        const [
            studentet,
            grupet,
            lendet,
            regjistrimet
        ] = await Promise.all([

            menaxhuesi.merrStudentet(),

            menaxhuesi.merrGrupet(),

            merrLendet(),

            merrRegjistrimet()

        ]);

        // Sipas modelit te laboratorit duhet
        // te ekzistojne grupet fillestare.
        // Nje liste bosh mund te tregoje mungese
        // autorizimi nga politikat RLS.

        if (grupet.length === 0) {

            throw new Error(
                "Nuk u gjetën grupe të aksesueshme. " +
                "Kontrollo autorizimin dhe politikat RLS."
            );

        }

        gjendja.studentet = studentet;

        gjendja.grupet = grupet;

        $("totalStudents").textContent =
            studentet.length;

        $("totalGroups").textContent =
            grupet.length;

        $("totalSubjects").textContent =
            lendet.length;

        $("totalEnrollments").textContent =
            regjistrimet.length;

        mbushGrupet();

        gjendja.gati = true;

        shfaqStudentet();

        statusiLidhjes(
            "online",
            "Databaza online"
        );

    } catch (error) {

        gjendja.gati = false;

        gjendja.studentet = [];

        gjendja.grupet = [];

        $("listaStudenteve").replaceChildren();

        $("emptyState").hidden = true;

        $("tableSummary").textContent =
            "Të dhënat nuk u ngarkuan.";

        ["totalStudents", "totalGroups",
         "totalSubjects", "totalEnrollments"]
            .forEach(id => {

                $(id).textContent = "-";

            });

        mbushGrupet();

        statusiLidhjes(
            "offline",
            "Gabim në ngarkim"
        );

        throw error;

    } finally {

        perditesoKontrollet();

    }

}


// =====================================================
// 06. MBUSHJA E LISTAVE TE GRUPEVE
// =====================================================

function mbushGrupet() {

    const grupi = $("grupi");

    const filter = $("filterGrupi");

    const grupiAktual = grupi.value;

    const filtriAktual = filter.value;

    grupi.replaceChildren();

    filter.replaceChildren();

    grupi.add(
        new Option("Zgjidh grupin", "")
    );

    filter.add(
        new Option("Të gjitha grupet", "")
    );

    for (const g of gjendja.grupet) {

        const emertimi =
            `${g.emertimi} (${g.viti_akademik})`;

        grupi.add(
            new Option(emertimi, g.id)
        );

        filter.add(
            new Option(emertimi, g.id)
        );

    }

    if (gjendja.grupet.some(
        g => String(g.id) === grupiAktual
    )) {

        grupi.value = grupiAktual;

    }

    if (gjendja.grupet.some(
        g => String(g.id) === filtriAktual
    )) {

        filter.value = filtriAktual;

    }

}


function emriGrupit(id) {

    const grupi = gjendja.grupet.find(
        g => Number(g.id) === Number(id)
    );

    return grupi?.emertimi || "-";

}


// =====================================================
// 07. KERKIMI DHE FILTRIMI
// =====================================================

function filtroStudentet() {

    const teksti = $("kerko").value
        .trim()
        .toLocaleLowerCase("sq");

    const grupiId = $("filterGrupi").value;

    return gjendja.studentet.filter(studenti => {

        const permbajtja = [

            studenti.nrMatrikullimi,

            studenti.emriPlote,

            studenti.email

        ].join(" ").toLocaleLowerCase("sq");

        const perputhetTeksti =
            permbajtja.includes(teksti);

        const perputhetGrupi =
            grupiId === "" ||
            studenti.grupiId === Number(grupiId);

        return perputhetTeksti &&
               perputhetGrupi;

    });

}


$("kerko").addEventListener(
    "input",
    shfaqStudentet
);

$("filterGrupi").addEventListener(
    "change",
    shfaqStudentet
);


// =====================================================
// 08. PARAQITJA E TABELES
// =====================================================

function krijoQelize(teksti, klasa = "") {

    const td = document.createElement("td");

    td.textContent = teksti ?? "-";

    if (klasa) {

        td.className = klasa;

    }

    return td;

}


function krijoButon(teksti, klasa, veprimi) {

    const button = document.createElement("button");

    button.type = "button";

    button.textContent = teksti;

    button.className = `btn btn-small ${klasa}`;

    button.disabled =
        gjendja.neProces || !gjendja.gati;

    button.addEventListener("click", veprimi);

    return button;

}


function shfaqStudentet() {

    const lista = $("listaStudenteve");

    lista.replaceChildren();

    if (!gjendja.gati) return;

    const studentet = filtroStudentet();

    studentet.forEach((studenti, index) => {

        const tr = document.createElement("tr");

        tr.appendChild(
            krijoQelize(index + 1)
        );

        tr.appendChild(
            krijoQelize(studenti.nrMatrikullimi)
        );

        tr.appendChild(
            krijoQelize(
                studenti.emriPlote,
                "student-name"
            )
        );

        tr.appendChild(
            krijoQelize(studenti.email)
        );

        const tdGrupi = document.createElement("td");

        const grupi = document.createElement("span");

        grupi.className = "group-label";

        grupi.textContent =
            emriGrupit(studenti.grupiId);

        tdGrupi.appendChild(grupi);

        tr.appendChild(tdGrupi);

        const tdVeprime =
            document.createElement("td");

        const veprimet =
            document.createElement("div");

        veprimet.className = "row-actions";

        veprimet.appendChild(

            krijoButon(
                "Modifiko",
                "btn-secondary",
                () => filloModifikimin(studenti.id)
            )

        );

        veprimet.appendChild(

            krijoButon(
                "Fshi",
                "btn-danger",
                () => kerkoKonfirmimFshirjeje(studenti.id)
            )

        );

        tdVeprime.appendChild(veprimet);

        tr.appendChild(tdVeprime);

        lista.appendChild(tr);

    });

    $("emptyState").hidden =
        studentet.length !== 0;

    $("tableSummary").textContent =

        `Duke shfaqur ${studentet.length} nga ` +
        `${gjendja.studentet.length} studentë`;

}


// =====================================================
// 09. REGJISTRIMI DHE MODIFIKIMI
// =====================================================

function merrTeDhenatFormularit() {

    return {

        nr_matrikullimi:
            $("matrikullimi").value,

        emri:
            $("emri").value,

        mbiemri:
            $("mbiemri").value,

        email:
            $("emailStudentit").value,

        grupi_id:
            Number($("grupi").value)

    };

}


$("studentForm").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        if (
            gjendja.neProces ||
            !gjendja.gati
        ) return;

        const teDhenat =
            merrTeDhenatFormularit();

        const eshteModifikim =
            gjendja.idModifikimi !== null;

        let uRuajt = false;

        vendosProcesin(true);

        mesazhAplikacioni(
            "Duke ruajtur të dhënat...",
            "info"
        );

        try {

            if (eshteModifikim) {

                await menaxhuesi.modifikoStudentin(
                    gjendja.idModifikimi,
                    teDhenat
                );

            } else {

                await menaxhuesi.regjistroStudentin(
                    teDhenat
                );

            }

            uRuajt = true;

            pastroFormularin();

            await ngarkoTeDhenat();

            mesazhAplikacioni(

                eshteModifikim

                    ? "Studenti u modifikua me sukses."

                    : "Studenti u regjistrua me sukses.",

                "success"

            );

        } catch (error) {

            mesazhAplikacioni(

                uRuajt

                    ? "Ndryshimi u ruajt, por lista " +
                      "nuk u rifreskua. Kliko Rifresko."

                    : mesazhiGabimit(error),

                "error"

            );

        } finally {

            vendosProcesin(false);

        }

    }
);


// =====================================================
// 10. PLOTESIMI I FORMULARIT PER MODIFIKIM
// =====================================================

function filloModifikimin(id) {

    if (
        gjendja.neProces ||
        !gjendja.gati
    ) return;

    const studenti = gjendja.studentet.find(
        s => s.id === id
    );

    if (!studenti) {

        mesazhAplikacioni(
            "Studenti nuk u gjet.",
            "error"
        );

        return;

    }

    gjendja.idModifikimi = id;

    $("matrikullimi").value =
        studenti.nrMatrikullimi;

    $("emri").value =
        studenti.emri;

    $("mbiemri").value =
        studenti.mbiemri;

    $("emailStudentit").value =
        studenti.email;

    $("grupi").value =
        studenti.grupiId;

    $("formTitle").textContent =
        "Modifiko studentin";

    $("saveButton").textContent =
        "Ruaj ndryshimet";

    $("cancelButton").hidden = false;

    $("appMessage").textContent = "";

    $("studentPanel").scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

    $("emri").focus({

        preventScroll: true

    });

}


function pastroFormularin() {

    gjendja.idModifikimi = null;

    $("studentForm").reset();

    $("formTitle").textContent =
        "Regjistro student të ri";

    $("saveButton").textContent =
        "Regjistro studentin";

    $("cancelButton").hidden = true;

}


$("cancelButton").addEventListener(
    "click",
    () => {

        pastroFormularin();

        $("appMessage").textContent = "";

    }
);


// =====================================================
// 11. KONFIRMIMI DHE FSHIRJA
// =====================================================

function kerkoKonfirmimFshirjeje(id) {

    if (
        gjendja.neProces ||
        !gjendja.gati
    ) return;

    const studenti = gjendja.studentet.find(
        s => s.id === id
    );

    if (!studenti) return;

    gjendja.idFshirjeje = id;

    $("deleteMessage").textContent =

        `Dëshiron të fshish studentin ` +
        `${studenti.emriPlote} ` +
        `(${studenti.nrMatrikullimi})?`;

    $("deleteDialog").showModal();

}


$("cancelDelete").addEventListener(
    "click",
    () => {

        gjendja.idFshirjeje = null;

        $("deleteDialog").close();

    }
);


$("deleteDialog").addEventListener(
    "cancel",
    event => {

        if (gjendja.neProces) {

            event.preventDefault();

        } else {

            gjendja.idFshirjeje = null;

        }

    }
);


$("confirmDelete").addEventListener(
    "click",
    async () => {

        if (
            gjendja.neProces ||
            !gjendja.gati ||
            gjendja.idFshirjeje === null
        ) return;

        const id = gjendja.idFshirjeje;

        let uFshi = false;

        vendosProcesin(true);

        try {

            await menaxhuesi.fshiStudentin(id);

            uFshi = true;

            if (gjendja.idModifikimi === id) {

                pastroFormularin();

            }

            gjendja.idFshirjeje = null;

            $("deleteDialog").close();

            await ngarkoTeDhenat();

            mesazhAplikacioni(
                "Studenti u fshi me sukses.",
                "success"
            );

        } catch (error) {

            gjendja.idFshirjeje = null;

            $("deleteDialog").close();

            mesazhAplikacioni(

                uFshi

                    ? "Studenti u fshi, por lista " +
                      "nuk u rifreskua."

                    : mesazhiGabimit(error),

                "error"

            );

        } finally {

            vendosProcesin(false);

        }

    }
);


// =====================================================
// 12. RIFRESKIMI
// =====================================================

$("refreshButton").addEventListener(
    "click",
    async () => {

        if (gjendja.neProces) return;

        vendosProcesin(true);

        try {

            await ngarkoTeDhenat();

            mesazhAplikacioni(
                "Të dhënat u rifreskuan.",
                "success"
            );

        } catch (error) {

            mesazhAplikacioni(
                mesazhiGabimit(error),
                "error"
            );

        } finally {

            vendosProcesin(false);

        }

    }
);


// =====================================================
// 13. INICIALIZIMI I APLIKACIONIT
// =====================================================

async function inicializo() {

    vendosProcesin(true);

    try {

        const sesioni = await auth.merrSesionin();

        if (!sesioni) {

            shfaqLogin();

            return;

        }

        gjendja.perdoruesi =
            await auth.merrPerdoruesin();

        if (!gjendja.perdoruesi) {

            shfaqLogin();

            return;

        }

        shfaqAplikacionin();

        await ngarkoTeDhenat();

    } catch (error) {

        if (gjendja.perdoruesi) {

            mesazhAplikacioni(
                mesazhiGabimit(error),
                "error"
            );

        } else {

            shfaqLogin();

            shfaqMesazh(
                $("loginMessage"),
                mesazhiGabimit(error),
                "error"
            );

        }

    } finally {

        vendosProcesin(false);

    }

}


inicializo();
