const DATA_NASOBENI_3 = {  "id": "mat_nas_3",
  "subject": "matematika",
  "topic": "Násobení a dělení 3",
  "levels": [ // <--- TADY MUSÍ BÝT LEVELS
    {
      "questions": [
        {"q": "3 * 3 = ?", "a": "9"}, {"q": "6 * 3 = ?", "a": "18"}, {"q": "9 * 3 = ?", "a": "27"},
        {"q": "15 / 3 = ?", "a": "5"}, {"q": "24 / 3 = ?", "a": "8"}, {"q": "30 / 3 = ?", "a": "10"},
        {"q": "3 * ? = 21", "a": "7"}, {"q": "? / 3 = 4", "a": "12"}
      ]
    }
  ]
};
// Registrace do globálního seznamu pro menu
if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "Násobení a dělení 3",
        subject: "matematika", 
        data: DATA_NASOBENI_3
    });
}