/**
 * TOBIHO MINECRAFT MATIKA - DATOVÝ SOUBOR
 * Téma: Násobení a dělení 2
 */

const DATA_NASOBENI_2 = {
    subject: "matematika",
    levels: [
        {
            level: 1,
            title: "Násobení a dělení 2",
            questions: [
                { q: "2 * 2 = ?", a: "4", tag: "action" },
                { q: "5 * 2 = ?", a: "10", tag: "action" },
                { q: "8 * 2 = ?", a: "16", tag: "action" },
                { q: "14 / 2 = ?", a: "7", tag: "action" },
                { q: "20 / 2 = ?", a: "10", tag: "action" },
                { q: "6 / 2 = ?", a: "3", tag: "action" },
                { q: "2 * ? = 18", a: "9", tag: "boss" },
                { q: "? / 2 = 6", a: "12", tag: "boss" }
            ]
        }
    ]
};

// Registrace do globálního seznamu učiva se zařazením do kategorie
if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "✖️ Násobení a dělení 2",
        subject: "matematika", // Určuje, pod kterým hlavním tlačítkem se úkol objeví
        data: DATA_NASOBENI_2
    });
}