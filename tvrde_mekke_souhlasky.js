const DATA_TVRDE_MEKKE = {
  "id": "cz_tvrde_mekke_souhlasky",
  "levels": [
    {
      "id": "cz_soft_cons_all",
      "name": "Měkké a tvrdé souhlásky",
      "questions": [
        {"q": "úzk_", "a": "ý"},
        {"q": "č_ch", "a": "i"},
        {"q": "c_tron", "a": "i"},
        {"q": "hlad_t", "a": "i"},
        {"q": "luč_štník", "a": "i"},
        {"q": "dějin_", "a": "y"},
        {"q": "šid_t", "a": "i"},
        {"q": "c_zinec", "a": "i"},
        {"q": "baž_na", "a": "i"},
        {"q": "botičk_", "a": "y"},
        {"q": "džín_", "a": "y"},
        {"q": "hork_", "a": "ý"},
        {"q": "kost_m", "a": "ý"},
        {"q": "j_va", "a": "í"},
        {"q": "batoh_", "a": "y"},
        {"q": "r_ba", "a": "y"},
        {"q": "hlasivk_", "a": "y"},
        {"q": "dír_", "a": "y"},
        {"q": "pohádk_", "a": "y"},
        {"q": "bucht_", "a": "y"},
        {"q": "příbor_", "a": "y"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🍄 Tvrdé a měkké",
        subject: "cestina",
        data: DATA_TVRDE_MEKKE
    });
}