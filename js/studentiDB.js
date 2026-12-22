
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 07 - Klasa StudentiDB
// =====================================================

export class StudentiDB {

    #id;
    #nrMatrikullimi;
    #emri;
    #mbiemri;
    #email;
    #grupiId;
    #krijuarMe;

    constructor({
        id = null,
        nr_matrikullimi,
        emri,
        mbiemri,
        email,
        grupi_id,
        krijuar_me = null
    }) {

        this.#id = id;

        this.#nrMatrikullimi =
            String(nr_matrikullimi ?? "")
                .trim()
                .toUpperCase();

        this.#emri =
            String(emri ?? "").trim();

        this.#mbiemri =
            String(mbiemri ?? "").trim();

        this.#email =
            String(email ?? "")
                .trim()
                .toLowerCase();

        this.#grupiId = Number(grupi_id);

        this.#krijuarMe = krijuar_me;

        this.valido();

    }

    // =================================================
    // VALIDIMI
    // =================================================

    valido() {

        if (
            !this.#nrMatrikullimi ||
            this.#nrMatrikullimi.length > 30
        ) {
            throw new Error(
                "Numri i matrikullimit nuk eshte i vlefshem."
            );
        }

        const modeliEmrit =
            /^\p{L}+(?:[ '\u2019-]\p{L}+)*$/u;

        if (
            !modeliEmrit.test(this.#emri) ||
            this.#emri.length > 60
        ) {
            throw new Error("Emri nuk eshte i vlefshem.");
        }

        if (
            !modeliEmrit.test(this.#mbiemri) ||
            this.#mbiemri.length > 60
        ) {
            throw new Error(
                "Mbiemri nuk eshte i vlefshem."
            );
        }

        const modeliEmailit =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !modeliEmailit.test(this.#email) ||
            this.#email.length > 254
        ) {
            throw new Error("Email i pavlefshem.");
        }

        if (
            !Number.isSafeInteger(this.#grupiId) ||
            this.#grupiId <= 0
        ) {
            throw new Error(
                "Duhet te zgjidhet nje grup i vlefshem."
            );
        }

        return true;

    }

    // =================================================
    // GETTERS
    // =================================================

    get id() {
        return this.#id;
    }

    get nrMatrikullimi() {
        return this.#nrMatrikullimi;
    }

    get emri() {
        return this.#emri;
    }

    get mbiemri() {
        return this.#mbiemri;
    }

    get email() {
        return this.#email;
    }

    get grupiId() {
        return this.#grupiId;
    }

    get krijuarMe() {
        return this.#krijuarMe;
    }

    get emriPlote() {
        return `${this.#emri} ${this.#mbiemri}`;
    }

    // =================================================
    // KONVERTIMI NE OBJEKT PER POSTGRESQL
    // =================================================

    toDatabase() {

        return {
            nr_matrikullimi: this.#nrMatrikullimi,
            emri: this.#emri,
            mbiemri: this.#mbiemri,
            email: this.#email,
            grupi_id: this.#grupiId
        };

    }

    // =================================================
    // KRIJIMI NGA NJE REKORD I DATABASES
    // =================================================

    static fromDatabase(rekordi) {

        return new StudentiDB(rekordi);

    }

}
