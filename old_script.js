/**
 * TOBIHO MINECRAFT MATIKA - CORE SCRIPT (Finální propojená verze)
 */

// POZNÁMKA: TOBI_QUESTS musí být definováno v jiném souboru nebo zde, 
// aby hra věděla, co je aktuální quest.
const mcRecipes = {
    /**
     * vybavení
     */
    'crafting_table': { ingredients: { wood: 4 }, name: "Crafting Table", icon: "📦" },
    'wood_sword': { ingredients: { wood: 2, stick: 1 }, name: "Dřevěný meč", icon: "⚔️" }, // Opravena chybějící čárka
    'furnace': { ingredients: { stone: 8 }, name: "Pec", icon: "🔥" },
    'bed': { ingredients: { wool: 3, wood: 3 }, name: "Postel", icon: "🛏️" },
    /**
     * meče
     */
    'wooden_sword': { ingredients: { wood: 2, stick: 1 }, name: "Dřevěný meč", icon: "⚔️" }, 
    'stone_sword': { ingredients: { stone: 2, stick: 1 }, name: "Kamenný meč", icon: "⚔️" },
    'copper_sword': { ingredients: { "copper ingot": 2, stick: 1 }, name: "Měděný meč", icon: "⚔️" },
    'iron_sword': { ingredients: { "iron ingot": 2, stick: 1 }, name: "Železný meč", icon: "⚔️" },
    'golden_sword': { ingredients: { "golden ingot": 2, stick: 1 }, name: "Zlatý meč", icon: "⚔️" },
    'diamond_sword': { ingredients: { diamond: 2, stick: 1 }, name: "Diamantový meč", icon: "⚔️" }, 
    /**
     * krumpáče
     */
    'wooden_pickaxe': { ingredients: { wood: 3, stick: 2 }, name: "Dřevěný krumpáč", icon: "⚔️" },
    'stone_pickaxe': { ingredients: { stone: 3, stick: 2 }, name: "Kamenný krumpáč", icon: "⚔️" },
    'iron_pickaxe': { ingredients: { "iron ingot": 3, stick: 2 }, name: "Železný krumpáč", icon: "⚔️" },
    'copper_pickaxe': { ingredients: { "copper ingot": 3, stick: 2 }, name: "Měděný krumpáč", icon: "⚔️" },
    'golden_pickaxe': { ingredients: { "gold ingot": 3, stick: 2 }, name: "Zlatý krumpáč", icon: "⚔️" },
    'diamond_pickaxe': { ingredients: { diamond: 3, stick: 2 }, name: "Diamantový krumpáč", icon: "⚔️" },
    /**
     * sekery
     */
    'wooden_axe': { ingredients: { wood: 3, stick: 2 }, name: "Dřevěná sekyra", icon: "⚔️" }, 
    'stone_axe': { ingredients: { stone: 3, stick: 2 }, name: "Kamenná sekyra", icon: "⚔️" },
    'copper_axe': { ingredients: { "copper ingot": 3, stick: 2 }, name: "Měděná sekyra", icon: "⚔️" },
    'iron_axe': { ingredients: { "iron ingot": 3, stick: 2 }, name: "Železná sekyra", icon: "⚔️" },
    'golden_axe': { ingredients: { "golden ingot": 3, stick: 2 }, name: "Zlatá sekyra", icon: "⚔️" },
    'diamond_axe': { ingredients: { diamond: 3, stick: 2 }, name: "Diamantová sekyra", icon: "⚔️" },

    /**
     * motyky
     */
    'wooden_hoe': { ingredients: { wood: 2, stick: 2 }, name: "Dřevěná motyka", icon: "⚔️" }, 
    'stone_hoe': { ingredients: { stone: 2, stick: 2 }, name: "Kamenná motyka", icon: "⚔️" },
    'copper_hoe': { ingredients: { "copper ingot": 2, stick: 2 }, name: "Měděná motyka", icon: "⚔️" },
    'iron_hoe': { ingredients: { "iron ingot": 2, stick: 2 }, name: "Železná motyka", icon: "⚔️" },
    'golden_hoe': { ingredients: { "golden ingot": 2, stick: 2 }, name: "Zlatá motyka", icon: "⚔️" },
    'diamond_hoe': { ingredients: { diamond: 2, stick: 2 }, name: "Diamantová motyka", icon: "⚔️" },

    /**
     * armor
     */
    'leather_chestplate': { ingredients: { leather: 8 }, name: "Kožený chestplate", icon: "⚔️" },
    'leather_helmet': { ingredients: { leather: 5 }, name: "Kožená helma", icon: "⚔️" }, // Opraven překlep "leathe"
    'leather_boots': { ingredients: { leather: 4 }, name: "Kožené boty", icon: "⚔️" },
    'leather_leggins': { ingredients: { leather: 7 }, name: "Kožené kalhoty", icon: "⚔️" },

    'copper_chestplate': { ingredients: { "copper ingot": 8 }, name: "Měděný chestplate", icon: "⚔️" },
    'copper_helmet': { ingredients: { "copper ingot": 5 }, name: "Měděná helma", icon: "⚔️" },
    'copper_boots': { ingredients: { "copper ingot": 4 }, name: "Měděné boty", icon: "⚔️" },
    'copper_leggins': { ingredients: { "copper ingot": 7 }, name: "Měděné kalhoty", icon: "⚔️" },

    'iron_chestplate': { ingredients: { "iron ingot": 8 }, name: "Železný chestplate", icon: "⚔️" },
    'iron_helmet': { ingredients: { "iron ingot": 5 }, name: "Železná helma", icon: "⚔️" },
    'iron_boots': { ingredients: { "iron ingot": 4 }, name: "Železné boty", icon: "⚔️" },
    'iron_leggins': { ingredients: { "iron ingot": 7 }, name: "Železné kalhoty", icon: "⚔️" },

    'golden_chestplate': { ingredients: { "gold ingot": 8 }, name: "Zlatý chestplate", icon: "⚔️" },
    'golden_helmet': { ingredients: { "gold ingot": 5 }, name: "Zlatá helma", icon: "⚔️" },
    'golden_boots': { ingredients: { "gold ingot": 4 }, name: "Zlaté boty", icon: "⚔️" },
    'golden_leggins': { ingredients: { "gold ingot": 7 }, name: "Zlaté kalhoty", icon: "⚔️" },

    'diamond_chestplate': { ingredients: { diamond: 8 }, name: "Diamantový chestplate", icon: "⚔️" }, // Opraveno "diamonts"
    'diamond_helmet': { ingredients: { diamond: 5 }, name: "Diamantová helma", icon: "⚔️" },
    'diamond_boots': { ingredients: { diamond: 4 }, name: "Diamantové boty", icon: "⚔️" },
    'diamond_leggins': { ingredients: { diamond: 7 }, name: "Diamantové kalhoty", icon: "⚔️" },

    'chest': { ingredients: { "oak planks": 8 }, name: "Chest", icon: "⚔️" }, // Opraveno "oat"
    'ladder': { ingredients: { stick: 7 }, name: "Ladder", icon: "⚔️" }, // Opraveno "sticks" a jméno
    'oak fence': { ingredients: { "oak planks": 4, stick: 2 }, name: "Oak Fence", icon: "⚔️" },

    'torch': { ingredients: { coal: 1, stick: 1 }, name: "Torch", icon: "⚔️" }
};

const game = {
    xp: parseInt(localStorage.getItem('mc_math_xp')) || 0,
    lives: 3,
    level: 1,
    mode: '',
    correctAnswer: '',
    currentActiveQuestion: null,
    currentQuestIdx: parseInt(localStorage.getItem('mc_math_quest_idx')) || 0,
    
    inventory: JSON.parse(localStorage.getItem('mc_math_inventory')) || { 
        wood: 0, stone: 0, coal: 0, iron: 0, gold: 0, diamond: 0, copper: 0,
        stick: 0, paper: 0, gunpowder: 0, leather: 0, wool: 0,
        wooden_pickaxe: 0, stone_pickaxe: 0, iron_pickaxe: 0,
        wooden_sword: 0, stone_sword: 0,
        crafting_table: 0, furnace: 0, bed: 0
    },

    questionsUntilNight: 10,
    hasWeapon: false,
    creeperTimer: null,
    isCreeperActive: false,
    isAnimating: false,
    curriculum: [], 
    currentLevelIdx: 0,
    currentTopicIdx: 0,
    missionQueue: [],
    stats: JSON.parse(localStorage.getItem('mc_math_stats')) || { 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 },

    init() {
        try {
            const display = document.getElementById('display-area');
            if (typeof SEZNAM_UCIVA !== 'undefined' && SEZNAM_UCIVA.soubory) {
                this.renderMenu(SEZNAM_UCIVA.soubory);
            } else {
                console.error('Data SEZNAM_UCIVA nebyla nalezena!');
                if (display) {
                    display.innerHTML = `<div style="color: #FF5555; font-size: 1.2rem;">CHYBA: Data nebyla nalezena.</div>`;
                }
            }
            this.updateStatsDashboard();
            this.updateHUD();
            this.updateInventoryUI();
        } catch (err) { console.error("Kritická chyba:", err); }
    },

    renderMenu(seznam) {
        const menuArea = document.getElementById('screen-menu');
        if (!menuArea) return;
        menuArea.innerHTML = '<h1 class="logo">MINECRAFT MATIKA</h1>';
        const btnMatika = document.createElement('button');
        btnMatika.className = "mc-btn";
        btnMatika.innerText = "📐 MATEMATIKA";
        btnMatika.onclick = () => this.renderSubMenu(seznam, "matematika");
        const btnCestina = document.createElement('button');
        btnCestina.className = "mc-btn";
        btnCestina.innerText = "📖 ČEŠTINA";
        btnCestina.onclick = () => this.renderSubMenu(seznam, "cestina");
        menuArea.appendChild(btnMatika);
        menuArea.appendChild(btnCestina);
    },

    renderSubMenu(seznam, vybranySubject) {
        const menuArea = document.getElementById('screen-menu');
        menuArea.innerHTML = `<h1 class="logo">${vybranySubject.toUpperCase()}</h1>`;
        const filtrace = seznam.filter(s => s.subject === vybranySubject);
        filtrace.forEach(tema => {
            const btn = document.createElement('button');
            btn.className = "mc-btn";
            btn.innerText = tema.nazev;
            btn.onclick = () => {
                this.currentTopicIdx = SEZNAM_UCIVA.soubory.indexOf(tema);
                this.curriculum = tema.data.levels;
                this.currentLevelIdx = 0;
                this.start(vybranySubject);
            };
            menuArea.appendChild(btn);
        });
        const btnBack = document.createElement('button');
        btnBack.className = "mc-btn";
        btnBack.style.marginTop = "30px";
        btnBack.style.background = "#555";
        btnBack.innerText = "⬅ ZPĚT";
        btnBack.onclick = () => this.renderMenu(seznam);
        menuArea.appendChild(btnBack);
    },

    prepareMission() {
        const levelData = this.curriculum[this.currentLevelIdx];
        if (!levelData || !levelData.questions) return;
        let dostpuneOtazky = [...levelData.questions].sort(() => 0.5 - Math.random());
        this.missionQueue = dostpuneOtazky.slice(0, 10);
    },

    start(selectedSubject) {
        this.lives = 3;
        this.mode = selectedSubject;
        this.currentLevelIdx = 0;
        this.prepareMission();
        document.getElementById('screen-menu').classList.add('hidden');
        document.getElementById('screen-game').classList.remove('hidden');
        this.clearSlots();
        this.updateHUD();
        this.generateQuestion();
    },

    generateQuestion() {
        if (this.isAnimating) return;
        const display = document.getElementById('display-area');
        const inter = document.getElementById('interaction-area');
        if (this.missionQueue.length === 0) {
            this.showWinScreen();
            return;
        }
        const qData = this.missionQueue.shift();
        this.currentActiveQuestion = qData;
        this.correctAnswer = qData.a;
        inter.innerHTML = '';
        display.classList.remove('creeper-mode');
        this.isCreeperActive = false;
        if (this.creeperTimer) clearTimeout(this.creeperTimer);
        if (Math.random() < 0.15) this.triggerCreeper();
        if (qData.type === "rozklad") {
            display.innerHTML = `<div style="font-size: 1.5rem; margin-bottom: 10px;">${qData.q_text}</div>`;
            inter.innerHTML = `
                <div class="rozklad-container">
                    <input type="number" id="ans1" class="mc-input-small" placeholder="10s">
                    <span class="rozklad-symbol">+</span>
                    <input type="number" id="ans2" class="mc-input-small" placeholder="1s">
                    <span class="rozklad-symbol">=</span>
                    <input type="number" id="ans3" class="mc-input-small" placeholder="?">
                    <br>
                    <button class="mc-btn" style="margin-top: 15px;" onclick="game.checkRozklad()">OK</button>
                </div>
            `;
            document.getElementById('ans1').focus();
        } else {
            display.innerText = qData.q;
            inter.innerHTML = `
                <input type="text" id="math-input" placeholder="Odpověď..." autocomplete="off">
                <button class="mc-btn" style="width:100px; margin-left:10px;" onclick="game.check()">OK</button>
            `;
            const input = document.getElementById('math-input');
            input.focus();
            input.onkeypress = (e) => { if (e.key === 'Enter') this.check(); };
        }
    },

    checkRozklad() {
        const a1 = document.getElementById('ans1').value.trim();
        const a2 = document.getElementById('ans2').value.trim();
        const a3 = document.getElementById('ans3').value.trim();
        const correct = this.currentActiveQuestion.a;
        if (a1 === correct[0] && a2 === correct[1] && a3 === correct[2]) {
            this.handleSuccess();
        } else {
            this.handleFailure();
        }
    },

    check() {
        const resInput = document.getElementById('math-input');
        if (!resInput) return;
        const userAns = resInput.value.trim();
        if (userAns.toUpperCase() === this.correctAnswer.toString().toUpperCase()) {
            this.handleSuccess();
        } else {
            this.handleFailure();
        }
    },

    handleSuccess() {
        if (this.creeperTimer) clearTimeout(this.creeperTimer);
        this.xp += (this.isCreeperActive ? 50 : 25);
        if (this.mode === 'matematika') {
            this.addItem();
        } else {
            this.inventory.paper += 1;
        }
        this.saveProgress();
        this.updateHUD();
        this.updateInventoryUI();
        this.generateQuestion();
    },

    handleFailure() {
        this.lives--;
        this.updateHUD();
        if (this.lives <= 0) {
            alert("KONEC HRY! Creeper vyhrál.");
            location.reload();
        } else {
            alert("ŠPATNĚ! Zkus to znovu.");
        }
    },

    addItem() {
        if (typeof TOBI_QUESTS === 'undefined') return;
        const quest = TOBI_QUESTS[this.currentQuestIdx];
        if (!quest) return;
        this.inventory[quest.item]++;
        const slots = document.querySelectorAll('.slot');
        for (let slot of slots) {
            if (slot.innerText === "") {
                slot.innerText = quest.icon;
                break;
            }
        }
        if (this.inventory[quest.item] >= quest.target) {
            this.completeQuest();
        }
    },

    completeQuest() {
        this.isAnimating = true;
        const quest = TOBI_QUESTS[this.currentQuestIdx];
        this.showCraftingAnimation(quest.icon);
        setTimeout(() => {
            alert(`📜 TOBIHO DENÍK:\n\n${quest.msg}`);
            this.currentQuestIdx++;
            if (this.currentQuestIdx >= TOBI_QUESTS.length) this.currentQuestIdx = TOBI_QUESTS.length - 1;
            this.clearSlots();
            this.saveProgress();
            this.isAnimating = false;
        }, 2500); 
    },

    updateInventoryUI() {
        const resources = ['wood', 'stone', 'coal', 'iron', 'diamond', 'paper', 'gunpowder', 'stick', 'leather'];
        resources.forEach(res => {
            const el = document.getElementById(`inv-${res}`);
            if (el) el.innerText = this.inventory[res] || 0;
        });
    },

    triggerCreeper() {
        this.isCreeperActive = true;
        document.getElementById('display-area').classList.add('creeper-mode');
        const label = document.getElementById('quest-label');
        if(label) label.innerText = "⚠️ POZOR: CREEPER SYČÍ!";
        this.creeperTimer = setTimeout(() => {
            if (this.isCreeperActive) this.explodeCreeper();
        }, 15000);
    },

    explodeCreeper() {
        document.getElementById('screen-game').classList.add('explosion-flash');
        this.lives--;
        this.updateHUD();
        setTimeout(() => {
            document.getElementById('screen-game').classList.remove('explosion-flash');
            alert("BOOOOM!");
            this.generateQuestion();
        }, 500);
    },

    showWinScreen() {
        const display = document.getElementById('display-area');
        const inter = document.getElementById('interaction-area');
        display.innerHTML = `<h2 style="color: #55FF55;">MISE SPLNĚNA! 🏆</h2>`;
        inter.innerHTML = `<button class="mc-btn" onclick="location.reload()">DO MENU</button>`;
    },

    showCraftingAnimation(itemIcon) {
        const display = document.getElementById('display-area');
        const craftDiv = document.createElement('div');
        craftDiv.className = "crafting-animation";
        craftDiv.innerHTML = `<div class="hammer">🔨</div><div class="result-item">${itemIcon}</div>`;
        display.appendChild(craftDiv);
        setTimeout(() => craftDiv.remove(), 2500);
    },

    clearSlots() { document.querySelectorAll('.slot').forEach(s => s.innerText = ""); },

    saveProgress() {
        localStorage.setItem('mc_math_xp', this.xp);
        localStorage.setItem('mc_math_quest_idx', this.currentQuestIdx);
        localStorage.setItem('mc_math_inventory', JSON.stringify(this.inventory));
        this.updateStatsDashboard();
    },

    updateStatsDashboard() {
        const container = document.getElementById('stats-container');
        if (container) container.innerHTML = `<div class="stat-box">CELKOVÉ XP: ${this.xp}</div>`;
    },

    updateHUD() {
        const xpCount = document.getElementById('xp-counter');
        const hpBar = document.getElementById('hp-bar');
        const questLabel = document.getElementById('quest-label');
        if (xpCount) xpCount.innerText = `XP: ${this.xp}`;
        if (hpBar) hpBar.innerText = "❤️".repeat(Math.max(0, this.lives));
        if (questLabel && !this.isCreeperActive && typeof TOBI_QUESTS !== 'undefined') {
            const quest = TOBI_QUESTS[this.currentQuestIdx];
            if (quest) {
                questLabel.innerText = `ÚKOL: ${quest.title} (${this.inventory[quest.item]}/${quest.target})`;
            }
        }
    }
};

// DOPLNĚNÁ LOGIKA CRAFTINGU
game.craft = function(recipeKey) {
    const recipe = mcRecipes[recipeKey];
    if (!recipe) return;

    let canCraft = true;
    for (let [ing, count] of Object.entries(recipe.ingredients)) {
        if ((this.inventory[ing] || 0) < count) {
            canCraft = false;
            break;
        }
    }

    if (canCraft) {
        for (let [ing, count] of Object.entries(recipe.ingredients)) {
            this.inventory[ing] -= count;
        }

        if (this.inventory.hasOwnProperty(recipeKey)) {
            this.inventory[recipeKey] = 1;
        }

        if (recipeKey === 'crafting_table') {
            this.currentQuestIdx = 1; 
            alert("📦 Vytvořil jsi pracovní stůl! Teď můžeš vyrábět nástroje a těžit kámen.");
        } 
        else if (recipeKey === 'furnace') {
            this.currentQuestIdx = 2; 
            alert("🔥 Pec stojí! Teď můžeš tavit rudy.");
        }
        else if (recipeKey.includes('sword')) {
            this.hasWeapon = true;
            alert(`⚔️ Vyrobil jsi ${recipe.name}! Monstra se tě teď budou bát.`);
        }
        else if (recipeKey.includes('pickaxe')) {
            alert(`⛏️ Máš ${recipe.name}! Teď vytěžíš i tvrdší materiály.`);
        }

        this.showCraftingAnimation(recipe.icon);
        this.updateInventoryUI();
        this.updateHUD();
        this.saveProgress();
    } else {
        alert("❌ Chybí ti suroviny na tento recept!");
    }
};

window.onload = () => game.init();