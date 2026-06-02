const DATA_PAROVE_SOUHLASKY = {
  "id": "cz_parove_souhlasky",
  "levels": [
    {
      "id": "cz_pair_bp_vse",
      "name": "Párové souhlásky B / P",
      "questions": [
        {"q": "strhnul nále_ku", "a": "p"},
        {"q": "filé z tres_ky", "a": "k"},
        {"q": "pletený co_", "a": "b"},
        {"q": "útočící jestřá_", "a": "b"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "👂 Párové souhlásky",
        subject: "cestina",
        data: DATA_PAROVE_SOUHLASKY
    });
}