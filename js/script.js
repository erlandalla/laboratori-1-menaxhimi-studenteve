
// Seminar-Laboratori 3 - Commit 04
// Inxhinieri Programesh
// Integrimi i arkitekturës OOP

import { MenaxhuesiStudenteve }
  from "./menaxhuesiStudenteve.js";

import { RuajtjaLokale }
  from "./ruajtjaLokale.js";


// ==========================================
// 1. ELEMENTET E NDËRFAQES
// ==========================================

const formulari =
  document.getElementById("studentForm");

const fushaEmrit =
  document.getElementById("emri");

const lista =
  document.getElementById("lista");

const kerko =
  document.getElementById("kerko");

const numriStudenteve =
  document.getElementById("numriStudenteve");

const mesazhi =
  document.getElementById("mesazhi");

const gabimi =
  document.getElementById("gabimi");


// ==========================================
// 2. KONFIGURIMI I RUAJTJES
// ==========================================

const CELESI_VJETER = "studentet";

const CELESI_RI = "studentet_v3";

let sistemi;


// ==========================================
// 3. MIGRIMI I TË DHËNAVE
// ==========================================

function migroTeDhenat() {

  const ruajtjaERe =
    new RuajtjaLokale(CELESI_RI);

  // Kontrollojmë nëse migrimi është kryer.

  if (localStorage.getItem(CELESI_RI) !== null) {

    return ruajtjaERe;

  }

  // Lexojmë të dhënat e Laboratorit 1.

  const ruajtjaEVjeter =
    new RuajtjaLokale(CELESI_VJETER);

  const studentet =
    ruajtjaEVjeter.lexoStudentet();

  // Ruajmë të dhënat në formatin e ri.

  ruajtjaERe.ruajStudentet(studentet);

  console.log(
    "Migrimi përfundoi. Studentë:",
    studentet.length
  );

  // Të dhënat e vjetra nuk fshihen.

  return ruajtjaERe;

}


// ==========================================
// 4. SHFAQJA E GABIMEVE
// ==========================================

function shfaqGabim(tekst = "") {

  gabimi.textContent = tekst;

}


// ==========================================
// 5. SHFAQJA E STUDENTËVE
// ==========================================

function shfaqStudentet() {

  lista.innerHTML = "";

  const numriTotal =
    sistemi.numeroStudentet();

  numriStudenteve.textContent = numriTotal;

  const rezultatet =
    sistemi.kerkoStudentetMeIndekse(
      kerko.value
    );

  rezultatet.forEach(elementi => {

    const studenti = elementi.studenti;

    const index = elementi.index;

    const emri = studenti.merrEmrin();


    // Krijimi i elementit të listës

    const rreshti =
      document.createElement("li");


    // Emri i studentit

    const emriStudentit =
      document.createElement("span");

    emriStudentit.textContent = emri;


    // Zona e veprimeve

    const veprimet =
      document.createElement("div");

    veprimet.className = "veprimet";


    // ======================================
    // BUTONI MODIFIKO
    // ======================================

    const butoniModifiko =
      document.createElement("button");

    butoniModifiko.type = "button";

    butoniModifiko.textContent = "Modifiko";

    butoniModifiko.className = "btn-modifiko";

    butoniModifiko.addEventListener(
      "click",
      function () {

        const emriIRi = prompt(
          "Shkruaj emrin e ri:",
          emri
        );

        if (emriIRi === null) {
          return;
        }

        try {

          sistemi.modifikoStudentin(
            index,
            emriIRi
          );

          shfaqGabim();

          shfaqStudentet();

        } catch (error) {

          shfaqGabim(error.message);

        }

      }
    );


    // ======================================
    // BUTONI FSHI
    // ======================================

    const butoniFshi =
      document.createElement("button");

    butoniFshi.type = "button";

    butoniFshi.textContent = "Fshi";

    butoniFshi.className = "btn-fshi";

    butoniFshi.addEventListener(
      "click",
      function () {

        try {

          sistemi.fshiStudentin(index);

          shfaqGabim();

          shfaqStudentet();

        } catch (error) {

          shfaqGabim(error.message);

        }

      }
    );


    // ======================================
    // NDËRTIMI I RRESHTIT
    // ======================================

    veprimet.appendChild(butoniModifiko);

    veprimet.appendChild(butoniFshi);

    rreshti.appendChild(emriStudentit);

    rreshti.appendChild(veprimet);

    lista.appendChild(rreshti);

  });


  // ========================================
  // MESAZHET E LISTËS
  // ========================================

  if (numriTotal === 0) {

    mesazhi.textContent =
      "Nuk ka studentë të regjistruar.";

  } else if (rezultatet.length === 0) {

    mesazhi.textContent =
      "Nuk u gjet asnjë student.";

  } else {

    mesazhi.textContent = "";

  }

}


// ==========================================
// 6. REGJISTRIMI I STUDENTIT
// ==========================================

formulari.addEventListener(
  "submit",
  function (event) {

    event.preventDefault();

    if (!sistemi) {
      return;
    }

    try {

      sistemi.regjistroStudentin(
        fushaEmrit.value
      );

      shfaqGabim();

      shfaqStudentet();

      formulari.reset();

      fushaEmrit.focus();

    } catch (error) {

      shfaqGabim(error.message);

    }

  }
);


// ==========================================
// 7. KËRKIMI I STUDENTËVE
// ==========================================

kerko.addEventListener(
  "input",
  function () {

    if (sistemi) {

      shfaqStudentet();

    }

  }
);


// ==========================================
// 8. PASTRIMI I MESAZHEVE TË GABIMIT
// ==========================================

fushaEmrit.addEventListener(
  "input",
  function () {

    if (sistemi) {

      shfaqGabim();

    }

  }
);


// ==========================================
// 9. INICIALIZIMI I APLIKACIONIT
// ==========================================

try {

  const ruajtja = migroTeDhenat();

  sistemi = new MenaxhuesiStudenteve(
    ruajtja
  );

  shfaqStudentet();

  console.log(
    "Sistemi OOP u inicializua me sukses."
  );

} catch (error) {

  shfaqGabim(
    "Sistemi nuk mund të inicializohet: " +
    error.message
  );

  formulari
    .querySelectorAll("input, button")
    .forEach(elementi => {

      elementi.disabled = true;

    });

  kerko.disabled = true;

  mesazhi.textContent =
    "Të dhënat nuk mund të ngarkohen.";

  console.error(error);

}
