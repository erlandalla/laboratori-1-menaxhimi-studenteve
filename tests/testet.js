
// Seminar-Laboratori 3 - Commit 05
// Inxhinieri Programesh
// Sistemi i testimit të automatizuar

import { Studenti } from "../js/studenti.js";

import { RuajtjaLokale }
  from "../js/ruajtjaLokale.js";

import { MenaxhuesiStudenteve }
  from "../js/menaxhuesiStudenteve.js";


// ==========================================
// 1. KONFIGURIMI I TESTIMIT
// ==========================================

const CELESI_TESTIMIT =
  "studentet_test_lab03_automatizuar";

let rezultatet = [];


// ==========================================
// 2. METODAT ASSERTION
// ==========================================

function kontrollo(kushti, mesazhi) {

  if (!kushti) {

    throw new Error(
      mesazhi || "Kushti nuk u plotësua."
    );

  }

}


function barazo(aktual, pritur) {

  if (
    JSON.stringify(aktual) !==
    JSON.stringify(pritur)
  ) {

    throw new Error(
      "Pritej: " + JSON.stringify(pritur) +
      " | Aktual: " + JSON.stringify(aktual)
    );

  }

}


function pritGabim(veprimi, mesazhiPritur) {

  try {

    veprimi();

  } catch (gabimi) {

    if (
      mesazhiPritur &&
      !gabimi.message.includes(mesazhiPritur)
    ) {

      throw new Error(
        "Gabim i papritur: " + gabimi.message
      );

    }

    return;

  }

  throw new Error(
    "Veprimi duhej të refuzohej."
  );

}


// ==========================================
// 3. TEST RUNNER
// ==========================================

function testo(id, komponenti, titulli, veprimi) {

  const teDhenatMeparshme =
    localStorage.getItem(CELESI_TESTIMIT);

  try {

    // Çdo test nis me të dhëna të pastra.

    localStorage.removeItem(CELESI_TESTIMIT);

    veprimi();

    rezultatet.push({

      id,
      komponenti,
      titulli,
      statusi: "PASS",
      detaje: "Testi kaloi me sukses."

    });

    console.log("PASS:", id, titulli);

  } catch (gabimi) {

    rezultatet.push({

      id,
      komponenti,
      titulli,
      statusi: "FAIL",
      detaje: gabimi.message

    });

    console.error("FAIL:", id, gabimi.message);

  } finally {

    // Rikthejmë gjendjen e mëparshme.

    if (teDhenatMeparshme === null) {

      localStorage.removeItem(CELESI_TESTIMIT);

    } else {

      localStorage.setItem(
        CELESI_TESTIMIT,
        teDhenatMeparshme
      );

    }

  }

}


// ==========================================
// 4. KRIJIMI I SISTEMIT TË TESTIMIT
// ==========================================

function krijoSistemin() {

  const ruajtja =
    new RuajtjaLokale(CELESI_TESTIMIT);

  return new MenaxhuesiStudenteve(ruajtja);

}


// ==========================================
// 5. UNIT TESTING - KLASA STUDENTI
// ==========================================

function testoStudentin() {

  testo(
    "L3-TC-01",
    "Studenti",
    "Krijimi dhe normalizimi i studentit",
    () => {

      const studenti =
        new Studenti("  Arlind Alla  ");

      barazo(
        studenti.merrEmrin(),
        "Arlind Alla"
      );

    }
  );


  testo(
    "L3-TC-02",
    "Studenti",
    "Ndryshimi i emrit",
    () => {

      const studenti =
        new Studenti("Arlind Alla");

      studenti.ndryshoEmrin("Arlind Kola");

      barazo(
        studenti.merrEmrin(),
        "Arlind Kola"
      );

    }
  );


  testo(
    "L3-TC-03",
    "Studenti",
    "Refuzimi i tipit të pavlefshëm",
    () => {

      pritGabim(
        () => new Studenti(123),
        "Emri duhet të jetë tekst."
      );

    }
  );

}


// ==========================================
// 6. UNIT TESTING - RUAJTJA LOKALE
// ==========================================

function testoRuajtjen() {

  testo(
    "L3-TC-04",
    "RuajtjaLokale",
    "Leximi i listës bosh",
    () => {

      const ruajtja =
        new RuajtjaLokale(CELESI_TESTIMIT);

      barazo(
        ruajtja.lexoStudentet().length,
        0
      );

    }
  );


  testo(
    "L3-TC-05",
    "RuajtjaLokale",
    "Ruajtja në formatin JSON",
    () => {

      const ruajtja =
        new RuajtjaLokale(CELESI_TESTIMIT);

      ruajtja.ruajStudentet([

        new Studenti("Arlind Alla"),
        new Studenti("Ana Hoxha")

      ]);

      const json = JSON.parse(
        localStorage.getItem(CELESI_TESTIMIT)
      );

      barazo(json, [

        { emri: "Arlind Alla" },
        { emri: "Ana Hoxha" }

      ]);

    }
  );


  testo(
    "L3-TC-06",
    "RuajtjaLokale",
    "Leximi i formatit të Laboratorit 1",
    () => {

      localStorage.setItem(

        CELESI_TESTIMIT,

        JSON.stringify([
          "Arlind Alla",
          "Ana Hoxha"
        ])

      );

      const ruajtja =
        new RuajtjaLokale(CELESI_TESTIMIT);

      const lista = ruajtja.lexoStudentet();

      barazo(lista.length, 2);

      barazo(
        lista[0].merrEmrin(),
        "Arlind Alla"
      );

    }
  );


  testo(
    "L3-TC-07",
    "RuajtjaLokale",
    "Rikrijimi i objekteve Studenti",
    () => {

      const ruajtja =
        new RuajtjaLokale(CELESI_TESTIMIT);

      ruajtja.ruajStudentet([

        new Studenti("Ana Hoxha")

      ]);

      const lista = ruajtja.lexoStudentet();

      kontrollo(
        lista[0] instanceof Studenti,
        "Objekti nuk është i klasës Studenti."
      );

      barazo(
        lista[0].merrEmrin(),
        "Ana Hoxha"
      );

    }
  );


  testo(
    "L3-TC-08",
    "RuajtjaLokale",
    "Refuzimi i JSON të dëmtuar",
    () => {

      localStorage.setItem(
        CELESI_TESTIMIT,
        "{json i pavlefshëm"
      );

      const ruajtja =
        new RuajtjaLokale(CELESI_TESTIMIT);

      let gabimi;

      try {

        ruajtja.lexoStudentet();

      } catch (error) {

        gabimi = error;

      }

      kontrollo(
        gabimi instanceof SyntaxError,
        "Pritej një gabim sintaksor JSON."
      );

    }
  );


  testo(
    "L3-TC-09",
    "RuajtjaLokale",
    "Refuzimi i strukturës së pavlefshme",
    () => {

      localStorage.setItem(

        CELESI_TESTIMIT,

        JSON.stringify({
          emri: "Ana Hoxha"
        })

      );

      const ruajtja =
        new RuajtjaLokale(CELESI_TESTIMIT);

      pritGabim(
        () => ruajtja.lexoStudentet(),
        "Formati i të dhënave është i pavlefshëm."
      );

    }
  );

}


// ==========================================
// 7. TESTIMI I MENAXHIMIT TË STUDENTËVE
// ==========================================

function testoMenaxhuesin() {

  testo(
    "L3-TC-10",
    "Menaxhuesi",
    "Regjistrimi dhe normalizimi i emrit",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin(
        "  Arlind   Alla  "
      );

      barazo(
        sistemi.numeroStudentet(),
        1
      );

      barazo(
        sistemi.kerkoStudentet()[0].merrEmrin(),
        "Arlind Alla"
      );

    }
  );


  testo(
    "L3-TC-11",
    "Menaxhuesi",
    "Validimi i emrave të pavlefshëm",
    () => {

      const sistemi = krijoSistemin();

      pritGabim(
        () => sistemi.regjistroStudentin(""),
        "Emri nuk mund të jetë bosh."
      );

      pritGabim(
        () => sistemi.regjistroStudentin("AB"),
        "minimumi 3"
      );

      pritGabim(
        () => sistemi.regjistroStudentin(
          "A".repeat(61)
        ),
        "maksimumi 60"
      );

      pritGabim(
        () => sistemi.regjistroStudentin("123"),
        "karaktere të palejuara"
      );

      barazo(
        sistemi.numeroStudentet(),
        0
      );

    }
  );


  testo(
    "L3-TC-12",
    "Menaxhuesi",
    "Refuzimi i studentëve të dublikuar",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Arlind Alla");

      pritGabim(

        () => sistemi.regjistroStudentin(
          "arlind alla"
        ),

        "Studenti ekziston në listë."

      );

      barazo(
        sistemi.numeroStudentet(),
        1
      );

    }
  );


  testo(
    "L3-TC-13",
    "Menaxhuesi",
    "Modifikimi i studentit",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Arlind Alla");

      sistemi.modifikoStudentin(
        0,
        "Arlind Kola"
      );

      // Lejohet edhe ruajtja e të njëjtit emër.

      sistemi.modifikoStudentin(
        0,
        "Arlind Kola"
      );

      barazo(

        sistemi.kerkoStudentet()[0].merrEmrin(),

        "Arlind Kola"

      );

    }
  );


  testo(
    "L3-TC-14",
    "Menaxhuesi",
    "Refuzimi i dublikatës gjatë modifikimit",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Arlind Alla");

      sistemi.regjistroStudentin("Ana Hoxha");

      pritGabim(

        () => sistemi.modifikoStudentin(
          0,
          "Ana Hoxha"
        ),

        "Ky emër ekziston në listë."

      );

      barazo(

        sistemi.kerkoStudentet()[0].merrEmrin(),

        "Arlind Alla"

      );

    }
  );


  testo(
    "L3-TC-15",
    "Menaxhuesi",
    "Fshirja e studentit",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Arlind Alla");

      sistemi.regjistroStudentin("Ana Hoxha");

      sistemi.fshiStudentin(0);

      barazo(
        sistemi.numeroStudentet(),
        1
      );

      barazo(

        sistemi.kerkoStudentet()[0].merrEmrin(),

        "Ana Hoxha"

      );

    }
  );


  testo(
    "L3-TC-16",
    "Menaxhuesi",
    "Kërkimi pa dallim shkronjash",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Arlind Alla");

      sistemi.regjistroStudentin("Ana Hoxha");

      const lista =
        sistemi.kerkoStudentet("ANA");

      barazo(lista.length, 1);

      barazo(
        lista[0].merrEmrin(),
        "Ana Hoxha"
      );

      barazo(
        sistemi.kerkoStudentet("XYZ").length,
        0
      );

    }
  );


  testo(
    "L3-TC-17",
    "Menaxhuesi",
    "Modifikimi gjatë filtrimit",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Arlind Alla");

      sistemi.regjistroStudentin("Ana Hoxha");

      sistemi.regjistroStudentin("Erisa Kola");

      const rezultatet =
        sistemi.kerkoStudentetMeIndekse("Erisa");

      barazo(rezultatet[0].index, 2);

      sistemi.modifikoStudentin(

        rezultatet[0].index,

        "Erisa Hoxha"

      );

      const emrat = sistemi
        .kerkoStudentet()
        .map(s => s.merrEmrin());

      barazo(emrat, [

        "Arlind Alla",
        "Ana Hoxha",
        "Erisa Hoxha"

      ]);

    }
  );


  testo(
    "L3-TC-18",
    "Menaxhuesi",
    "Fshirja gjatë filtrimit",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Arlind Alla");

      sistemi.regjistroStudentin("Ana Hoxha");

      sistemi.regjistroStudentin("Erisa Kola");

      const rezultatet =
        sistemi.kerkoStudentetMeIndekse("Erisa");

      sistemi.fshiStudentin(
        rezultatet[0].index
      );

      const emrat = sistemi
        .kerkoStudentet()
        .map(s => s.merrEmrin());

      barazo(emrat, [

        "Arlind Alla",
        "Ana Hoxha"

      ]);

    }
  );


  testo(
    "L3-TC-19",
    "Menaxhuesi",
    "Numërimi total gjatë kërkimit",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Arlind Alla");

      sistemi.regjistroStudentin("Ana Hoxha");

      barazo(
        sistemi.kerkoStudentet("Ana").length,
        1
      );

      barazo(
        sistemi.numeroStudentet(),
        2
      );

    }
  );


  testo(
    "L3-TC-20",
    "Integrimi",
    "Ruajtja dhe rileximi i studentëve",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Arlind Alla");

      sistemi.regjistroStudentin("Ana Hoxha");

      // Krijojmë një instancë të re të sistemit.

      const sistemiIRi = krijoSistemin();

      barazo(
        sistemiIRi.numeroStudentet(),
        2
      );

      const emrat = sistemiIRi
        .kerkoStudentet()
        .map(s => s.merrEmrin());

      barazo(emrat, [

        "Arlind Alla",
        "Ana Hoxha"

      ]);

    }
  );


  testo(
    "L3-TC-21",
    "Menaxhuesi",
    "Refuzimi i indekseve të pavlefshme",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Ana Hoxha");

      pritGabim(

        () => sistemi.fshiStudentin(99),

        "Studenti nuk ekziston."

      );

      pritGabim(

        () => sistemi.modifikoStudentin(
          -1,
          "Arlind Alla"
        ),

        "Studenti nuk ekziston."

      );

      barazo(
        sistemi.numeroStudentet(),
        1
      );

    }
  );


  testo(
    "L3-TC-22",
    "Menaxhuesi",
    "Mbrojtja e gjendjes së brendshme",
    () => {

      const sistemi = krijoSistemin();

      sistemi.regjistroStudentin("Ana Hoxha");

      const lista = sistemi.kerkoStudentet();

      lista[0].ndryshoEmrin("Erisa Kola");

      lista.pop();

      barazo(
        sistemi.numeroStudentet(),
        1
      );

      barazo(

        sistemi.kerkoStudentet()[0].merrEmrin(),

        "Ana Hoxha"

      );

    }
  );


  testo(
    "L3-TC-23",
    "Integrimi",
    "Trajtimi i dështimit të ruajtjes",
    () => {

      // Simulojmë një shërbim ruajtjeje
      // që nuk arrin të ruajë të dhënat.

      const ruajtjaSimuluar = {

        lexoStudentet() {

          return [];

        },

        ruajStudentet() {

          throw new Error(
            "Ruajtja dështoi."
          );

        }

      };

      const sistemi =
        new MenaxhuesiStudenteve(
          ruajtjaSimuluar
        );

      pritGabim(

        () => sistemi.regjistroStudentin(
          "Arlind Alla"
        ),

        "Ruajtja dështoi."

      );

      // Lista nuk duhet të ndryshojë
      // nëse ruajtja ka dështuar.

      barazo(
        sistemi.numeroStudentet(),
        0
      );

    }
  );

}


// ==========================================
// 8. GJENERIMI I RAPORTIT
// ==========================================

function shfaqRaportin() {

  const tabela =
    document.getElementById("rezultatet");

  tabela.innerHTML = "";

  const total = rezultatet.length;

  const kaluan = rezultatet.filter(
    testi => testi.statusi === "PASS"
  ).length;

  const deshtuan = total - kaluan;

  const suksesi = total === 0
    ? 0
    : (kaluan / total) * 100;


  document.getElementById("total")
    .textContent = total;

  document.getElementById("kaluan")
    .textContent = kaluan;

  document.getElementById("deshtuan")
    .textContent = deshtuan;

  document.getElementById("suksesi")
    .textContent = suksesi.toFixed(1) + "%";

  document.getElementById("progresi")
    .style.width = suksesi + "%";


  rezultatet.forEach(testi => {

    const rreshti =
      document.createElement("tr");

    const kolonat = [

      testi.id,
      testi.komponenti,
      testi.titulli,
      testi.statusi,
      testi.detaje

    ];

    kolonat.forEach((vlera, index) => {

      const qeliza =
        document.createElement("td");

      qeliza.textContent = vlera;

      if (index === 3) {

        qeliza.className =
          testi.statusi.toLowerCase();

      }

      rreshti.appendChild(qeliza);

    });

    tabela.appendChild(rreshti);

  });


  const permbledhja =
    document.getElementById("permbledhja");

  if (deshtuan === 0 && total > 0) {

    permbledhja.textContent =
      "Të gjitha testet kaluan me sukses.";

    permbledhja.className = "pass";

  } else {

    permbledhja.textContent =
      "Disa teste dështuan. Kontrolloni raportin.";

    permbledhja.className = "fail";

  }


  console.table(rezultatet);

}


// ==========================================
// 9. EKZEKUTIMI I TË GJITHA TESTEVE
// ==========================================

function ekzekutoTestet() {

  rezultatet = [];

  testoStudentin();

  testoRuajtjen();

  testoMenaxhuesin();

  shfaqRaportin();

}


// ==========================================
// 10. EVENTET DHE INICIALIZIMI
// ==========================================

document.getElementById("ekzekuto")
  .addEventListener("click", ekzekutoTestet);

// Testet ekzekutohen automatikisht
// kur hapet faqja.

ekzekutoTestet();
