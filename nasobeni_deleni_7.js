const DATA_NASOBENI_7 = {
  "id": "mat_nas_7",
  "subject": "matematika",
  "topic": "Násobení a dělení 7",
  "levels": [
    {
      "questions": [
        {"q": "7 * 7 = ?", "a": "49"}, {"q": "3 * 7 = ?", "a": "21"}, {"q": "8 * 7 = ?", "a": "56"},
        {"q": "35 / 7 = ?", "a": "5"}, {"q": "63 / 7 = ?", "a": "9"}, {"q": "28 / 7 = ?", "a": "4"},
        {"q": "7 * ? = 70", "a": "10"}, {"q": "? / 7 = 6", "a": "42"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "✖️ Násobení a dělení 7",
        subject: "matematika",
        data: DATA_NASOBENI_7
    });
}