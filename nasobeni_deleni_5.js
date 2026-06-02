/**
 * TOBIHO MINECRAFT MATIKA - DATOVÝ SOUBOR
 * Téma: Násobení a dělení 5
 */

const DATA_NASOBENI_5 = {
    subject: "matematika",
    levels: [
        {
            level: 1,
            title: "Obchodník v osadě (Násobení a dělení 5)",
            questions: [
                // Základní procvičení násobení a dělení 5
                { q: "5 * 5 = ?", a: "25", tag: "action" },
                { q: "8 * 5 = ?", a: "40", tag: "action" },
                { q: "3 * 5 = ?", a: "15", tag: "action" },
                { q: "35 / 5 = ?", a: "7", tag: "action" },
                { q: "45 / 5 = ?", a: "9", tag: "action" },
                { q: "25 / 5 = ?", a: "5", tag: "action" },
                
                // Boss úkoly: Doplňování chybějícího činitele nebo dělence
                { q: "5 * ? = 50", a: "10", tag: "boss" },
                { q: "? / 5 = 4", a: "20", tag: "boss" }
            ]
        }
    ]
};

// Registrace do globálního seznamu učiva se zařazením do kategorie
if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🌾 Násobení a dělení 5",
        subject: "matematika", // Určuje, pod kterým hlavním tlačítkem se úkol objeví
        data: DATA_NASOBENI_5
    });
}