
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 07 - Logjika e biznesit
// =====================================================

import { StudentiDB } from "./studentiDB.js";
import { RuajtjaDatabase } from "./ruajtjaDatabase.js";

export class MenaxhuesiStudenteveDB {

    #ruajtja;

    constructor(
        ruajtja = new RuajtjaDatabase()
    ) {

        this.#ruajtja = ruajtja;

    }

    // =================================================
    // VALIDIMI I ID
    // =================================================

    #validoId(id) {

        const vlera = Number(id);

        if (
            !Number.isSafeInteger(vlera) ||
            vlera <= 0
        ) {
            throw new Error(
                "ID e studentit nuk eshte e vlefshme."
            );
        }

        return vlera;

    }

    // =================================================
    // REGJISTRIMI
    // =================================================

    async regjistroStudentin(teDhenat) {

        const studenti = new StudentiDB(teDhenat);

        return await this.#ruajtja
            .krijoStudentin(studenti);

    }

    // =================================================
    // LEXIMI
    // =================================================

    async merrStudentet() {

        return await this.#ruajtja.lexoStudentet();

    }

    async merrStudentin(id) {

        return await this.#ruajtja.lexoStudentin(
            this.#validoId(id)
        );

    }

    // =================================================
    // MODIFIKIMI
    // =================================================

    async modifikoStudentin(id, teDhenat) {

        const idStudentit = this.#validoId(id);

        const ekzistuesi =
            await this.#ruajtja.lexoStudentin(idStudentit);

        const studenti = new StudentiDB({
            ...ekzistuesi.toDatabase(),
            ...teDhenat
        });

        return await this.#ruajtja
            .modifikoStudentin(idStudentit, studenti);

    }

    // =================================================
    // FSHIRJA
    // =================================================

    async fshiStudentin(id) {

        return await this.#ruajtja.fshiStudentin(
            this.#validoId(id)
        );

    }

    // =================================================
    // KERKIMI DHE FILTRIMI
    // =================================================

    async kerkoStudentet(
        teksti = "",
        grupiId = null
    ) {

        const studentet =
            await this.#ruajtja.lexoStudentet();

        const kerkimi = String(teksti)
            .trim()
            .toLocaleLowerCase("sq");

        return studentet.filter(studenti => {

            const permbajtja = [
                studenti.emriPlote,
                studenti.nrMatrikullimi,
                studenti.email
            ].join(" ").toLocaleLowerCase("sq");

            const perputhetTeksti =
                permbajtja.includes(kerkimi);

            const perputhetGrupi =
                grupiId === null ||
                grupiId === "" ||
                studenti.grupiId === Number(grupiId);

            return perputhetTeksti && perputhetGrupi;

        });

    }

    // =================================================
    // NUMERIMI
    // =================================================

    async numeroStudentet() {

        return await this.#ruajtja.numeroStudentet();

    }

    // =================================================
    // GRUPET
    // =================================================

    async merrGrupet() {

        return await this.#ruajtja.lexoGrupet();

    }

    async merrStudentetMeGrupet() {

        return await this.#ruajtja
            .lexoStudentetMeGrupet();

    }

}
