const DATA_VYJMENOVANA_L = {
  "id": "cz_vyjm_l",
  "levels": [
    {
      "id": "cz_vyjm_l_zaklad",
      "name": "Vyjmenovaná slova po L",
      "questions": [
        {"q": "čas pl_ne", "a": "y"},
        {"q": "kachna l_ska", "a": "y"},
        {"q": "větrné ml_nářství", "a": "y"},
        {"q": "vypl_tvat zásoby", "a": "ý"},
        {"q": "spol_kal oběd", "a": "y"},
        {"q": "pl_sňový sýr", "a": "í"},
        {"q": "tátovy l_že", "a": "y"},
        {"q": "kůň s l_sinkou", "a": "y"},
        {"q": "umí l_žovat", "a": "y"},
        {"q": "pol_kej pomalu", "a": "y"},
        {"q": "bl_zký přítel", "a": "í"},
        {"q": "l_tkový sval", "a": "ý"},
        {"q": "slyšet vzl_kot", "a": "y"},
        {"q": "zl_tovat se", "a": "i"},
        {"q": "l_tost", "a": "í"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🏹 Vyjmenovaná slova L",
        subject: "cestina",
        data: DATA_VYJMENOVANA_L
    });
}