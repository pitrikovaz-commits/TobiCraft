/**
 * TOBIHO MINECRAFT EDU - ENGINE S PŘÍBĚHOVOU LINKOU
 */

// 1. DEFINICE RECEPTŮ A TECHNOLOGICKÉHO STROMU
const mcRecipes = {
    'crafting_table': { ingredients: { wood: 4 }, name: "Crafting Table", icon: "📦" },
    'stick': { ingredients: { wood: 2 }, name: "Tyčky", icon: "🥢" },
    'furnace': { ingredients: { stone: 8 }, name: "Pec", icon: "🔥" },
    'wooden_pickaxe': { ingredients: { wood: 3, stick: 2 }, name: "Dřevěný krumpáč", icon: "⛏️" },
    'stone_pickaxe': { ingredients: { stone: 3, stick: 2 }, name: "Kamenný krumpáč", icon: "⛏️" },
    'iron_pickaxe': { ingredients: { "iron ingot": 3, stick: 2 }, name: "Železný krumpáč", icon: "⛏️" },
    'diamond_pickaxe': { ingredients: { diamond: 3, stick: 2 }, name: "Diamantový krumpáč", icon: "⛏️" },
    'wooden_sword': { ingredients: { wood: 2, stick: 1 }, name: "Dřevěný meč", icon: "⚔️" },
    'stone_sword': { ingredients: { stone: 2, stick: 1 }, name: "Kamenný meč", icon: "⚔️" },
    'iron_sword': { ingredients: { "iron ingot": 2, stick: 1 }, name: "Železný meč", icon: "⚔️" },
    'diamond_sword': { ingredients: { diamond: 2, stick: 1 }, name: "Diamantový meč", icon: "⚔️" },
    'iron_chestplate': { ingredients: { "iron ingot": 8 }, name: "Železný chestplate", icon: "👕" },
    'tnt': { ingredients: { gunpowder: 3, paper: 2 }, name: "TNT", icon: "💣" }
};

// 2. GLOBÁLNÍ DEFINICE PŘÍBĚHU (Kompatibilní s matikou i češtinou)
const TOBI_STORY = [
    { id: 0, matematika: "Tobi, Tvá cesta začíná těžbou prvních surovin. Pojď si spočítat, kolik jich potřebuješ.", cestina: "Tobi, Tvá cesta začíná těžbou prvních surovin. Pojď si sepsat, co všechno potřebuješ." },
    { id: 1, vseobecne: "Výborně, povedlo se Ti vytěžit suroviny na Tvůj crafting table. Hurá do prvního craftění!" },
    { id: 2, vseobecne: "Skvělé, díky své píli jsi vycraftil svůj kamenný krumpáč. Můžeš konečně těžit uhlí a zapálit si pec." },
    { id: 3, vseobecne: "Hmm, to pečené maso je ale dobrota. Tvůj hunger padá dolů a sytost narůstá. Nyní máš dost síly bojovat s moby." },
    { id: 4, vseobecne: "Blíží se tma. Potřebuješ postel, abys nezůstal napospas mobům. Ostříhej si ovečku, ať máš vlnu." },
    { id: 5, vseobecne: "Už Ti zase začíná kručet v žaludku. Co tak začít farmařit? Jako odměnu se Ti craftí kamenná motyka." },
    { id: 6, matematika: "Ve Tvém inventáři se to jen hemží. Máš 12 sticků, 20 kamenů, 14 uhlí a 13 dubových prken. Kolik předmětů máš v inventáři celkem?", cestina: "Ve Tvém inventáři se to jen hemží surovinami. Je čas uspořádat si truhly.", specialQ: { q: "Máš 12 sticků, 20 kamenů, 14 uhlí a 13 dubových prken. Kolik předmětů máš celkem?", a: "59" } },
    { id: 7, vseobecne: "Tři Creepříci se Ti uhnízdili v domečku. Zvládneš je vyhnat pochodněmi?" },
    { id: 8, matematika: "Vida, Creepříky jsi vyhnal, teď už si staví své vlastní domečky. Kolik cihel bude potřebovat Třesky vypálit z jílu, když jich potřebuje 60 krát 4?", cestina: "Vida, Creepříky jsi vyhnal, teď už si staví své vlastní domečky.", specialQ: { q: "Kolik cihel potřebuje Třesky vypálit z jílu, když jich potřebuje 60 krát 4?", a: "240" } },
    { id: 9, vseobecne: "Ještě železné dveře a Creepříci jsou v bezpečí. Pomoz jim získat železné ingoty." },
    { id: 10, vseobecne: "Výborně! Vytěžil jsi 74 železných ingotů. Konečně získáváš železný krumpáč." },
    { id: 11, vseobecne: "Hranaté slunce už zapadá za obzor. Honem se schovej, ať Tě nepřepadnou zombíci." },
    { id: 12, vseobecne: "Tvůj kožený armor už Ti k obraně nestačí. Železná helma, kalhoty, chestplate a boty Ti pomohou k menší zranitelnosti vůči mobům." },
    { id: 13, vseobecne: "Už máš jen 3 hungery. Rychle si upeč maso. Ovečka je přímo před Tebou." },
    { id: 14, vseobecne: "Nepřátelští mobové se spawnují. Raději se přesuň do vesnice, kde je spousta užitečných předmětů, postele a golem." },
    { id: 15, vseobecne: "Dokázal jsi to! Dorazil jsi do první vesnice. Vesničané po Tobě zvědavě pokukují." },
    { id: 16, matematika: "Golem celou noc bojoval s nepřátelskými moby. Zjisti množství poražených mobů přes šifru:\n3+2=lucerna, lucerna+2=skeleton, 9-skeleton=kovadlina, kovadlina-lucerna=creeper, skeleton-creeper=zombie. Součet skeleton+creeper+zombie = ?", cestina: "Golem celou noc bojoval s nepřátelskými moby a dostal pořádně zabrat. Pomůžeš mu se opravit pomocí železných ingotů?", specialQ: { q: "Vylušti šifru golema: skeleton + creeper + zombie = ?", a: "17" } },
    { id: 17, matematika: "Tvůj železný golem dostal pořádně zabrat. Pomůžeš mu se opravit pomocí železných ingotů?", cestina: "Vesničané ti děkují za záchranu golema. Atmosféra vzkvétá." },
    { id: 18, vseobecne: "Pozor! Málem tě zasáhnul šíp. Setmělo se a kostlivci už se na tebe řítí." },
    { id: 19, vseobecne: "Vydal ses do divočiny, ale obklopili tě plenitelé. Porazíš je? Na to potřebuješ pořádný meč." },
    { id: 20, vseobecne: "Skvělé. Ze dvou železných ingotů a klacíku sis vycraftil železný meč. Plenitelé are poraženi." },
    { id: 21, vseobecne: "Povedlo se ti najít truhlu zbrojíře. Otevři ji." },
    { id: 22, vseobecne: "Teda, je tady okouzlený železný meč!" },
    { id: 23, matematika: "Tvůj diamantový meč už porazil 289 plíživců. Kolik jich ještě porazí, když vydrží až na 520 creeperů?", cestina: "Tvůj meč silně září magickou energií. Cítíš se neporazitelný.", specialQ: { q: "Kolik plíživců meč ještě porazí (do 520, když už porazil 289)?", a: "231" } },
    { id: 24, vseobecne: "Plenitelé se rozhodli podniknout nájezdy na vesnici. Musíš je porazit." },
    { id: 25, vseobecne: "Jeden z plenitelů je přímo před Tebou. Braň se štítem a útoč na něj mečem." },
    { id: 26, vseobecne: "Pozor, zasáhnul tě šíp z kuše plenitele přímo do zad." },
    { id: 27, vseobecne: "Plenitel je poražen. Upustil lahvičku. A ty se z ní napiješ." },
    { id: 28, vseobecne: "Tu túúú! Slyšíš zvuk trubky a kolem Tebe se zvedají částice. Špatné znamení je trpká chuť nápoje." },
    { id: 29, matematika: "Vypočítej tento příklad a zjistíš, čím toto špatné znamení zahnat: 100 - 30 - 20 = ?", cestina: "Vylušti tuto hádanku a zjistíš, čím toto špatné znamení zahnat: Je to bílé, dává to kráva a léčí to efekty. Co to je?", specialQ: { q: "Zadej lék (pro matiku výsledek příkladu, pro češtinu název malými písmeny):", a: "50" } },
    { id: 30, vseobecne: "Výborně! Ten tajný recept je mléko. Rychle najdi krávu a podoj ji." },
    { id: 31, vseobecne: "Ubráníš vesnici? Plenitelé se dostali mezi vesničany. Zařídíš, aby vesničané mohli bezpečně uprchnout?" },
    { id: 32, matematika: "Vydal ses do temného lesa hledat rozsáhlé sídlo Illeagerů. Začni počítat stromy v násobcích." }
];

const game = {
    // Stav hry
    xp: parseInt(localStorage.getItem('mc_math_xp')) || 0,
    lives: 5,
    mode: '', 
    correctAnswer: '',
    activeRecipeKey: localStorage.getItem('mc_active_recipe') || 'crafting_table',
    
    // Index příběhu (globální proměnná provázející hru)
    storyIdx: parseInt(localStorage.getItem('mc_story_idx')) || 0,
    
    // Otázky z vybrané kapitoly a sledování aktivního souboru
    currentQuestions: [],
    currentActiveFile: null,
    questionIndex: 0,
    showingStory: false,

    inventory: JSON.parse(localStorage.getItem('mc_math_inventory')) || { 
        wood: 0, stone: 0, coal: 0, "iron ingot": 0, "gold ingot": 0, 
        diamond: 0, "copper ingot": 0, stick: 0, paper: 0, leather: 0, 
        gunpowder: 0, wool: 0,
        has_crafting_table: false,
        best_pickaxe: 'none' 
    },

    init() {
        this.updateHUD();
        this.updateInventoryUI();
        this.updateProgressBar();
        
        if (typeof SEZNAM_UCIVA !== 'undefined' && SEZNAM_UCIVA.soubory) {
            this.renderMenu(SEZNAM_UCIVA.soubory);
        }
    },

    // 1. ÚPRAVA ÚVODNÍHO MENU (Tlačítka Matematika a Čeština)
    renderMenu(seznam) {
        // Schováme inventář v menu podle třídy, aby nezavazel úkolům
        const inventar = document.querySelector('.inventory-grid');
        if (inventar) {
            inventar.style.setProperty('display', 'none', 'important');
        }

        const menuArea = document.getElementById('screen-menu');
        if (!menuArea) return;
        
        menuArea.innerHTML = `
            <h1 class="logo">TOBICRAFT</h1>
            
            <p class="subtitle" style="text-align: center; color: #aaa; font-family: 'VT323', monospace; font-size: 1.8rem; margin-bottom: 15px; text-shadow: 1px 1px #000;">
                Co se dnes chceš naučit craftit?
            </p>

            <div class="menu-buttons" style="display: flex; flex-direction: row; justify-content: center; align-items: center; gap: 20px; width: 100%; margin-bottom: 25px;">
                <button class="mc-btn btn-mat" id="btn-mat">📐 MATEMATIKA</button>
                <button class="mc-btn btn-ces" id="btn-ces">📖 ČEŠTINA</button>
            </div>
            
            <div id="level-selection" class="hidden" 
                 style="margin-top: 15px; background: rgba(0,0,0,0.75); padding: 15px; border: 4px solid #373737; border-radius: 4px; width: 90%; max-width: 920px; margin-left: auto; margin-right: auto; box-sizing: border-box;">
            </div>
        `;

        document.getElementById('btn-mat').onclick = () => this.showLevelSelect('matematika');
        document.getElementById('btn-ces').onclick = () => this.showLevelSelect('cestina');
    },

    // 2. ÚPRAVA VÝBĚRU KAPITOL (Zarovnání do herní mřížky a oprava vzhledu tlačítka)
    showLevelSelect(subject) {
        this.mode = subject;
        const container = document.getElementById('level-selection');
        if (!container) return;

        container.classList.remove('hidden');
        
        container.innerHTML = `
            <h3 style="color: #FFAA00; font-size: 2rem; text-shadow: 2px 2px #000; margin-top: 0; margin-bottom: 20px;">
                ⛏️ VYBER SI ÚKOL:
            </h3>
            <div id="levels-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 10px; width: 100%;">
            </div>
        `;

        const grid = document.getElementById('levels-grid');
        const filtrace = SEZNAM_UCIVA.soubory.filter(s => s.subject === subject);
        
        filtrace.forEach((soubor) => {
            const btn = document.createElement('button');
            btn.className = "mc-btn"; 
            
            btn.style.width = "100%";
            btn.style.margin = "0";
            btn.style.padding = "10px 15px";
            btn.style.fontSize = "1.5rem"; 
            
            const icon = subject === 'matematika' ? "⚔️ " : "📜 ";
            btn.innerText = icon + soubor.nazev;
            
            btn.onclick = () => {
                this.startChapter(soubor);
            };
            grid.appendChild(btn);
        });
    },

    startChapter(souborUciva) {
        const inventar = document.querySelector('.inventory-grid');
        if (inventar) {
            inventar.style.setProperty('display', 'flex', 'important'); 
        }

        // Uložíme si kompletní objekt cvičení pro pozdější navigaci
        this.currentActiveFile = souborUciva;

        // Načteme otázky z vybrané kapitoly do našeho běžícího balíčku
        this.currentQuestions = [...souborUciva.data.levels[0].questions];
        this.questionIndex = 0;
        this.showingStory = true; 

        document.getElementById('screen-menu').classList.add('hidden');
        document.getElementById('screen-game').classList.remove('hidden');
        
        this.displayStoryArc();
    },

    // VYKRESLENÍ PŘÍBĚHU JAKO MEZIKROKU (Kontextová proměnná)
    displayStoryArc() {
        const display = document.getElementById('display-area');
        const interaction = document.getElementById('interaction-area');
        
        const story = TOBI_STORY[this.storyIdx] || { vseobecne: "Tvá cesta pokračuje dál do neznáma..." };
        let text = story.vseobecne || (this.mode === 'matematika' ? story.matematika : story.cestina);

        display.innerHTML = `
            <div class="story-box" style="padding: 15px; border: 3px solid #ffaa00; background: rgba(0,0,0,0.4); border-radius:5px;">
                <h2 style="color: #ffaa00; margin-top:0;">📜 KRONIKA DOBRODRUŽSTVÍ (Fáze ${this.storyIdx})</h2>
                <p style="font-size: 1.25rem; line-height: 1.5; color: #fff;">${text}</p>
            </div>
        `;

        interaction.innerHTML = `
            <button class="mc-btn" id="start-quest-btn">ROZUMÍM, JÍT NA ÚKOLY ➔</button>
        `;

        document.getElementById('start-quest-btn').onclick = () => {
            this.showingStory = false;
            this.generateQuestion();
        };
    },

    generateQuestion() {
        const display = document.getElementById('display-area');
        const interaction = document.getElementById('interaction-area');
        
        let activeQuestion = null;
        const story = TOBI_STORY[this.storyIdx];

        // 1. KONTROLA: Speciální příběhové otázky
        if (story && story.specialQ && this.currentQuestions && this.currentQuestions.length > 0) {
            if (this.storyIdx === 29 && this.mode === 'cestina') {
                activeQuestion = { q: story.cestina, a: "mléko" };
            } else if (this.mode === 'matematika' || story.vseobecne) {
                activeQuestion = story.specialQ;
            }
        }

        // 2. KONTROLA: Konec kapitoly
        if (!activeQuestion && (!this.currentQuestions || this.currentQuestions.length === 0)) {
            this.storyIdx = Math.min(TOBI_STORY.length - 1, this.storyIdx + 1);
            localStorage.setItem('mc_story_idx', this.storyIdx);
            this.saveProgress();
            this.displayChapterComplete(); 
            return;
        }

        if (!activeQuestion) {
            activeQuestion = this.currentQuestions[0];
        }

        // Uložení správné odpovědi (může to být řetězec nebo pole dvou odpovědí)
        if (Array.isArray(activeQuestion.a)) {
            this.correctAnswer = activeQuestion.a.map(ans => ans.toString().toLowerCase().trim());
        } else {
            this.correctAnswer = activeQuestion.a.toString().toLowerCase().trim();
        }
        
        display.innerText = activeQuestion.q;

        // Vykreslení formuláře podle toho, jestli chceme 1 nebo 2 odpovědi
        if (Array.isArray(this.correctAnswer)) {
            // DETEKCE DVOU POLÍČEK (Pro zkoušky správnosti)
            interaction.innerHTML = `
                <div class="math-layout" style="flex-direction: column; gap: 10px;">
                    <div style="display: flex; gap: 15px; width: 100%;">
                        <input type="number" id="math-input-1" placeholder="1. Výsledek příkladu" autocomplete="off" style="width: 50%;">
                        <input type="number" id="math-input-2" placeholder="2. Chybějící číslo zkoušky" autocomplete="off" style="width: 50%;">
                    </div>
                    <button class="mc-btn-ok" id="ok-btn" style="width: 100%;">OK</button>
                </div>
            `;
            const input1 = document.getElementById('math-input-1');
            input1.focus();
            
            // Reakce na Enter přejde na druhé políčko nebo odešle
            input1.onkeydown = (e) => { if (e.key === 'Enter') document.getElementById('math-input-2').focus(); };
            document.getElementById('math-input-2').onkeydown = (e) => { if (e.key === 'Enter') this.checkAnswer(); };
        } else {
            // KLASICKÉ JEDNO POLÍČKO
            const placeholderText = (this.mode === 'cestina') ? "Zadej doplňující písmena..." : "Napiš výsledek příkladu...";
            const isNumber = this.mode === 'matematika' && activeQuestion.a !== "mléko" && !isNaN(activeQuestion.a);
            const inputType = isNumber ? 'number' : 'text';

            interaction.innerHTML = `
                <div class="math-layout">
                    <input type="${inputType}" id="math-input" placeholder="${placeholderText}" autocomplete="off">
                    <button class="mc-btn-ok" id="ok-btn">OK</button>
                </div>
            `;
            const input = document.getElementById('math-input');
            input.focus();
            input.onkeydown = (e) => { if (e.key === 'Enter') this.checkAnswer(); };
        }

        document.getElementById('ok-btn').onclick = () => this.checkAnswer();
    },

    checkAnswer() {
        // 1. SCÉNÁŘ: Vyhodnocení pro DVĚ políčka
        if (Array.isArray(this.correctAnswer)) {
            const input1 = document.getElementById('math-input-1');
            const input2 = document.getElementById('math-input-2');
            if (!input1 || !input2) return;

            const ans1 = input1.value.trim().toLowerCase();
            const ans2 = input2.value.trim().toLowerCase();

            if (ans1 === "" || ans2 === "") {
                if (ans1 === "") input1.style.border = "4px solid #FFAA00";
                if (ans2 === "") input2.style.border = "4px solid #FFAA00";
                setTimeout(() => {
                    input1.style.border = "4px solid #8b8b8b";
                    input2.style.border = "4px solid #8b8b8b";
                }, 1200);
                return;
            }

            if (ans1 === this.correctAnswer[0] && ans2 === this.correctAnswer[1]) {
                this.handleSuccess();
            } else {
                // Označíme červeně to pole, které bylo špatně
                if (ans1 !== this.correctAnswer[0]) input1.style.border = "4px solid #FF5555";
                if (ans2 !== this.correctAnswer[1]) input2.style.border = "4px solid #FF5555";
                
                // Spustíme standardní penalizaci
                this.lives--;
                this.updateHUD();
                
                if (this.currentQuestions && this.currentQuestions.length > 0) {
                    const failedQuestion = this.currentQuestions.shift(); 
                    this.currentQuestions.push(failedQuestion);           
                }

                if (this.lives <= 0) {
                    alert("Moby tě přemohli! Zkus to znovu. ❤️");
                    location.reload();
                    return;
                }
                setTimeout(() => this.generateQuestion(), 1200);
            }
        } 
        // 2. SCÉNÁŘ: Klasické vyhodnocení pro JEDNO políčko
        else {
            const input = document.getElementById('math-input');
            if (!input) return;

            const userAns = input.value.trim().toLowerCase();

            if (userAns === "") {
                input.style.border = "4px solid #FFAA00";
                setTimeout(() => input.style.border = "4px solid #8b8b8b", 1200);
                return; 
            }

            if (userAns === this.correctAnswer) {
                this.handleSuccess();
            } else {
                this.handleFailure(input);
            }
        }
    },
    handleSuccess() {
        this.xp += 25;

        // Odstraníme úspěšně vyřešenou otázku zepředu balíčku
        if (this.currentQuestions && this.currentQuestions.length > 0) {
            this.currentQuestions.shift();
        }

        this.addItem(); // Spustí létající animaci předmětu
        this.saveProgress();
        this.updateHUD();

        document.getElementById('display-area').innerText = "VÝBORNĚ! 🎉";
        
        // Počkáme 1.2 vteřiny, než doletí item do hotbaru, a vygenerujeme další otázku
        setTimeout(() => this.generateQuestion(), 1200); 
    },

    handleFailure(input) {
        this.lives--;
        this.updateHUD();
        
        // Pokud hrajeme běžný balíček, vezmeme chybnou otázku zepředu a hodíme ji na konec
        if (this.currentQuestions && this.currentQuestions.length > 0) {
            const failedQuestion = this.currentQuestions.shift(); 
            this.currentQuestions.push(failedQuestion);           
        }

        input.style.border = "4px solid #FF5555"; // Červená barva
        input.value = "";
        input.focus();
        
        // Kontrola životů
        if (this.lives <= 0) {
            alert("Moby tě přemohli! Zkus to znovu. ❤️");
            location.reload();
            return;
        }

        setTimeout(() => this.generateQuestion(), 1000);
    },

    displayChapterComplete() {
        const display = document.getElementById('display-area');
        const interaction = document.getElementById('interaction-area');
        
        // Zjistíme název aktuálního cvičení
        const currentTitle = this.currentActiveFile ? this.currentActiveFile.nazev : "Cvičení";
        
        // Najdeme pozici současného souboru v globálním seznamu učiva pro daný předmět
        const filtrSeznamu = SEZNAM_UCIVA.soubory.filter(s => s.subject === this.mode);
        const currentIndex = filtrSeznamu.findIndex(s => s.nazev === currentTitle);
        
        // Zjistíme, zda v seznamu existuje další kapitola
        const nextChapter = filtrSeznamu[currentIndex + 1];

        // Vykreslení velké grafické pochvaly
        display.innerHTML = `
            <div class="story-box" style="padding: 20px; border: 4px dashed #55FF55; background: rgba(0,0,0,0.6); border-radius: 5px; text-align: center;">
                <h1 style="color: #55FF55; font-size: 2.5rem; margin-top: 0; text-shadow: 2px 2px #000;">🏆 KAPITOLA DOKONČENA!</h1>
                <p style="font-size: 1.5rem; color: #fff; line-height: 1.6;">
                    Skvělá práce, Tobi! Úspěšně jsi dokončil cvičení:<br>
                    <strong style="color: #FFAA00; font-size: 1.8rem;">${currentTitle}</strong>
                </p>
                <p style="color: #aaa; font-size: 1.2rem;">Tvoje herní fáze příběhu postoupila na úroveň ${this.storyIdx}!</p>
            </div>
        `;

        // Příprava tlačítek
        let buttonsHTML = `
            <div style="display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 500px; margin: 0 auto;">
                <button class="mc-btn" id="retry-chapter-btn" style="background: #5c5c5c; border-color: #3d3d3d;">🔄 Zopakovat si to znovu</button>
        `;

        if (nextChapter) {
            buttonsHTML += `
                <button class="mc-btn" id="next-chapter-btn" style="background: #3f7614; border-color: #224d08;">➔ Pokročit na: ${nextChapter.nazev}</button>
            `;
        } else {
            buttonsHTML += `
                <button class="mc-btn" id="next-chapter-btn" style="background: #aa0000; border-color: #550000;">🏠 Návrat do hlavního menu</button>
            `;
        }

        buttonsHTML += `</div>`;
        interaction.innerHTML = buttonsHTML;

        // Nastavení akcí pro kliknutí
        document.getElementById('retry-chapter-btn').onclick = () => {
            if (this.currentActiveFile) {
                this.startChapter(this.currentActiveFile);
            } else {
                location.reload();
            }
        };

        document.getElementById('next-chapter-btn').onclick = () => {
            if (nextChapter) {
                this.startChapter(nextChapter);
            } else {
                location.reload();
            }
        };
    },

// CHYTRÝ LOOT PODLE AKTUÁLNÍHO POKROKU V PŘÍBĚHU
    addItem() {
        let reward = "wood"; 

        if (this.mode === 'matematika') {
            // Rozdělení odměn podle fází příběhu (storyIdx)
            if (this.storyIdx <= 2) {
                // Začátek hry: hlavně dřevo a občas kámen
                reward = Math.random() > 0.3 ? "wood" : "stone";
            } else if (this.storyIdx <= 7) {
                // Fáze kolem pečení a stavby: dřevo, tyčky, hodně kamene
                const pool = ["wood", "stick", "stone", "stone"];
                reward = pool[Math.floor(Math.random() * pool.length)];
            } else if (this.storyIdx <= 15) {
                // Fáze s detektivy a železem: kámen, tyčky a železo
                const pool = ["stone", "stick", "iron ingot", "iron ingot"];
                reward = pool[Math.floor(Math.random() * pool.length)];
            } else {
                // Pozdní fáze (vesnice, nájezdy): železo a vzácné diamanty
                const pool = ["iron ingot", "iron ingot", "diamond", "stick"];
                reward = pool[Math.floor(Math.random() * pool.length)];
            }
        } else if (this.mode === 'cestina') {
            // Pro češtinu zachováme dropy pro moby a knihy
            const extra = ["paper", "gunpowder", "leather", "wool"];
            reward = extra[Math.floor(Math.random() * extra.length)];
        }

        // Přičtení suroviny do inventáře
        this.inventory[reward] = (this.inventory[reward] || 0) + 1;
        
        // Spuštění animace letícího předmětu
        this.animateItemToInventory(reward);
    },

    animateItemToInventory(itemKey) {
        const itemImages = {
            'wood': 'wood.png',
            'stone': 'stone.png',
            'iron ingot': 'iron_ingot.png',
            'diamond': 'diamond.webp',
            'stick': 'stick.webp',
            'paper': 'paper.webp',
            'leather': 'leather.png',
            'gunpowder': 'gunpowder.png',
            'wool': 'wool.png'
        };

        const imageFile = itemImages[itemKey] || 'chest.png';

        const flyingElement = document.createElement('div');
        flyingElement.className = 'flying-item-container';

        const img = document.createElement('img');
        img.src = imageFile; 
        img.alt = itemKey;
        img.className = 'flying-item-image';

        flyingElement.appendChild(img);
        document.body.appendChild(flyingElement);

        setTimeout(() => {
            flyingElement.remove(); 
            
            this.updateInventoryUI();
            this.updateProgressBar();
            
            const safeId = `inv-${itemKey.replace(/\s+/g, '-')}`;
            const invSlot = document.getElementById(safeId);
            if (invSlot) {
                const parentBox = invSlot.parentElement;
                if (parentBox) {
                    parentBox.style.background = '#ffaa00';
                    setTimeout(() => parentBox.style.background = '', 300);
                }
            }
        }, 1100);
    },

    // CRAFTING
    craft(recipeKey) {
        if (recipeKey) this.activeRecipeKey = recipeKey;
        const recipe = mcRecipes[this.activeRecipeKey];
        if (!recipe) return;

        let canCraft = true;
        for (let [ing, count] of Object.entries(recipe.ingredients)) {
            if ((this.inventory[ing] || 0) < count) canCraft = false;
        }

        if (canCraft) {
            for (let [ing, count] of Object.entries(recipe.ingredients)) {
                this.inventory[ing] -= count;
            }

            if (this.activeRecipeKey === 'crafting_table') this.inventory.has_crafting_table = true;
            if (this.activeRecipeKey.includes('pickaxe')) {
                this.inventory.best_pickaxe = this.activeRecipeKey.split('_')[0];
            }

            alert(`🎉 Úspěšně vycraftěno: ${recipe.name}!`);
            this.saveProgress();
            this.updateInventoryUI();
            this.updateProgressBar();
        } else {
            alert(`❌ Chybí suroviny na výrobu: ${recipe.name}!`);
        }
    },

    updateProgressBar() {
        const recipe = mcRecipes[this.activeRecipeKey];
        const fill = document.getElementById('crafting-progress-fill');
        const text = document.getElementById('progress-text');
        if (!fill || !recipe) return;

        let totalNeeded = 0;
        let totalHave = 0;
        for (let [ing, count] of Object.entries(recipe.ingredients)) {
            totalNeeded += count;
            totalHave += Math.min(this.inventory[ing] || 0, count);
        }

        const pct = Math.floor((totalHave / totalNeeded) * 100) || 0;
        fill.style.width = pct + "%";
        if (text) text.innerText = `${recipe.name}: ${pct}%`;
        fill.style.background = pct === 100 ? "#ffaa00" : "#3f7614";
    },

    updateInventoryUI() {
        for (let [item, count] of Object.entries(this.inventory)) {
            const safeId = `inv-${item.replace(/\s+/g, '-')}`;
            const el = document.getElementById(safeId);
            if (el) el.innerText = count;
        }
    },

    updateHUD() {
        document.getElementById('xp-counter').innerText = `XP: ${this.xp}`;
        
        const hpBar = document.getElementById('hp-bar');
        if (hpBar) {
            hpBar.innerHTML = "";
            const currentLives = Math.max(0, this.lives);
            
            for (let i = 0; i < currentLives; i++) {
                const heartImg = document.createElement('img');
                heartImg.src = 'heart.png'; 
                heartImg.alt = 'Srdíčko';
                heartImg.className = 'hud-heart'; 
                
                hpBar.appendChild(heartImg);
            }
        }
    },

    saveProgress() {
        localStorage.setItem('mc_math_xp', this.xp);
        localStorage.setItem('mc_math_inventory', JSON.stringify(this.inventory));
        localStorage.setItem('mc_active_recipe', this.activeRecipeKey);
    }
};

window.onload = () => game.init();