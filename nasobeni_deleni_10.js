const DATA_NASOBENI_10 = {
  "id": "mat_nas_10",
  "subject": "matematika",
  "topic": "Násobení a dělení 10",
  "levels": [
    {
      "questions": [
        {"q": "10 * 10 = ?", "a": "100"}, {"q": "6 * 10 = ?", "a": "60"}, {"q": "3 * 10 = ?", "a": "30"},
        {"q": "50 / 10 = ?", "a": "5"}, {"q": "80 / 10 = ?", "a": "8"}, {"q": "10 / 10 = ?", "a": "1"},
        {"q": "10 * ? = 40", "a": "4"}, {"q": "? / 10 = 7", "a": "70"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "✖️ Násobení a dělení 10",
        subject: "matematika",
        data: DATA_NASOBENI_10
    });
}