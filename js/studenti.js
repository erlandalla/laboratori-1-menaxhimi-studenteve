
// Seminar-Laboratori 3
// Inxhinieri Programesh
// Klasa Studenti

export class Studenti {

  #emri;

  constructor(emri) {
    this.ndryshoEmrin(emri);
  }

  merrEmrin() {
    return this.#emri;
  }

  ndryshoEmrin(emriIRi) {

    if (typeof emriIRi !== "string") {
      throw new TypeError(
        "Emri duhet të jetë tekst."
      );
    }

    this.#emri = emriIRi.trim();
  }
}
