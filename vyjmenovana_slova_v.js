const DATA_VYJMENOVANA_V = {
  "id": "cz_vyjm_v_komplet",
  "levels": [
    {
      "name": "V - Základy",
      "questions": [
        {"q": "vy_ máte pravdu", "a": "y"},
        {"q": "vy_soko letět", "a": "y"},
        {"q": "vý_skot a smích", "a": "ý"},
        {"q": "zvy_kat si", "a": "i"},
        {"q": "žvi_kačka", "a": "ý"}
      ]
    },
    {
      "name": "V - Předpony (vy-/vý-)",
      "questions": [
        {"q": "vyn_kající", "a": "y"},
        {"q": "vy_bavit se", "a": "y"},
        {"q": "vý_tah", "a": "ý"},
        {"q": "vý_znam", "a": "ý"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🌲 Vyjmenovaná slova V",
        subject: "cestina",
        data: DATA_VYJMENOVANA_V
    });
}