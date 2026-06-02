const DATA_NASOBENI_6 = {
  "id": "mat_nas_6",
  "subject": "matematika",
  "topic": "Násobení a dělení 6",
  "levels": [
    {
      "questions": [
        {"q": "6 * 6 = ?", "a": "36"}, {"q": "4 * 6 = ?", "a": "24"}, {"q": "9 * 6 = ?", "a": "54"},
        {"q": "42 / 6 = ?", "a": "7"}, {"q": "18 / 6 = ?", "a": "3"}, {"q": "60 / 6 = ?", "a": "10"},
        {"q": "6 * ? = 48", "a": "8"}, {"q": "? / 6 = 5", "a": "30"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "✖️ Násobení a dělení 6",
        subject: "matematika",
        data: DATA_NASOBENI_6
    });
}