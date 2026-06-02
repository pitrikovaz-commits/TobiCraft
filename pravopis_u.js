const DATA_PRAVOPIS_U = {
  "id": "cz_pravopis_u",
  "levels": [
    {
      "id": "cz_u_mix",
      "name": "Psaní u/ú/ů",
      "questions": [
        {"q": "_častník soutěže", "a": "Ú"},
        {"q": "_točit na branku", "a": "Ú"},
        {"q": "dom_ů", "a": "ů"},
        {"q": "bl_za", "a": "u"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🔤 Pravopis U",
        subject: "cestina",
        data: DATA_PRAVOPIS_U
    });
}