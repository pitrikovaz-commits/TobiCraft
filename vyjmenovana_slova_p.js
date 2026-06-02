const DATA_VYJMENOVANA_P = {
  "id": "cz_vyjm_p",
  "levels": [
    {
      "id": "cz_vyjm_p_zaklad",
      "name": "Vyjmenovaná slova po P",
      "questions": [
        {"q": "py_šný jako páv", "a": "y"},
        {"q": "py_tel mouky", "a": "y"},
        {"q": "nafoukl se pý_chou", "a": "ý"},
        {"q": "py_tlovací linka", "a": "y"},
        {"q": "třpy_tivý kámen", "a": "y"},
        {"q": "netopý_ří křídlo", "a": "ý"},
        {"q": "slepičí kopy_to", "a": "y"},
        {"q": "pý_řit se (červenat)", "a": "ý"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "📦 Vyjmenovaná slova P",
        subject: "cestina",
        data: DATA_VYJMENOVANA_P
    });
}