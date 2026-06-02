const DATA_VYJMENOVANA_Z = {
  "id": "cz_vyjm_z",
  "levels": [
    {
      "id": "cz_vyjm_z_zaklad",
      "name": "Vyjmenovaná slova po Z",
      "questions": [
        {"q": "brz_ přijde", "a": "y"},
        {"q": "mlsný jaz_k", "a": "y"},
        {"q": "naz_váme se", "a": "ý"},
        {"q": "vyz_vat", "a": "ý"},
        {"q": "brz_čko", "a": "i"},
        {"q": "jaz_kověda", "a": "y"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "👅 Vyjmenovaná slova Z",
        subject: "cestina",
        data: DATA_VYJMENOVANA_Z
    });
}