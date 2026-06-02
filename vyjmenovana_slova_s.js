const DATA_VYJMENOVANA_S = {
  "id": "cz_vyjm_s",
  "levels": [
    {
      "id": "cz_vyjm_s_zaklad",
      "name": "Vyjmenovaná slova po S",
      "questions": [
        {"q": "nejstarší sy_n", "a": "y"},
        {"q": "sy_tá strava", "a": "y"},
        {"q": "chléb se sý_rem", "a": "ý"},
        {"q": "usy_chající strom", "a": "y"},
        {"q": "sý_ček houká", "a": "ý"},
        {"q": "sy_čení hada", "a": "y"},
        {"q": "sypat sůl", "a": "y"},
        {"q": "v_sypat koš", "a": "y"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🧀 Vyjmenovaná slova S",
        subject: "cestina",
        data: DATA_VYJMENOVANA_S
    });
}