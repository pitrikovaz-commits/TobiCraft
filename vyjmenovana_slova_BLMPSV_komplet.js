const DATA_VYJMENOVANA_KOMPLET = {
  "id": "cz_vyjm_komplet",
  "levels": [
    {
      "name": "Všechna vyjmenovaná slova",
      "questions": [
        {"q": "lehké živob_tí", "a": "y"},
        {"q": "trhá b_lí (plevel)", "a": "ý"},
        {"q": "b_ložravá ještěrka", "a": "ý"},
        {"q": "v_skající děti", "a": "ý"},
        {"q": "v_ru tance", "a": "í"},
        {"q": "v_ří prach", "a": "í"},
        {"q": "os_vat pole", "a": "í"},
        {"q": "m_stní v_bor", "a": "ý"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "👑 KOMPLET Vyjm. slova",
        subject: "cestina",
        data: DATA_VYJMENOVANA_KOMPLET
    });
}