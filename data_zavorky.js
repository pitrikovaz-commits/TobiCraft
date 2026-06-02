/**
 * TOBIHO MINECRAFT MATIKA - DATOVÝ SOUBOR
 * Téma: Počítání se závorkou (Sčítání a odčítání)
 */

const DATA_ZAVORKY = {
    subject: "matematika",
    levels: [
        {
            level: 1,
            title: "Počítání se závorkou",
            questions: [
                // Základní procvičení: závorka na začátku
                { q: "(10 + 5) + 4 = ?", a: "19", tag: "action" },
                { q: "(20 - 5) + 10 = ?", a: "25", tag: "action" },
                { q: "(30 + 40) - 20 = ?", a: "50", tag: "action" },
                
                // Závorka na konci (prověří, zda Tobi nepočítá slepě zleva doprava)
                { q: "50 - (10 + 20) = ?", a: "20", tag: "action" },
                { q: "14 + (20 - 6) = ?", a: "28", tag: "action" },
                { q: "85 - (40 - 10) = ?", a: "55", tag: "action" },
                
                // Trošku větší čísla na sčítání a odčítání uvnitř
                { q: "(15 + 15) + (20 + 20) = ?", a: "70", tag: "action" },
                { q: "(60 - 20) - (30 - 10) = ?", a: "20", tag: "action" },
                { q: "100 - (55 + 5) = ?", a: "40", tag: "action" },
                { q: "42 + (18 - 9) = ?", a: "51", tag: "action" },

                // Boss úkoly: Těžší doplňovačky, kde chybí číslo uvnitř nebo vně závorky
                { q: "(10 + ?) - 5 = 15", a: "10", tag: "boss" },
                { q: "40 - (? + 10) = 20", a: "10", tag: "boss" },
                { q: "(30 - 5) + ? = 30", a: "5", tag: "boss" },
                { q: "? - (20 + 30) = 40", a: "90", tag: "boss" }
            ]
        }
    ]
};

// Registrace do globálního seznamu učiva se zařazením do kategorie
if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🧮 Počítání se závorkou",
        subject: "matematika", // Určuje, pod kterým hlavním tlačítkem se úkol objeví
        data: DATA_ZAVORKY
    });
}