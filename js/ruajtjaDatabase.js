
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 07 - RuajtjaDatabase
// =====================================================

import { supabase } from "./supabaseClient.js";
import { StudentiDB } from "./studentiDB.js";

export class RuajtjaDatabase {

    #client;

    constructor(client = supabase) {

        this.#client = client;

    }

    // =================================================
    // TRAJTIMI I GABIMEVE
    // =================================================

    #kontrolloGabimin(error) {

        if (!error) return;

        switch (error.code) {

            case "23505":
                throw new Error(
                    "Matrikullimi ose email-i ekziston."
                );

            case "23503":
                throw new Error(
                    "Referenca ne databaze nuk eshte e vlefshme."
                );

            case "23514":
                throw new Error(
                    "Te dhenat nuk plotesojne kufizimet."
                );

            case "42501":
                throw new Error(
                    "Nuk keni autorizim per kete operacion."
                );

            default:
                throw new Error(
                    error.message || "Gabim ne databaze."
                );

        }

    }

    // =================================================
    // CREATE
    // =================================================

    async krijoStudentin(studenti) {

        const { data, error } =
            await this.#client
                .from("studentet")
                .insert(studenti.toDatabase())
                .select()
                .single();

        this.#kontrolloGabimin(error);

        return StudentiDB.fromDatabase(data);

    }

    // =================================================
    // READ
    // =================================================

    async lexoStudentet() {

        const { data, error } =
            await this.#client
                .from("studentet")
                .select("*")
                .order("nr_matrikullimi");

        this.#kontrolloGabimin(error);

        return data.map(
            rekordi => StudentiDB.fromDatabase(rekordi)
        );

    }

    async lexoStudentin(id) {

        const { data, error } =
            await this.#client
                .from("studentet")
                .select("*")
                .eq("id", id)
                .single();

        this.#kontrolloGabimin(error);

        return StudentiDB.fromDatabase(data);

    }

    // =================================================
    // UPDATE
    // =================================================

    async modifikoStudentin(id, studenti) {

        const { data, error } =
            await this.#client
                .from("studentet")
                .update(studenti.toDatabase())
                .eq("id", id)
                .select()
                .single();

        this.#kontrolloGabimin(error);

        return StudentiDB.fromDatabase(data);

    }

    // =================================================
    // DELETE
    // =================================================

    async fshiStudentin(id) {

        const { data, error } =
            await this.#client
                .from("studentet")
                .delete()
                .eq("id", id)
                .select("id")
                .single();

        this.#kontrolloGabimin(error);

        return data.id;

    }

    // =================================================
    // NUMERIMI
    // =================================================

    async numeroStudentet() {

        const { count, error } =
            await this.#client
                .from("studentet")
                .select("id", {
                    count: "exact",
                    head: true
                });

        this.#kontrolloGabimin(error);

        return count;

    }

    // =================================================
    // GRUPET
    // =================================================

    async lexoGrupet() {

        const { data, error } =
            await this.#client
                .from("grupet")
                .select("*")
                .order("emertimi");

        this.#kontrolloGabimin(error);

        return data;

    }

    // =================================================
    // STUDENTET ME GRUPET
    // =================================================

    async lexoStudentetMeGrupet() {

        const { data, error } =
            await this.#client
                .from("studentet")
                .select(`
                    *,
                    grupet (
                        emertimi,
                        viti_akademik
                    )
                `)
                .order("nr_matrikullimi");

        this.#kontrolloGabimin(error);

        return data;

    }

}
