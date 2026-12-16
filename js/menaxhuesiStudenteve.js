
// Seminar-Laboratori 3 - Commit 04
// Inxhinieri Programesh
// Klasa MenaxhuesiStudenteve

import { Studenti } from "./studenti.js";
import { RuajtjaLokale } from "./ruajtjaLokale.js";

export class MenaxhuesiStudenteve {

  // Atributet private
  #studentet;
  #ruajtja;

  // Konstruktori
  constructor(ruajtja = new RuajtjaLokale()) {

    this.#ruajtja = ruajtja;
    this.#studentet = this.#ruajtja.lexoStudentet();

  }

  // Normalizimi i emrit
  #normalizoEmrin(emri) {

    return emri
      .trim()
      .replace(/\s+/g, " ")
      .normalize("NFC");

  }

  // Validimi i emrit
  validoEmrin(emri) {

    if (typeof emri !== "string") {
      return "Emri duhet të jetë tekst.";
    }

    const emriIPastruar = this.#normalizoEmrin(emri);

    if (emriIPastruar === "") {
      return "Emri nuk mund të jetë bosh.";
    }

    if (emriIPastruar.length < 3) {
      return "Emri duhet të ketë minimumi 3 karaktere.";
    }

    if (emriIPastruar.length > 60) {
      return "Emri duhet të ketë maksimumi 60 karaktere.";
    }

    const formati = /^\p{L}+(?:[ '\u2019-]\p{L}+)*$/u;

    if (!formati.test(emriIPastruar)) {
      return "Emri përmban karaktere të palejuara.";
    }

    return "";

  }

  // Kontrolli i dublikatave
  #ekzistonStudenti(emri, indexPerjashtuar = -1) {

    const emriNormal = this.#normalizoEmrin(emri)
      .toLocaleLowerCase("sq");

    return this.#studentet.some((studenti, index) => {

      return (
        index !== indexPerjashtuar &&
        this.#normalizoEmrin(studenti.merrEmrin())
          .toLocaleLowerCase("sq") === emriNormal
      );

    });

  }

  // Kontrolli i indeksit
  #kontrolloIndeksin(index) {

    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= this.#studentet.length
    ) {
      throw new Error("Studenti nuk ekziston.");
    }

  }

  // Ruajtja dhe përditësimi i listës
  #perditesoListen(listaERe) {

    this.#ruajtja.ruajStudentet(listaERe);

    this.#studentet = listaERe;

  }

  // CREATE - Regjistrimi
  regjistroStudentin(emri) {

    const gabimi = this.validoEmrin(emri);

    if (gabimi) {
      throw new Error(gabimi);
    }

    const emriIPastruar = this.#normalizoEmrin(emri);

    if (this.#ekzistonStudenti(emriIPastruar)) {
      throw new Error("Studenti ekziston në listë.");
    }

    const studenti = new Studenti(emriIPastruar);

    const listaERe = [
      ...this.#studentet,
      studenti
    ];

    this.#perditesoListen(listaERe);

  }

  // UPDATE - Modifikimi
  modifikoStudentin(index, emri) {

    this.#kontrolloIndeksin(index);

    const gabimi = this.validoEmrin(emri);

    if (gabimi) {
      throw new Error(gabimi);
    }

    const emriIPastruar = this.#normalizoEmrin(emri);

    if (
      this.#ekzistonStudenti(emriIPastruar, index)
    ) {
      throw new Error("Ky emër ekziston në listë.");
    }

    const listaERe = [...this.#studentet];

    const studenti = new Studenti(
      listaERe[index].merrEmrin()
    );

    studenti.ndryshoEmrin(emriIPastruar);

    listaERe[index] = studenti;

    this.#perditesoListen(listaERe);

  }

  // DELETE - Fshirja
  fshiStudentin(index) {

    this.#kontrolloIndeksin(index);

    const listaERe = [...this.#studentet];

    listaERe.splice(index, 1);

    this.#perditesoListen(listaERe);

  }

  // READ - Kërkimi me indekset origjinale
  kerkoStudentetMeIndekse(tekst = "") {

    const kerkimi = this.#normalizoEmrin(tekst)
      .toLocaleLowerCase("sq");

    return this.#studentet

      .map((studenti, index) => {

        return {
          index: index,
          studenti: new Studenti(
            studenti.merrEmrin()
          )
        };

      })

      .filter(elementi => {

        return this.#normalizoEmrin(
          elementi.studenti.merrEmrin()
        )
          .toLocaleLowerCase("sq")
          .includes(kerkimi);

      });

  }

  // READ - Kërkimi standard
  kerkoStudentet(tekst = "") {

    return this.kerkoStudentetMeIndekse(tekst)
      .map(elementi => elementi.studenti);

  }

  // Numërimi i studentëve
  numeroStudentet() {

    return this.#studentet.length;

  }

}
