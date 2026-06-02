const DATA_ZKOUSKA_NAS_DEL = {
  "id": "mat_zkouska_nasobeni_deleni",
  "subject": "matematika",
  "topic": "Zkouška správnosti (Násobení a dělení)",
  "levels": [
    {
      "id": "zkouska_nasobeni",
      "name": "Level 1: Kontrola násobení",
      "questions": [
        {"q": "3 * 4 = ?; Zkouška: ? / 4 = 3", "a": ["12", "12"]},
        {"q": "6 * 7 = ?; Zkouška: ? / 7 = 6", "a": ["42", "42"]},
        {"q": "8 * 5 = ?; Zkouška: ? / 5 = 8", "a": ["40", "40"]},
        {"q": "9 * 3 = ?; Zkouška: ? / 3 = 9", "a": ["27", "27"]},
        {"q": "4 * 8 = ?; Zkouška: ? / 8 = 4", "a": ["32", "32"]},
        {"q": "7 * 9 = ?; Zkouška: ? / 9 = 7", "a": ["63", "63"]},
        {"q": "2 * 9 = ?; Zkouška: ? / 9 = 2", "a": ["18", "18"]},
        {"q": "5 * 6 = ?; Zkouška: ? / 6 = 5", "a": ["30", "30"]},
        {"q": "10 * 4 = ?; Zkouška: ? / 4 = 10", "a": ["40", "40"]},
        {"q": "7 * 7 = ?; Zkouška: ? / 7 = 49", "a": ["49", "49"]}
      ]
    },
    {
      "id": "zkouska_deleni",
      "name": "Level 2: Kontrola dělení",
      "questions": [
        {"q": "15 / 3 = ?; Zkouška: ? * 3 = 15", "a": ["5", "5"]},
        {"q": "24 / 4 = ?; Zkouška: ? * 4 = 24", "a": ["6", "6"]},
        {"q": "81 / 9 = ?; Zkouška: ? * 9 = 81", "a": ["9", "9"]},
        {"q": "45 / 5 = ?; Zkouška: ? * 5 = 45", "a": ["9", "9"]},
        {"q": "18 / 2 = ?; Zkouška: ? * 2 = 18", "a": ["9", "9"]},
        {"q": "36 / 6 = ?; Zkouška: ? * 6 = 36", "a": ["6", "6"]},
        {"q": "63 / 7 = ?; Zkouška: ? * 7 = 63", "a": ["9", "9"]},
        {"q": "20 / 4 = ?; Zkouška: ? * 4 = 20", "a": ["5", "5"]},
        {"q": "100 / 10 = ?; Zkouška: ? * 10 = 100", "a": ["10", "10"]}
      ]
    },
    {
      "id": "detektiv_nasobeni",
      "name": "Level 3: Detektiv (1=ANO, 0=NE)",
      "questions": [
        {"q": "Příklad: 4*5=20. Je zkouška 20/5=4 správně?", "a": "1"},
        {"q": "Příklad: 18/3=6. Je zkouška 6*3=20 správně?", "a": "0"},
        {"q": "Příklad: 7*8=56. Je zkouška 56/8=7 správně?", "a": "1"},
        {"q": "Příklad: 32/4=8. Je zkouška 8*4=32 správně?", "a": "1"},
        {"q": "Příklad: 9*6=54. Je zkouška 54/6=8 správně?", "a": "0"},
        {"q": "Příklad: 49/7=7. Je zkouška 7*7=49 správně?", "a": "1"},
        {"q": "Příklad: 25/5=5. Je zkouška 5*5=30 správně?", "a": "0"},
        {"q": "Příklad: 12*2=24. Je zkouška 24/2=12 správně?", "a": "1"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🔍 Zkouška (×, ÷)",
        subject: "matematika",
        data: DATA_ZKOUSKA_NAS_DEL
    });
}