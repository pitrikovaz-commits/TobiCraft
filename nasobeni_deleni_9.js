const DATA_NASOBENI_9 = {
  "id": "mat_nas_9",
  "subject": "matematika",
  "topic": "Násobení a dělení 9",
  "levels": [
    {
      "questions": [
        {"q": "9 * 9 = ?", "a": "81"}, {"q": "5 * 9 = ?", "a": "45"}, {"q": "2 * 9 = ?", "a": "18"},
        {"q": "54 / 9 = ?", "a": "6"}, {"q": "27 / 9 = ?", "a": "3"}, {"q": "90 / 9 = ?", "a": "10"},
        {"q": "9 * ? = 63", "a": "7"}, {"q": "? / 9 = 8", "a": "72"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "✖️ Násobení a dělení 9",
        subject: "matematika",
        data: DATA_NASOBENI_9
    });
}