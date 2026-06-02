const DATA_VYJMENOVANA_B = {
  "id": "cz_vyjm_b",
  "levels": [
    {
      "id": "cz_vyjm_b_zaklad",
      "name": "Vyjmenovaná slova po B",
      "questions": [
        {"q": "aby_s zavolal", "a": "y"},
        {"q": "oby_čejná tužka", "a": "y"},
        {"q": "vlastní b_ble", "a": "i"},
        {"q": "zkrocení bý_ka", "a": "y"},
        {"q": "b_ložravá ještěrka", "a": "ý"},
        {"q": "moje b_dliště", "a": "y"},
        {"q": "náby_tková stěna", "a": "y"},
        {"q": "ob_vat pokoj", "a": "í"},
        {"q": "tvrdohlavý bý_ček", "a": "í"},
        {"q": "město B_lovec", "a": "í"},
        {"q": "zbi_lé hračky", "a": "i"},
        {"q": "hbi_tý jako kočka", "a": "y"},
        {"q": "pob_zet koně", "a": "í"},
        {"q": "sb_ječka", "a": "í"},
        {"q": "chleb_ček", "a": "í"},
        {"q": "trub_čka", "a": "i"},
        {"q": "b_da", "a": "í"},
        {"q": "bab_čka", "a": "i"},
        {"q": "silný B_voj", "a": "i"},
        {"q": "políb_l mě", "a": "i"},
        {"q": "sb_rka známek", "a": "í"},
        {"q": "hub_čka", "a": "i"},
        {"q": "krab_ce mléka", "a": "i"},
        {"q": "klub_čko vlny", "a": "í"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🐂 Vyjmenovaná slova B",
        subject: "cestina",
        data: DATA_VYJMENOVANA_B
    });
}