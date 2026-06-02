/**
 * TOBIHO MINECRAFT ČEŠTINA - DATOVÝ SOUBOR
 * Téma: Diktát str. 85/4 (Doplňování i/í, y/ý)
 */

const DATA_DIKTAT_85_4 = {
    subject: "cestina",
    levels: [
        {
            level: 1,
            title: "Diktát str. 85/4",
            questions: [
                { q: "L_bor pozoroval sýkorky.", a: "i", tag: "action" },
                { q: "Libor pozoroval s_korky u krmítka.", a: "ý", tag: "action" },
                { q: "Libor pozoroval sýkorky u krm_tka.", a: "í", tag: "action" },
                { q: "Po dešti chodn_k rychle osychal.", a: "í", tag: "action" },
                { q: "Po dešti chodník r_chle osychal.", a: "y", tag: "action" },
                { q: "Po dešti chodník rychle os_chal.", a: "y", tag: "action" },
                { q: "Rád snídám chléb a taven_ sýr.", a: "ý", tag: "action" },
                { q: "Rád snídám chléb a tavený s_r.", a: "ý", tag: "action" },
                { q: "Maminka dneska dostala od s_na kytičku.", a: "y", tag: "action" },
                { q: "Maminka dostala od syna k_tičku petrklíčů.", a: "y", tag: "action" },
                { q: "Maminka dostala od syna kytičku petrkl_čů.", a: "í", tag: "boss" },
                { q: "Zbyněk nemá rád s_rovou zeleninu.", a: "y", tag: "action" },
                { q: "R_báři chytají kapry do sítí.", a: "y", tag: "action" },
                { q: "Rybáři ch_tají kapry do sítí.", a: "y", tag: "action" },
                { q: "Rybáři chytají kapr_ do sítí.", a: "y", tag: "boss" },
                { q: "Rybáři chytají kapry do s_tí.", a: "í", tag: "boss" }
            ]
        }
    ]
};

// Registrace do globálního seznamu učiva se zařazením do kategorie Čeština
if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "📜 Diktát str. 85/4",
        subject: "cestina", // Určuje, že se úkol objeví pod knihovnou (Čeština)
        data: DATA_DIKTAT_85_4
    });
}