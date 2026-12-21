
"use strict";

// ==========================================
// 1. БЕТТЕР АРАСЫНДА АУЫСУ
// ==========================================

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const target = document.getElementById(pageId);

    if (target) {
        target.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.addEventListener("click", function(event) {
    const button = event.target.closest("[data-page]");

    if (button) {
        showPage(button.dataset.page);
    }
});


// ==========================================
// 2. ЕРТЕГІЛЕР БАЗАСЫ
// ==========================================

const tales = [
    {
        id: 1,
        title: "Бауырсақ",
        image: "images/bauyrsak.png",
        audio: [
    "audio/bauyrsak-1.mp3",
    "audio/bauyrsak-2.mp3",
    "audio/bauyrsak-3.mp3",
    "audio/bauyrsak-4.mp3"
],
        age: "3–6 жас",

        text: `Ерте, ерте, ертеде бір кішкентай ауылда ата мен әже өмір сүріпті. Бір күні ата әжесіне:
— Әже, маған дәмді бауырсақ пісіріп берші, — депті.
Әже қойманың түбін қағып, аздап ұн жинапты. Оған қаймақ, май, жұмыртқа қосып, қамыр илепті. Қамырды дөңгелектеп, қызарғанша майға пісіріпті.
Сөйтіп, әдемі, домалақ, хош иісті бауырсақ дайын болыпты.
Әже бауырсақты суысын деп терезенің алдына қойыпты. Ал бауырсақ терезеде жатып-жатып, бір кезде домалап түсіпті. Есіктен шығып, жолға қарай домалай жөнеліпті.
Домалап келе жатса, алдынан қоян кездесіпті.

— Сәлем, бауырсақ! Қайда барасың? — деп сұрапты қоян.
— Мен ата мен әжеден қашып келемін. Қазір саған ән айтып беремін, — депті бауырсақ.
Бауырсақ әнін айтып, қояннан қашып кетіпті.
Әрі қарай домалап келе жатса, алдынан қасқыр шығыпты.
— Бауырсақ, бауырсақ! Мен сені жеймін! — депті қасқыр.
— Мені жемеші! Мен саған ән айтып берейін, — депті бауырсақ.
Бауырсақ әнін айтып, қасқырдан да құтылыпты.
Біраздан соң алдынан үлкен аю кездесіпті.
— Бауырсақ, менің қарным ашты. Сені жеймін! — депті аю.
— Мені жемеші, аю! Мен саған ән айтып берейін, — депті бауырсақ.

Бауырсақ әнін айтып, домалап кете беріпті.
Көп ұзамай алдынан қу түлкі шығыпты.
— Сәлеметсің бе, бауырсақ! Қандай әдемі екенсің! — депті түлкі.
— Сәлем, түлкі! — депті бауырсақ.
— Сенің ән айтатыныңды естідім. Маған да ән айтып берші, — депті түлкі.
Бауырсақ қуанып, әнін айтыпты.

— Дауысың қандай әдемі! Бірақ менің құлағым нашар естиді. Жақынырақ келіп айтшы, — депті түлкі.
Бауырсақ түлкінің тұмсығына жақындап, әнін қайта айтыпты.
— Әніңді анық ести алмадым. Тіліме шығып айтшы, — депті түлкі.
Бауырсақ түлкінің тіліне шығып ән айта бергенде, түлкі оны әп-сәтте жұтып қойыпты.
Осылайша бауырсақтың саяхаты аяқталыпты.`
    },

    {
        id: 2,
        title: "Мақта қыз бен мысық",
        image: "images/makta-kyz.png",
        audio: [
    "audio/makta-kyz-1.mp3",
    "audio/makta-kyz-2.mp3",
    "audio/makta-kyz-3.mp3",
    "audio/makta-kyz-4.mp3"
],
        age: "3–6 жас",

        text: `Ерте, ерте, ертеде Мақта қыз деген кішкентай қыз болыпты. Оның сүйкімді мысығы бар екен. Екеуі бір үйде бірге өмір сүріпті.
        Бір күні Мақта қыз үй жинап жүріп, бір уыс мейіз тауып алыпты.
— Мысығым, бері кел! Мейіз жейміз! — деп шақырыпты.
Бірақ мысық келмепті. Ол үйдің бір бұрышында ұйықтап жатыпты.
Мақта қыз мейізді өзі жеп қойыпты.
Біраздан кейін мысық оянып, тамақ іздепті. Асүйге келіп, қатықты көріпті. Қатықты жалап-жалап, тауысып қойыпты.
Мақта қыз мұны көріп:

— Мысығым, сен менің қатығымды неге ішіп қойдың? — деп ренжіпті.
Мысық үндемепті.
— Қатығымды қайтарып бермесең, құйрығыңды бермеймін! — депті Мақта қыз.
Мысық құйрығын сұрап, жолға шығыпты.
Алдымен сиырға барып:
— Сиыр, сиыр, маған сүт берші. Сүтті Мақта қызға апарып, қатық жасатамын. Қатықты берсем, ол құйрығымды қайтарады, — депті.
— Мен шөлдеп тұрмын. Маған су әкеліп берсең, сүт беремін, — депті сиыр.
Мысық су іздеп құдыққа барыпты.

— Құдық, құдық, маған су берші. Суды сиырға апарамын, сиыр маған сүт береді, — депті.
— Менің шелегім жоқ. Маған шелек әкелсең, су беремін, — депті құдық.
Мысық ұстаға барыпты.
— Ұста, ұста, маған шелек жасап берші. Шелекті құдыққа апарамын, құдық су береді, — депті.
— Маған ағаш керек. Ағаш әкелсең, шелек жасап беремін, — депті ұста.
Мысық ағашқа барып:
— Ағаш, ағаш, маған бұтақ берші. Бұтақты ұстаға апарамын, ол шелек жасайды, — депті.
— Менің жапырақтарымды суарып, күтіп-баптасаң, саған бұтақ беремін, — депті ағаш.

Мысық су іздеп, құдыққа барып су алып, ағашты суарыпты. Ағаш оған бұтақ беріпті.
Мысық бұтақты ұстаға апарыпты. Ұста шелек жасап беріпті.
Мысық шелекті құдыққа апарып, су алыпты. Суды сиырға жеткізіпті. Сиыр мысыққа сүт беріпті.
Мысық сүтті Мақта қызға әкеліпті. Мақта қыз сүттен қатық жасап, мысыққа беріпті.
— Рақмет, мысығым! Енді құйрығыңды қайтарамын, — депті Мақта қыз.
Мысық қатесін түсініп:
— Кешірші, Мақта қыз! Енді рұқсатсыз тамақ ішпеймін, — депті.
Сөйтіп, екеуі татуласып, бірге өмір сүріпті.`
    },

    {
        id: 3,
        title: "Алдар көсе мен сараң бай",
        image: "images/aldar-kose.png",
        audio: [
    "audio/aldar-kose-1.mp3",
    "audio/aldar-kose-2.mp3",
    "audio/aldar-kose-3.mp3",
    "audio/aldar-kose-4.mp3"
],
        age: "4–6 жас",

        text: `Ерте заманда Алдар көсе деген тапқыр, ақылды адам өмір сүріпті. Ол кедей болса да, көңілді жүретін, ешкімге жамандық жасамайтын жан екен.
Бір күні Алдар көсе бір ауылға келіпті. Сол ауылда өте сараң бай тұрады екен. Байдың малы көп, үйі үлкен болыпты. Бірақ ол ешкімге көмектеспейді екен.
Алдар көсе байдың үйіне келіп:
— Ассалаумағалейкүм, байеке! Жол жүріп келемін. Бір кесе тамақ берсеңіз, — депті.
Бай қабағын түйіп:

— Менің үйімде тегін тамақ жоқ! — деп жауап беріпті.
Алдар көсе үндемей, ойланып қалыпты.
— Байеке, мен сізге бір қызық көрсетейін. Менің қалтамда сиқырлы қазан бар. Ол аз ғана азықтан көп тамақ пісіреді, — депті.
Бай қызығып кетіпті.
— Рас па? Қане, көрсетші! — депті.

Алдар көсе кішкентай қазанын алып шығыпты.
— Бұл қазанға ет, сәбіз, картоп және аздап күріш салсаңыз, дәмді ас дайын болады. Бірақ оның дәмді болуы үшін үйдегі бар азықты қосу керек, — депті.
Бай дереу ет, сәбіз, картоп әкеліпті. Алдар көсе бәрін қазанға салып, ас әзірлей бастапты.
Тамақтың хош иісі бүкіл үйге тарапты.
— Байеке, тамақ дайын! Енді бірге отырып жейік, — депті Алдар көсе.

Бай тамақтан дәм татып көріпті. Ас өте дәмді екен.
— Мына қазаның шынымен сиқырлы екен! — деп таңғалыпты.
Алдар көсе күліп:
— Қазан сиқырлы емес, байеке. Дәмді асты азық пен еңбек дайындайды. Ал бөлісіп жеген ас одан да тәтті болады, — депті.
Бай ойланып қалыпты. Ол өзінің сараңдығын түсініп, ауылдағы адамдарға тамақ таратып беріпті.
Алдар көсе ауыл адамдарының қуанышына риза болып, жолын жалғастырыпты.`
    },

    {
        id: 4,
        title: "Түлкі мен тырна",
        image: "images/tulki-tyrna.png",
        audio: [
    "audio/tulki-tyrna-1.mp3",
    "audio/tulki-tyrna-2.mp3",
    "audio/tulki-tyrna-3.mp3",
    "audio/tulki-tyrna-4.mp3"
],
        age: "4–6 жас",

        text: `Ерте, ерте, ертеде түлкі мен тырна дос болыпты.
Бір күні түлкі тырнаны қонаққа шақырыпты.
— Қымбатты тырна, бүгін менің үйіме қонаққа кел. Саған дәмді тамақ дайындаймын, — депті түлкі.
Тырна қуанып:
— Рақмет, түлкі! Міндетті түрде барамын, — депті.
Тырна белгіленген күні түлкінің үйіне келіпті.

Түлкі ботқа пісіріп, оны жалпақ табаққа жайып салыпты.
— Кел, тырна, тамақтан! — депті.
Тырна ұзын тұмсығымен жалпақ табақтағы ботқаны жей алмапты. Ал түлкі ботқаны жалап-жалап, түгел жеп қойыпты.
— Тамақ ұнады ма? — деп сұрапты түлкі.
— Рақмет, түлкі. Бірақ мен тамақ жей алмадым, — депті тырна.
Тырна ренжісе де, сыр бермепті.

Бірнеше күннен кейін тырна түлкіні қонаққа шақырыпты.
— Түлкі, бүгін менің үйіме кел. Мен де саған дәмді тамақ дайындаймын, — депті.
Түлкі қуанып:
— Әрине, келемін! — депті.
Тырна ботқа дайындап, оны аузы тар, мойны ұзын құмыраға құйып қойыпты.
Түлкі келгенде:
— Қош келдің, түлкі! Тамақтан! — депті тырна.
Тырна ұзын тұмсығын құмыраға салып, ботқаны жей бастапты. Ал түлкі құмыраның ішіндегі ботқаға жете алмапты.

Түлкі құмыраны айналып көріпті, басын салып көріпті, бірақ ештеңе жей алмапты.
— Тырна, менің қарным ашты. Тамақты жей алмай отырмын, — депті түлкі.
Сонда тырна:
Түлкі, сен мені қонаққа шақырғанда, мен де тамақ жей алмаған едім. Қонаққа келген адамға ыңғайлы жағдай жасау керек, — депті.
Түлкі өзінің қателігін түсініп:
— Кешірші, тырна! Мен енді ешкімді ренжітпеймін. Қонақты құрметтеуді үйрендім, — депті.
Содан кейін түлкі мен тырна бір-бірін сыйлап, тату дос болыпты.`
    }
];


// ==========================================
// 3. ЕРТЕГІЛЕРДІ КАРТОЧКАЛАРҒА ШЫҒАРУ
// ==========================================

const taleList = document.getElementById("tale-list");

function renderTales() {
    if (!taleList) return;

    taleList.innerHTML = tales.map(tale => `
        <article class="tale-card">
            <img src="${tale.image}" alt="${tale.title}">
            <h3>${tale.title}</h3>
            <p>${tale.age}</p>

            <button class="main-btn"
                onclick="openTale(${tale.id})">
                Ертегіні ашу
            </button>
        </article>
    `).join("");
}


// ==========================================
// 4. ЕРТЕГІНІ АШУ
// ==========================================

 
// ==========================================
// 4. ЕРТЕГІНІ ОҚУ БӨЛІМІ
// ==========================================

let currentTale = null;
let currentTalePages = [];
let currentTalePage = 0;

 

function openTale(id) {
    const tale = tales.find(
        item => Number(item.id) === Number(id)
    );

    if (!tale) return;

    currentTale = tale;
    currentTalePage = 0;

    if (Array.isArray(tale.pages)) {
        currentTalePages = tale.pages;
    } else {
        const parts = tale.text
            .trim()
            .split(/\n\s*\n/)
            .filter(Boolean);

        currentTalePages = Array.from(
            { length: 4 },
            (_, i) => {
                const start = Math.floor(
                    i * parts.length / 4
                );

                const end = Math.floor(
                    (i + 1) * parts.length / 4
                );

                return parts.slice(start, end).join("\n\n");
            }
        );
    }

    renderTalePage();
    showPage("reader");
}



// ЕРТЕГІНІҢ ӘР БЕТІН КӨРСЕТУ

function renderTalePage() {
    if (!currentTale) return;

    const content = document.getElementById("tale-content");

    if (!content) return;

    const totalPages = currentTalePages.length;
    const pageText = currentTalePages[currentTalePage];
    const progress = ((currentTalePage + 1) / totalPages) * 100;

    content.innerHTML = `
        <div class="reader-heading">
            <div>
                <span class="reader-label">ERTEGI AI • ИНТЕРАКТИВТІ КІТАП</span>
                <h2>${currentTale.title}</h2>
            </div>

            <span class="page-counter">
                ${currentTalePage + 1} / ${totalPages} бет
            </span>
        </div>

        <div class="reader-progress">
            <div style="width: ${progress}%"></div>
        </div>

        <div class="reader-layout">

            <div class="reader-illustration">
                <img
                    src="${currentTale.image}"
                    alt="${currentTale.title}"
                    class="reader-image"
                >
                <div class="illustration-caption">
                    ${currentTale.title}
                </div>
            </div>

            <div class="reader-panel">
                <span class="section-label">
                    ${currentTalePage + 1}-бөлім. ${currentTale.title}
                </span>

                <p class="tale-text">${pageText}</p>

                <div class="reader-dots">
                    ${currentTalePages.map((page, index) => `
                        <span class="reader-dot ${index === currentTalePage ? "active" : ""}"></span>
                    `).join("")}
                </div>
            </div>

        </div>

        <div class="reader-controls">

            <button
                class="reader-nav-btn"
                onclick="changeTalePage(-1)"
                ${currentTalePage === 0 ? "disabled" : ""}
            >
                ← Алдыңғы бет
            </button>

            ${
                currentTalePage < totalPages - 1
                ? `
                    <button
                        class="reader-next-btn"
                        onclick="changeTalePage(1)"
                    >
                        Келесі бет →
                    </button>
                `
                : `
                    <button
                        class="reader-next-btn"
                        onclick="completeTale(${currentTale.id})"
                    >
                        ⭐ Ертегіні аяқтау
                    </button>
                `
            }

        </div>

        <div class="reader-audio">
            <h3>🎧 Ертегіні тыңда</h3>

            ${(() => {
    const audioSrc = Array.isArray(currentTale.audio)
        ? currentTale.audio[currentTalePage]
        : currentTale.audio;

    return audioSrc
        ? `<audio controls preload="none" src="${audioSrc}"></audio>`
        : `<p>🎧 Аудио әзірге қолжетімді емес.</p>`;
})()}
        </div>

        <button class="back-btn" onclick="showPage('tales')">
            ← Ертегілерге оралу
        </button>
    `;
}


// АЛДЫҢҒЫ / КЕЛЕСІ БЕТКЕ ӨТУ

function changeTalePage(direction) {
    const nextPage = currentTalePage + direction;

    if (nextPage < 0 || nextPage >= currentTalePages.length) {
        return;
    }

    currentTalePage = nextPage;
    renderTalePage();
}



// ==========================================
// 5. ОҚЫЛҒАН ЕРТЕГІЛЕРДІ САҚТАУ
// ==========================================

let completedTales = [];

try {
    completedTales = JSON.parse(
        localStorage.getItem("ertegiCompleted") || "[]"
    );

    if (!Array.isArray(completedTales)) {
        completedTales = [];
    }
} catch (error) {
    completedTales = [];
}

function completeTale(id) {
    if (!completedTales.includes(id)) {
        completedTales.push(id);

        try {
            localStorage.setItem(
                "ertegiCompleted",
                JSON.stringify(completedTales)
            );
        } catch (error) {
            console.warn("Жетістікті сақтау мүмкін болмады.");
        }
    }

    renderAchievements();
    showPage("achievements");
}


// ==========================================
// 6. ЖЕТІСТІКТЕР БӨЛІМІ
// ==========================================


// ==========================================
// ⭐ ERTEGI AI — ДЕМО ЖЕТІСТІКТЕР ЖҮЙЕСІ
// ==========================================

let correctGameAnswers = Number(
    localStorage.getItem("ertegiCorrectAnswers") || 0
);


function renderAchievements() {
    const achievementContent =
        document.getElementById("achievement-content");

    if (!achievementContent) return;

    // БАЛАНЫҢ ЕСІМІ
    const childName =
        localStorage.getItem("ertegiChildName") || "";

    const completed = tales.filter(tale =>
        completedTales.includes(tale.id)
    );

    // ЖАЛПЫ ҰПАЙ
    const totalPoints =
        completedTales.length * 10 +
        correctGameAnswers * 5;

    // МАРАПАТТАР
    const awards = [
        {
            icon: "📖",
            title: "Алғашқы ертегі",
            description: "Бір ертегіні толық оқы",
            unlocked: completedTales.length >= 1
        },
        {
            icon: "🌟",
            title: "Білімпаз",
            description: "5 ертегіні толық оқы",
            unlocked: completedTales.length >= 5
        },
        {
            icon: "🏆",
            title: "Үздік оқырман",
            description: "10 ертегіні толық оқы",
            unlocked: completedTales.length >= 10
        },
        {
            icon: "🎓",
            title: "Ертегі білгірі",
            description: "5 дұрыс жауап бер",
            unlocked: correctGameAnswers >= 5
        }
    ];

    const unlockedAwards = awards.filter(
        award => award.unlocked
    ).length;

    // ДЕМО РЕЙТИНГ
    const demoRanking = [
        { name: "Айару", points: 180, avatar: "👧" },
        { name: "Әли", points: 150, avatar: "👦" },
        { name: "Аяла", points: 120, avatar: "👧" },
        { name: "Нұрәлі", points: 100, avatar: "👦" },
        { name: "Медина", points: 80, avatar: "👧" }
    ];

    const ranking = [
        ...demoRanking,
        {
            name: childName || "Менің нәтижем",
            points: totalPoints,
            avatar: "⭐",
            isMe: true
        }
    ].sort((a, b) => b.points - a.points);

    const myPosition = ranking.findIndex(
        person => person.isMe
    ) + 1;

    // БЕТТІ ШЫҒАРУ
    achievementContent.innerHTML = `
        <div class="achievement-dashboard">

            <div class="achievement-heading">
                <span>✨ ERTEGI AI</span>
                <h2>Менің жетістіктерім</h2>
                <p>Әр ертегі — жаңа білім, әр ойын — жаңа жеңіс!</p>

                <div class="child-name-box">
                    ${
                        childName
                        ? `
                            <h3>Сәлем, ${childName}! 👋</h3>
                            <p>Ертегілер әлеміне қош келдің!</p>
                            <button id="change-child-name">
                                Есімді өзгерту
                            </button>
                        `
                        : `
                            <h3>🌟 Есімің кім?</h3>
                            <p>Өз есіміңді немесе лақап атыңды жаз!</p>
                            <input
                                type="text"
                                id="child-name-input"
                                placeholder="Есіміңді жаз..."
                                maxlength="20"
                            >
                            <button id="save-child-name">
                                Сақтау
                            </button>
                        `
                    }
                </div>
            </div>

            <div class="achievement-stats">

                <div class="achievement-stat">
                    <span>⭐</span>
                    <strong>${totalPoints}</strong>
                    <p>Жалпы ұпай</p>
                </div>

                <div class="achievement-stat">
                    <span>📚</span>
                    <strong>${completedTales.length}</strong>
                    <p>Оқылған ертегі</p>
                </div>

                <div class="achievement-stat">
                    <span>🎯</span>
                    <strong>${correctGameAnswers}</strong>
                    <p>Дұрыс жауап</p>
                </div>

                <div class="achievement-stat">
                    <span>🏅</span>
                    <strong>${unlockedAwards}</strong>
                    <p>Марапат</p>
                </div>

            </div>

            <div class="achievement-section">
                <h3>🏅 Менің марапаттарым</h3>

                <div class="awards-grid">
                    ${awards.map(award => `
                        <div class="award-card ${award.unlocked ? "unlocked" : "locked"}">
                            <span class="award-icon">
                                ${award.unlocked ? award.icon : "🔒"}
                            </span>

                            <strong>${award.title}</strong>
                            <p>${award.description}</p>

                            <small>
                                ${award.unlocked ? "Алынды!" : "Әлі алынбады"}
                            </small>
                        </div>
                    `).join("")}
                </div>
            </div>

            <div class="achievement-section">
                <h3>🇰🇿 Қазақстан бойынша рейтинг</h3>

                <p class="ranking-note">
                    Демо рейтинг — нақты пайдаланушылардың нәтижесі емес.
                </p>

                <div class="ranking-list">
                    ${ranking.map((person, index) => `
                        <div class="ranking-item ${person.isMe ? "my-ranking" : ""}">

                            <span class="ranking-number">
                                ${index === 0 ? "🥇" :
                                  index === 1 ? "🥈" :
                                  index === 2 ? "🥉" : index + 1}
                            </span>

                            <span class="ranking-avatar">
                                ${person.avatar}
                            </span>

                            <strong>
                                ${person.name}
                                ${person.isMe ? "(Сен)" : ""}
                            </strong>

                            <span class="ranking-points">
                                ${person.points} ⭐
                            </span>

                        </div>
                    `).join("")}
                </div>

                <p class="my-position">
                    Сенің демо рейтингіңдегі орның: ${myPosition}
                </p>
            </div>

            <div class="achievement-section">
                <h3>📖 Оқылған ертегілер</h3>

                <div class="completed-tales">
                    ${
                        completed.length
                        ? completed.map(tale => `
                            <div class="completed-tale">
                                <span>✅</span>
                                <strong>${tale.title}</strong>
                                <span>+10 ⭐</span>
                            </div>
                        `).join("")
                        : "<p>Әзірге ертегі оқылған жоқ. Алғашқы ертегіңді оқып баста!</p>"
                    }
                </div>
            </div>

        </div>
    `;


    // ЕСІМДІ САҚТАУ
    const saveNameButton =
        document.getElementById("save-child-name");

    if (saveNameButton) {
        saveNameButton.addEventListener("click", function() {
            const nameInput =
                document.getElementById("child-name-input");

            const name = nameInput.value.trim();

            if (!name) {
                alert("Алдымен есіміңді жаз!");
                return;
            }

            localStorage.setItem("ertegiChildName", name);
            renderAchievements();
        });
    }


    // ЕСІМДІ ӨЗГЕРТУ
    const changeNameButton =
        document.getElementById("change-child-name");

    if (changeNameButton) {
        changeNameButton.addEventListener("click", function() {
            localStorage.removeItem("ertegiChildName");
            renderAchievements();
        });
    }
}


// ==========================================
// 7. ОЙЫНДАР БӨЛІМІ
// ==========================================



// ==========================================
// 7. ОЙЫНДАР БӨЛІМІ
// ==========================================

const gameContent = document.getElementById("game-content");

// ОЙЫНДАР БАЗАСЫ

const games = {
    tale: {
        title: "🧩 Ертегіні тап",
        description: "Сұраққа жауап беріп, ертегіні тап!",
        questions: [
            {
                question: "Домалап кеткен дөңгелек нан туралы ертегі қалай аталады?",
                options: ["Бауырсақ", "Мақта қыз", "Түлкі мен тырна"],
                correct: 0
            },
            {
                question: "Мысықтың құйрығын қайтаруға кім көмектесті?",
                options: ["Қоян", "Мақта қыз", "Тырна"],
                correct: 1
            }
        ]
    },

    character: {
        title: "🐾 Кейіпкерді таны",
        description: "Кейіпкерді танып, дұрыс жауапты таңда!",
        questions: [
            {
                question: "Бауырсақты кездестірген ұзын құлақты жануар кім?",
                options: ["Қоян", "Аю", "Тырна"],
                correct: 0
            },
            {
                question: "Қонағына жалпақ табақпен тамақ берген кім?",
                options: ["Тырна", "Түлкі", "Мысық"],
                correct: 1
            }
        ]
    },

    order: {
        title: "🔢 Оқиға ретін тап",
        description: "Ертегідегі оқиғаның басталуын анықта!",
        questions: [
            {
                question: "«Бауырсақ» ертегісі қалай басталады?",
                options: [
                    "Әжесі бауырсақ пісірді",
                    "Бауырсақ түлкіні кездестірді",
                    "Бауырсақ қоянмен кездесті"
                ],
                correct: 0
            },
            {
                question: "«Түлкі мен тырна» ертегісінде алдымен не болды?",
                options: [
                    "Тырна түлкіні қонаққа шақырды",
                    "Түлкі тырнаны қонаққа шақырды",
                    "Екеуі орманға кетті"
                ],
                correct: 1
            }
        ]
    },

    quiz: {
        title: "🎯 Дұрыс жауапты таңда",
        description: "Ертегілер туралы біліміңді тексер!",
        questions: [
            {
                question: "Бауырсақты кім жеп қойды?",
                options: ["Қасқыр", "Түлкі", "Қоян"],
                correct: 1
            },
            {
                question: "Тырна тамақты қандай ыдысқа салды?",
                options: [
                    "Құмыраға",
                    "Тәрелкеге",
                    "Ұзын мойынды құмыраға"
                ],
                correct: 2
            }
        ]
    }
};


// ОЙЫНДАР МӘЗІРІ

 
function renderGameMenu() {
    if (!gameContent) return;

    gameContent.innerHTML = `
        <div style="width:100%;">

            <iframe
                src="https://storybook-sprout-play.lovable.app/"
                title="ERTEGI AI — Ойындар әлемі"
                width="100%"
                height="1000"
                style="
                    border:none;
                    border-radius:20px;
                    background:white;
                    display:block;
                "
                allowfullscreen
            ></iframe>

        </div>
    `;
}


// «ЕРТЕГІНІ ҚҰРАСТЫР» ОЙЫНЫ
    
function openPuzzleGame() {
    if (!gameContent) return;

    gameContent.innerHTML = `
        <div id="puzzle-fullscreen-container"
             style="width:100%;">

            <h3>🧩 Ертегіні құрастыр</h3>

            <div style="
                display:flex;
                justify-content:flex-end;
                gap:10px;
                margin-bottom:12px;
                flex-wrap:wrap;
            ">
                <button class="main-btn"
                    onclick="togglePuzzleFullscreen()">
                    ⛶ Толық экран
                </button>

                <button class="main-btn"
                    onclick="renderGameMenu()">
                    ← Ойындарға оралу
                </button>
            </div>

            <iframe
                id="puzzle-frame"
                src="https://kazakh-tale-piece-play.lovable.app/"
                title="Ертегіні құрастыр ойыны"
                width="100%"
                height="850"
                style="
                    border:none;
                    border-radius:20px;
                    background:white;
                    display:block;
                "
                allowfullscreen
            ></iframe>

        </div>
    `;
}


// ТОЛЫҚ ЭКРАН РЕЖИМІ

function togglePuzzleFullscreen() {
    const container = document.getElementById(
        "puzzle-fullscreen-container"
    );

    if (!container) return;

    if (!document.fullscreenElement) {
        container.requestFullscreen().catch(error => {
            console.log("Толық экран ашылмады:", error);
        });
    } else {
        document.exitFullscreen();
    }
}



// ОЙЫННЫҢ АҒЫМДАҒЫ КҮЙІ

let currentGame = null;
let currentGameType = null;
let currentQuestion = 0;
let gameScore = 0;


// ОЙЫНДЫ БАСТАУ

function startGame(type) {
    currentGame = games[type];
    currentGameType = type;
    currentQuestion = 0;
    gameScore = 0;

    if (!currentGame) return;

    showGameQuestion();
}


// СҰРАҚТЫ КӨРСЕТУ

function showGameQuestion() {
    if (!currentGame || !gameContent) return;

    const questionData = currentGame.questions[currentQuestion];

    gameContent.innerHTML = `
        <h3>${currentGame.title}</h3>

        <p>${currentGame.description}</p>

        <p>
            Сұрақ ${currentQuestion + 1} /
            ${currentGame.questions.length}
        </p>

        <h3>${questionData.question}</h3>

        ${questionData.options.map((option, index) => `
            <button
                class="main-btn"
                onclick="checkGameAnswer(${index})"
            >
                ${option}
            </button>
        `).join("")}

        <p id="game-result"></p>

        <button
            class="main-btn"
            onclick="renderGameMenu()"
        >
            ← Ойындарға оралу
        </button>
    `;
}



// ЖАУАПТЫ ТЕКСЕРУ

function checkGameAnswer(answer) {
    if (!currentGame) return;

    const questionData = currentGame.questions[currentQuestion];
    const result = document.getElementById("game-result");

    if (!result) return;

    if (answer === questionData.correct) {
        gameScore++;
        correctGameAnswers++;

        localStorage.setItem(
            "ertegiCorrectAnswers",
            correctGameAnswers
        );

        result.textContent = "Жарайсың! +5 ұпай! 🎉";

        renderAchievements();
    } else {
        result.textContent = "Тағы бір рет байқап көр! 😊";
    }

    const buttons = gameContent.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    const nextButton = document.createElement("button");

    nextButton.className = "main-btn";

    nextButton.textContent =
        currentQuestion + 1 < currentGame.questions.length
            ? "Келесі сұрақ →"
            : "Нәтижені көру";

    nextButton.onclick = nextGameQuestion;

    gameContent.appendChild(nextButton);
}


// КЕЛЕСІ СҰРАҚ

function nextGameQuestion() {
    currentQuestion++;

    if (currentQuestion < currentGame.questions.length) {
        showGameQuestion();
    } else {
        showGameResult();
    }
}


// ОЙЫН НӘТИЖЕСІ

function showGameResult() {
    gameContent.innerHTML = `
        <h3>🎉 Ойын аяқталды!</h3>

        <p>
            Сен ${currentGame.questions.length} сұрақтың
            ${gameScore}-іне дұрыс жауап бердің!
        </p>

        <h3>⭐ Жарайсың!</h3>

        <button
            class="main-btn"
            onclick="startGame('${currentGameType}')"
        >
            🔄 Қайта ойнау
        </button>

        <button
            class="main-btn"
            onclick="renderGameMenu()"
        >
            Басқа ойын таңдау
        </button>
    `;
}


// ОЙЫНДАРДЫ ІСКЕ ҚОСУ

if (gameContent) {
    renderGameMenu();
}

// ==========================================
// 8. САЙТТЫ ІСКЕ ҚОСУ
// ==========================================


// ==========================================
// 9. ERTEGI AI КӨМЕКШІСІН АШУ / ЖАБУ
// ==========================================

const aiToggle = document.getElementById("ai-toggle");
const aiChat = document.getElementById("ai-chat");
const aiClose = document.getElementById("ai-close");

if (aiToggle && aiChat) {
    aiToggle.addEventListener("click", function () {
        aiChat.classList.toggle("hidden");
    });
}

if (aiClose && aiChat) {
    aiClose.addEventListener("click", function () {
        aiChat.classList.add("hidden");
    });
}


// ==========================================
// 10. ERTEGI AI — ДЕМО ЖАУАПТАР
// ==========================================

const aiMessages = document.getElementById("ai-messages");
const aiQuickActions = document.querySelector(".ai-quick-actions");
const aiInput = document.getElementById("ai-input");
const aiSend = document.getElementById("ai-send");


// ХАБАРЛАМАНЫ ШЫҒАРУ

function addAIMessage(message, type = "bot") {
    if (!aiMessages) return;

    const bubble = document.createElement("div");
    bubble.className = "ai-message";
    bubble.textContent = message;

    if (type === "user") {
        bubble.style.background = "#f6d982";
        bubble.style.alignSelf = "flex-end";
    }

    aiMessages.appendChild(bubble);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}


// БАЛАНЫҢ СҰРАҒЫНА ЖАУАП

function getAIResponse(question) {
    const text = question.toLowerCase();

    if (text.includes("бауырсақ")) {
        return "Бауырсақ — ата мен әже пісірген домалақ нан. Ол қоянды, қасқырды, аюды және түлкіні кездестірді. 🥯";
    }

    if (text.includes("түлкі")) {
        return "Түлкі — қу әрі айлакер кейіпкер. «Түлкі мен тырна» ертегісінде ол тырнаға ыңғайсыз ыдыспен тамақ берген. 🦊";
    }

    if (text.includes("мысық") || text.includes("мақта қыз")) {
        return "Мақта қыз бен мысық ертегісінде мысық қатықты ішіп қойып, кейін өз қатесін түсінеді. 🐱";
    }

    if (text.includes("тырна")) {
        return "Тырна ұзын тұмсығымен тамақты аузы тар құмырадан жегенді ұнатады. 🐦";
    }

    if (text.includes("жұмбақ")) {
        return "Жұмбақ жасырайын! Домалап кеттім, ән айтып кеттім. Мені түлкі жеп қойды. Мен кіммін? 🤔";
    }

    if (text.includes("ойын")) {
        return "Ойындар бөліміне өтіп, «Ертегіні тап» немесе «Кейіпкерді таны» ойынын таңдай аласың! 🎮";
    }

    if (text.includes("сәлем")) {
        return "Сәлем, кішкентай досым! Бүгін қандай ертегі оқығың келеді? 😊";
    }

    return "Қызықты сұрақ екен! Маған ертегілер туралы сұрақ қойып көрші. Мен саған көмектесуге дайынмын! 🌟";
}


// ДАЙЫН БАТЫРМАЛАР

if (aiQuickActions) {
    aiQuickActions.addEventListener("click", function(event) {
        const button = event.target.closest("button");

        if (!button) return;

        const question = button.textContent.trim();

        addAIMessage(question, "user");

        if (question.includes("түсіндір")) {
            addAIMessage("Қай ертегіні түсіндіріп берейін? Мысалы: Бауырсақ, Мақта қыз бен мысық немесе Түлкі мен тырна. 📖");
        } else if (question.includes("Кейіпкер")) {
            addAIMessage("Қай кейіпкерді білгің келеді? Бауырсақ, түлкі, қоян, аю немесе тырна туралы сұрай аласың. 🦊");
        } else if (question.includes("жұмбақ")) {
            addAIMessage(getAIResponse("жұмбақ"));
        } else {
            addAIMessage(getAIResponse("ойын"));
        }
    });
}


// БАЛАНЫҢ ХАБАРЛАМАСЫН ЖІБЕРУ

function sendAIMessage() {
    if (!aiInput) return;

    const question = aiInput.value.trim();

    if (!question) return;

    addAIMessage(question, "user");

    const answer = getAIResponse(question);

    addAIMessage(answer);

    aiInput.value = "";
}

if (aiSend) {
    aiSend.addEventListener("click", sendAIMessage);
}

if (aiInput) {
    aiInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            sendAIMessage();
        }
    });
}


// ==========================================
// 11. САЙТТЫ ІСКЕ ҚОСУ
// ==========================================
// ==========================================
// 12. ЖАҢА 4 ЕРТЕГІ
// ==========================================

tales.push(
    {
        id: 5,
        title: "Шалқан",
        image: "images/shalkan.png",
        age: "3–6 жас",

        audio: [
            "audio/shalkan-1.mp3",
            "audio/shalkan-2.mp3",
            "audio/shalkan-3.mp3",
            "audio/shalkan-4.mp3"
        ],

        pages: [
            `Ерте, ерте, ертеде бір ата мен әже өмір сүріпті.

Бір күні ата бақшаға шалқан егіпті. Күн сайын оған су құйып, күтіп-баптапты.

Шалқан күннен-күнге өсіп, үлкен болыпты.`,

            `Бір күні ата шалқанды жұлып алмақ болыпты.

Тартыпты, тартыпты, бірақ шығара алмапты.

Ата әжені көмекке шақырыпты.

Әже атаның белінен ұстап, екеуі бірге тартыпты. Бірақ шалқан шықпапты.`,

            `Әже немересін шақырыпты.

Немересі күшікті, күшік мысықты, ал мысық тышқанды көмекке шақырыпты.

Бәрі бірінің артынан бірі ұстап, шалқанды тарта бастапты.`,

            `Бір, екі, үш! Тартыңдар!

Бәрі бірлесіп тартып еді, үлкен шалқан жерден шығыпты.

Олар қатты қуаныпты.

Сөйтіп, бәрі бірге дәмді шалқаннан ауыз тиіпті.

Ертегінің мағынасы: бірлік бар жерде тірлік бар.`
        ]
    },

    {
        id: 6,
        title: "Ақылды етікші",
        image: "images/akyldy-etikshi.png",
        age: "4–6 жас",

        audio: [
            "audio/akyldy-etikshi-1.mp3",
            "audio/akyldy-etikshi-2.mp3",
            "audio/akyldy-etikshi-3.mp3",
            "audio/akyldy-etikshi-4.mp3"
        ],

        pages: [
            `Ерте заманда бір ақылды етікші өмір сүріпті.

Ол өте еңбекқор болыпты. Күн сайын адамдарға әдемі етік тігіп беріпті.

Бір күні оның шеберханасына бір бай келіпті.`,

            `Бай етікшіге қымбат былғары беріп:

— Маған ерекше әдемі етік тігіп бер! — депті.

Етікші байдың аяғын өлшеп, жұмысқа кірісіпті.

Бай болса, өзінің байлығын айтып мақтана беріпті.`,

            `Етікші етікті тігіп бітіруге жақындағанда, бай қайта келіпті.

— Етігім дайын ба? — деп сұрапты бай.

— Дайын, бірақ алдымен жүріп көріңіз, — депті етікші.

Бай жаңа етігін киіп, бірнеше қадам жүріпті.`,

            `Бай етіктің өте ыңғайлы екенін байқапты.

— Сен нағыз шебер екенсің! — депті бай.

Етікші күлімсіреп:

— Адамды байлығы емес, еңбегі мен ақылы көркейтеді, — депті.

Бай етікшінің еңбегін бағалап, ақысын беріпті.`
        ]
    },

    {
        id: 7,
        title: "Жыл басына таласқан хайуанаттар",
        image: "images/zhyl-bassyna-talaskan.png",
        age: "4–6 жас",

        audio: [
            "audio/zhyl-bassyna-talaskan-1.mp3",
            "audio/zhyl-bassyna-talaskan-2.mp3",
            "audio/zhyl-bassyna-talaskan-3.mp3",
            "audio/zhyl-bassyna-talaskan-4.mp3"
        ],

        pages: [
            `Ерте, ерте, ертеде хайуанаттар жыл басы болуға таласыпты.

Әрқайсысы өзін ең ақылды, ең күшті деп ойлапты.

Сонда олар ақылдасып, күннің шығуын күтпек болыпты.`,

            `Түйе өзінің бойына сеніпті.

— Мен бәріңнен биікпін. Күнді бірінші болып мен көремін, — депті түйе.

Ал тышқан кішкентай болса да, өте тапқыр екен.`,

            `Тышқан түйенің үстіне білдірмей мініп алыпты.

Таң атқанда тышқан күннің алғашқы сәулесін бәрінен бұрын көріпті.

— Күн шықты! Мен бірінші көрдім! — деп қуаныпты тышқан.`,

            `Сөйтіп, тышқан жыл басы болыпты.

Түйе өзінің асығыстық жасағанын түсініпті.

Басқа хайуанаттар да тышқанның тапқырлығына таңғалыпты.

Ертегінің мағынасы: ақыл мен тапқырлық күштен де маңызды.`
        ]
    },

    {
        id: 8,
        title: "Арыстан мен тышқан",
        image: "images/arystan-men-tyshkan.png",
        age: "3–6 жас",

        audio: [
            "audio/arystan-men-tyshkan-1.mp3",
            "audio/arystan-men-tyshkan-2.mp3",
            "audio/arystan-men-tyshkan-3.mp3",
            "audio/arystan-men-tyshkan-4.mp3"
        ],

        pages: [
            `Ерте, ерте, ертеде орманда үлкен арыстан өмір сүріпті.

Бір күні арыстан ағаштың түбінде ұйықтап жатыпты.

Кішкентай тышқан байқамай оның үстінен жүгіріп өтіпті.`,

            `Арыстан оянып кетіп, тышқанды ұстап алыпты.

— Мені кешірші! Бір күні мен де саған көмектесермін, — депті тышқан.

Арыстан күліп, кішкентай тышқанды босатып жіберіпті.`,

            `Бір күні арыстан аңшылардың торына түсіп қалыпты.

Ол тордан шыға алмай, қатты ақырыпты.

Тышқан арыстанның дауысын естіп, көмекке келіпті.

— Қорықпа, мен сені құтқарамын! — депті тышқан.`,

            `Тышқан тордың жіптерін тістеп үзіпті.

Арыстан бостандыққа шығыпты.

— Рақмет, кішкентай досым! — депті арыстан.

Содан кейін екеуі дос болыпты.

Ертегінің мағынасы: кішкентай болсаң да, үлкен жақсылық жасай аласың.`
        ]
    }
);
renderTales();
renderAchievements();




