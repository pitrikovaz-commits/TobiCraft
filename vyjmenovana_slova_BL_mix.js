const DATA_VYJMENOVANA_BL_MIX = {
  "id": "cz_vyjm_bl_mix",
  "levels": [
    {
      "id": "cz_vyjm_bl_mix_1",
      "name": "Mix B a L - Úroveň 1",
      "questions": [
        {"q": "pl_šová čepice", "a": "y"},
        {"q": "obkl_čená ves", "a": "í"},
        {"q": "moje b_ble", "a": "i"},
        {"q": "nedob_tná tvrz", "a": "y"},
        {"q": "b_linný čaj", "a": "y"},
        {"q": "javor bab_ka", "a": "i"},
        {"q": "zapl_noval sklepy", "a": "y"},
        {"q": "b_tový úřad", "a": "y"},
        {"q": "l_čené střevíce", "a": "í"},
        {"q": "chutná zmrzl_na", "a": "i"},
        {"q": "rozb_té kolo", "a": "i"},
        {"q": "b_t dlužen", "a": "ý"},
        {"q": "bal_ček karet", "a": "í"},
        {"q": "pl_tký talíř", "a": "y"},
        {"q": "oml_t kameny", "a": "í"},
        {"q": "nal_t vodu", "a": "í"},
        {"q": "zajíc kl_čkuje", "a": "y"},
        {"q": "skl_čený", "a": "í"},
        {"q": "nab_dka práce", "a": "í"},
        {"q": "přib_la skobu", "a": "i"},
        {"q": "ab_s zavolal", "a": "y"},
        {"q": "l_tkový sval", "a": "ý"},
        {"q": "b_lí", "a": "ý"},
        {"q": "děl_t se", "a": "i"},
        {"q": "odb_la půlnoc", "a": "i"}
      ]
    }
  ]
};

// Registrace do globálního seznamu (Moderní varianta)
if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🧪 Mix Vyjm. slova B, L",
        subject: "cestina",
        data: DATA_VYJMENOVANA_BL_MIX
    });
}