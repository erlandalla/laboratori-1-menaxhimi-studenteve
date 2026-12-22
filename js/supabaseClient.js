
// =====================================================
// SEMINAR-LABORATORI 5
// Commit 06 - Supabase Client
// =====================================================

import {
    createClient
} from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

import {
    SUPABASE_URL,
    SUPABASE_KEY
} from "./supabaseConfig.js";


// =====================================================
// 01. KONTROLLI I KONFIGURIMIT
// =====================================================

if (
    !SUPABASE_URL ||
    !SUPABASE_KEY ||
    SUPABASE_URL.includes("PROJEKTI") ||
    SUPABASE_KEY.includes("VENDOS")
) {
    throw new Error(
        "Konfigurimi i Supabase nuk eshte plotesuar."
    );
}

if (SUPABASE_KEY.startsWith("sb_secret_")) {
    throw new Error(
        "Nuk lejohet perdorimi i secret key ne frontend."
    );
}


// =====================================================
// 02. KRIJIMI I CLIENT
// =====================================================

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// =====================================================
// 03. KONTROLLI I LIDHJES
// =====================================================

export async function kontrolloLidhjen() {

    const { count, error } = await supabase
        .from("studentet")
        .select("id", {
            count: "exact",
            head: true
        });

    if (error) {
        throw error;
    }

    return {
        statusi: "CONNECTED",
        studentet: count
    };
}


// =====================================================
// 04. LEXIMI I STUDENTEVE
// =====================================================

export async function merrStudentet() {

    const { data, error } = await supabase
        .from("studentet")
        .select("*")
        .order("nr_matrikullimi");

    if (error) {
        throw error;
    }

    return data;
}


// =====================================================
// 05. LEXIMI I GRUPEVE
// =====================================================

export async function merrGrupet() {

    const { data, error } = await supabase
        .from("grupet")
        .select("*")
        .order("emertimi");

    if (error) {
        throw error;
    }

    return data;
}


// =====================================================
// 06. LEXIMI I LENDEVE
// =====================================================

export async function merrLendet() {

    const { data, error } = await supabase
        .from("lendet")
        .select("*")
        .order("kodi");

    if (error) {
        throw error;
    }

    return data;
}


// =====================================================
// 07. LEXIMI I REGJISTRIMEVE
// =====================================================

export async function merrRegjistrimet() {

    const { data, error } = await supabase
        .from("regjistrimet")
        .select("*")
        .order("id");

    if (error) {
        throw error;
    }

    return data;
}


// =====================================================
// 08. STUDENTET DHE GRUPET
// =====================================================

export async function merrStudentetMeGrupet() {

    const { data, error } = await supabase
        .from("studentet")
        .select(`
            id,
            nr_matrikullimi,
            emri,
            mbiemri,
            email,
            grupet (
                emertimi,
                viti_akademik
            )
        `)
        .order("nr_matrikullimi");

    if (error) {
        throw error;
    }

    return data;
}
