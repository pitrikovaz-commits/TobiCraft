// Definice dat pro nové cvičení z češtiny
const DATA_MIX_B_M = {
    levels: [
        {
            questions: [
                { q: "Doplň (i/í/y/ý): do ml_nice", a: "ý" },
                { q: "Urči rod (mužský/ženský/střední): do mlýnice", a: "ženský" },
                { q: "Urči číslo (jednotné/množné): do mlýnice", a: "jednotné" },
                { q: "Urči pád (číslem 1-7): do mlnice", a: "2" },

                { q: "Doplň (i/í/y/ý): mam_nko", a: "i" },
                { q: "Urči rod (mužský/ženský/střední): maminko", a: "ženský" },
                { q: "Urči číslo (jednotné/množné): maminko", a: "jednotné" },
                { q: "Urči pád (číslem 1-7): maminko", a: "5" },

                { q: "Doplň (i/í/y/ý): b_linu", a: "y" },
                { q: "Urči rod (mužský/ženský/střední): bylinu", a: "ženský" },
                { q: "Urči číslo (jednotné/množné): bylinu", a: "jednotné" },
                { q: "Urči pád (číslem 1-7): bylinu", a: "4" },

                { q: "Doplň (i/í/y/ý): u ob_vatel", a: "y" },
                { q: "Urči rod (mužský/ženský/střední): u obyvatel", a: "mužský" },
                { q: "Urči číslo (jednotné/množné): u obyvatel", a: "množné" },
                { q: "Urči pád (číslem 1-7): u obyvatel", a: "2" },

                { q: "Doplň (i/í/y/ý): do Bystř_ce", a: "i" },
                { q: "Urči rod (mužský/ženský/střední): do Bystřice", a: "ženský" },
                { q: "Urči číslo (jednotné/množné): do Bystřice", a: "jednotné" },
                { q: "Urči pád (číslem 1-7): do Bystřice", a: "2" },

                { q: "Doplň (i/í/y/ý): k m_slivně", a: "y" },
                { q: "Urči rod (mužský/ženský/střední): k myslivně", a: "ženský" },
                { q: "Urči číslo (jednotné/množné): k myslivně", a: "jednotné" },
                { q: "Urči pád (číslem 1-7): k myslivně", a: "3" },

                { q: "Doplň (i/í/y/ý): hm_zožravci", a: "y" },
                { q: "Urči rod (mužský/ženský/střední): hmyzožravci", a: "mužský" },
                { q: "Urči číslo (jednotné/množné): hmyzožravci", a: "množné" },
                { q: "Urči pád (číslem 1-7): hmyzožravci", a: "1" },

                { q: "Doplň (i/í/y/ý): L_buško!", a: "i" },
                { q: "Urči rod (mužský/ženský/střední): Libuško", a: "ženský" },
                { q: "Urči číslo (jednotné/množné): Libuško", a: "jednotné" },
                { q: "Urči pád (číslem 1-7): Libuško", a: "5" }
            ]
        }
    ]
};

// Registrace do globálního seznamu učiva se zařazením do kategorie Čeština
if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "📜 Mix slov a určování",
        subject: "cestina", // Zařadí se pod knihovnu/češtinu
        data: DATA_MIX_B_M
    });
}