const DATA_VYJMENOVANA_M = {
  "id": "cz_vyjm_m",
  "levels": [
    {
      "id": "cz_vyjm_m_zaklad",
      "name": "Vyjmenovaná slova po M",
      "questions": [
        {"q": "důmyslný vynález", "a": "y"},
        {"q": "zmizel nám z očí", "a": "i"},
        {"q": "tablety do myčky", "a": "y"},
        {"q": "úplný nesmysl", "a": "y"},
        {"q": "dívčí umývárna", "a": "y"},
        {"q": "je zamyšlený", "a": "y"},
        {"q": "nad hlemýžděm", "a": "ý"},
        {"q": "vymýtit plevel", "a": "ý"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🐭 Vyjmenovaná slova M",
        subject: "cestina",
        data: DATA_VYJMENOVANA_M
    });
}