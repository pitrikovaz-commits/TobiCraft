const DATA_ZKOUSKA_SCI_ODC = {
  "id": "mat_zkouska_spravnosti",
  "subject": "matematika",
  "topic": "Zkouška správnosti (Sčítání a odčítání)",
  "levels": [
    {
      "id": "zkouska_scitani",
      "name": "Level 1: Kontrola sčítání",
      "questions": [
        {"q": "12 + 15 = ?; Zkouška: ? - 15 = 12", "a": ["27", "27"]},
        {"q": "34 + 22 = ?; Zkouška: ? - 22 = 34", "a": ["56", "56"]},
        {"q": "45 + 13 = ?; Zkouška: ? - 13 = 45", "a": ["58", "58"]},
        {"q": "61 + 28 = ?; Zkouška: ? - 28 = 61", "a": ["89", "89"]},
        {"q": "27 + 42 = ?; Zkouška: ? - 42 = 27", "a": ["69", "69"]},
        {"q": "53 + 16 = ?; Zkouška: ? - 16 = 53", "a": ["69", "69"]},
        {"q": "18 + 25 = ?; Zkouška: ? - 25 = 18", "a": ["43", "43"]},
        {"q": "39 + 14 = ?; Zkouška: ? - 14 = 39", "a": ["53", "53"]},
        {"q": "56 + 27 = ?; Zkouška: ? - 27 = 56", "a": ["83", "83"]},
        {"q": "47 + 38 = ?; Zkouška: ? - 38 = 47", "a": ["85", "85"]}
      ]
    },
    {
      "id": "zkouska_odcitani",
      "name": "Level 2: Kontrola odčítání",
      "questions": [
        {"q": "27 - 15 = ?; Zkouška: ? + 15 = 27", "a": ["12", "12"]},
        {"q": "56 - 22 = ?; Zkouška: ? + 22 = 56", "a": ["34", "34"]},
        {"q": "58 - 13 = ?; Zkouška: ? + 13 = 58", "a": ["45", "45"]},
        {"q": "89 - 28 = ?; Zkouška: ? + 28 = 89", "a": ["61", "61"]},
        {"q": "69 - 42 = ?; Zkouška: ? + 42 = 69", "a": ["27", "27"]},
        {"q": "43 - 25 = ?; Zkouška: ? + 25 = 43", "a": ["18", "18"]},
        {"q": "53 - 14 = ?; Zkouška: ? + 14 = 53", "a": ["39", "39"]},
        {"q": "83 - 27 = ?; Zkouška: ? + 27 = 83", "a": ["56", "56"]},
        {"q": "85 - 38 = ?; Zkouška: ? + 38 = 85", "a": ["47", "47"]},
        {"q": "100 - 45 = ?; Zkouška: ? + 45 = 100", "a": ["55", "55"]}
      ]
    },
    {
      "id": "najdi_chybu",
      "name": "Level 3: Detektiv (1=ANO, 0=NE)",
      "questions": [
        {"q": "Příklad: 20+30=50. Je zkouška 50-30=20 správně?", "a": "1"},
        {"q": "Příklad: 45-10=35. Je zkouška 35+10=40 správně?", "a": "0"},
        {"q": "Příklad: 14+19=33. Je zkouška 33-19=14 správně?", "a": "1"},
        {"q": "Příklad: 60-25=35. Je zkouška 35+25=60 správně?", "a": "1"},
        {"q": "Příklad: 82-12=70. Je zkouška 70+12=80 správně?", "a": "0"},
        {"q": "Příklad: 15+25=40. Je zkouška 40-15=25 správně?", "a": "1"},
        {"q": "Příklad: 100-30=70. Je zkouška 70+30=100 správně?", "a": "1"},
        {"q": "Příklad: 55+15=70. Je zkouška 70-55=20 správně?", "a": "0"}
      ]
    }
  ]
};
if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🔍 Zkouška (+, -)",
        subject: "matematika",
        data: DATA_ZKOUSKA_SCI_ODC
    });
}