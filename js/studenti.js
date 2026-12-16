
// Seminar-Laboratori 3
// Inxhinieri Programesh
// Klasa Studenti

export class Studenti {

    // Atributi privat
    #emri;
  
    // Konstruktori i klasës
    constructor(emri) {
      this.ndryshoEmrin(emri);
    }
  
    // Metoda për leximin e emrit
    merrEmrin() {
      return this.#emri;
    }
  
    // Metoda për ndryshimin e emrit
    ndryshoEmrin(emriIRi) {
  
      if (typeof emriIRi !== "string") {
        throw new TypeError(
          "Emri duhet të jetë tekst."
        );
      }
  
      this.#emri = emriIRi.trim();
    }
  }

  const { Studenti } = await import(
    new URL("js/studenti.js", document.baseURI).href
  );
  
  const studenti1 = new Studenti("Arlind Alla");
  
  console.log(studenti1.merrEmrin());
  
  studenti1.ndryshoEmrin("Arlind Hoxha");
  
  console.log(studenti1.merrEmrin());