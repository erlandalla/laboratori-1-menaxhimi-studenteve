
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 07 - Autentikimi
// =====================================================

import { supabase } from "./supabaseClient.js";

export class Autentikimi {

    async hyr(email, password) {

        const { data, error } =
            await supabase.auth.signInWithPassword({
                email: email.trim(),
                password
            });

        if (error) {
            throw new Error(error.message);
        }

        return data.user;

    }

    async dil() {

        const { error } =
            await supabase.auth.signOut();

        if (error) {
            throw new Error(error.message);
        }

    }

    async merrPerdoruesin() {

        const { data, error } =
            await supabase.auth.getUser();

        if (error) {
            throw new Error(error.message);
        }

        return data.user;

    }

    async merrSesionin() {

        const { data, error } =
            await supabase.auth.getSession();

        if (error) {
            throw new Error(error.message);
        }

        return data.session;

    }

}
