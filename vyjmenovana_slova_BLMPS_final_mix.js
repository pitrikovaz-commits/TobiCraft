const DATA_VYJMENOVANA_BLMPS = {
  "id": "cz_vyjm_blmps_mix",
  "levels": [
    {
      "id": "cz_vyjm_blmps_mix_1",
      "name": "Mix B-L-M-P-S",
      "questions": [
        {"q": "oběd už nezb_l (zůstat)", "a": "y"},
        {"q": "vyml_t zrno", "a": "ý"},
        {"q": "přemý_tat o životě", "a": "y"},
        {"q": "sy_tý hlas", "a": "y"},
        {"q": "život v přepy_chu", "a": "y"},
        {"q": "bl_skavý šperk", "a": "ý"},
        {"q": "chléb se sý_rem", "a": "ý"},
        {"q": "py_šnit se peřím", "a": "y"},
        {"q": "skalnatý průsm_k", "a": "y"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🔥 Mega Mix B-S",
        subject: "cestina",
        data: DATA_VYJMENOVANA_BLMPS
    });
}