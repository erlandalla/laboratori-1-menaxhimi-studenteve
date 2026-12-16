
// Seminar-Laboratori 3
// Inxhinieri Programesh
// Klasa RuajtjaLokale

import { Studenti } from "./studenti.js";

export class RuajtjaLokale {

  #celesi;

  constructor(celesi = "studentet") {
    this.#celesi = celesi;
  }

  lexoStudentet() {

    const teDhenat = localStorage.getItem(
      this.#celesi
    );

    if (teDhenat === null) {
      return [];
    }

    const lista = JSON.parse(teDhenat);

    if (!Array.isArray(lista)) {
      throw new Error(
        "Formati i të dhënave është i pavlefshëm."
      );
    }

    return lista.map(function (elementi) {

      if (typeof elementi === "string") {
        return new Studenti(elementi);
      }

      if (
        elementi !== null &&
        typeof elementi === "object" &&
        typeof elementi.emri === "string"
      ) {
        return new Studenti(elementi.emri);
      }

      throw new Error(
        "Të dhënat e studentit janë të pavlefshme."
      );
    });
  }

  ruajStudentet(studentet) {

    const lista = studentet.map(function (studenti) {
      return {
        emri: studenti.merrEmrin()
      };
    });

    localStorage.setItem(
      this.#celesi,
      JSON.stringify(lista)
    );
  }
}
