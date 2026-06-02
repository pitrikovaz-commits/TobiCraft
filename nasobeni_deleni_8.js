const DATA_NASOBENI_8 = {
  "id": "mat_nas_8",
  "subject": "matematika",
  "topic": "Násobení a dělení 8",
  "levels": [
    {
      "questions": [
        {"q": "8 * 8 = ?", "a": "64"}, {"q": "4 * 8 = ?", "a": "32"}, {"q": "7 * 8 = ?", "a": "56"},
        {"q": "48 / 8 = ?", "a": "6"}, {"q": "72 / 8 = ?", "a": "9"}, {"q": "16 / 8 = ?", "a": "2"},
        {"q": "8 * ? = 40", "a": "5"}, {"q": "? / 8 = 3", "a": "24"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "✖️ Násobení a dělení 8",
        subject: "matematika",
        data: DATA_NASOBENI_8
    });
}