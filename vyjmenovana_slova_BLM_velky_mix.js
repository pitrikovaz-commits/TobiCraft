const DATA_VYJMENOVANA_BLM = {
  "id": "cz_vyjm_blm_mix",
  "levels": [
    {
      "id": "cz_vyjm_blm_mix_1",
      "name": "Mix B-L-M (Vlna 1)",
      "questions": [
        {"q": "vybírat mý_tné", "a": "ý"},
        {"q": "posilovat lý_tka", "a": "ý"},
        {"q": "rady odmí_tal", "a": "í"},
        {"q": "smý_k na náledí", "a": "y"},
        {"q": "hlemý_ždí tempo", "a": "ý"},
        {"q": "oplý_vá vtipem", "a": "ý"},
        {"q": "můj pl_šák", "a": "y"},
        {"q": "nedob_tný hrad", "a": "y"},
        {"q": "lí_že zmrzlinu", "a": "í"},
        {"q": "náb_tková stěna", "a": "y"}
      ]
    }
  ]
};

if (typeof SEZNAM_UCIVA !== 'undefined') {
    SEZNAM_UCIVA.soubory.push({
        nazev: "🧪 Mix B-L-M",
        subject: "cestina",
        data: DATA_VYJMENOVANA_BLM
    });
}