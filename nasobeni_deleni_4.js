const DATA_NASOBENI_4 = {
  "id": "mat_nas_4",
  "subject": "matematika",
  "topic": "Násobení a dělení 4",
  "levels": [
        {
            "id": "lvl_1_nasobilka_zaklad",
            "name": "Level 1: Obchodník v osadě (Násobilka)",
            "questions": [
 
    {"q": "4 * 4 = ?", "a": "16"}, {"q": "7 * 4 = ?", "a": "28"}, {"q": "9 * 4 = ?", "a": "36"},
    {"q": "20 / 4 = ?", "a": "5"}, {"q": "32 / 4 = ?", "a": "8"}, {"q": "40 / 4 = ?", "a": "10"},
    {"q": "4 * ? = 24", "a": "6"}, {"q": "? / 4 = 3", "a": "12"}
   ]
  }
 ]
};
// Registrace do globálního seznamu pro menu
if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "Násobení a dělení 4",
        subject: "matematika", 
        data: DATA_NASOBENI_4
    });
}