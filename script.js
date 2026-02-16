// ------------------- PŘEKLAD -------------------

const translations = {
    cs: {
        'title': 'Přihláška do dračí soutěže',
        'back-link': 'Zpět na informace',
        'label-name': 'Jméno draka: ',
        'label-gender': 'Pohlaví:',
        'male': 'Samec',
        'female': 'Samice',
        'label-birth': 'Datum narození:',
        'label-color': 'Barva šupin:',
        'label-victims': 'Počet sežraných osob:',
        'label-breath': 'Délka ohnivého dechu (0-100 m):',
        'cert': ' Certifikát nehořlavosti',
        'label-code': 'Letový kód draka:',
        'code-help': 'Zadejte kód ve formátu: dvě velká písmena, pomlčka, 1 až 7 číslic, jedno velké písmeno (např. CZ-48P)',
        'label-image': 'Obrázek draka:',
        'label-disciplines': 'Disciplíny:',
        'submit': 'Odeslat přihlášku',
        'reset': 'Reset',
        'cs-btn': 'Čeština',
        'en-btn': 'English'
    },
    en: {
        'title': 'Dragon Competition Registration',
        'back-link': 'Back to information',
        'label-name': 'Dragon name: ',
        'label-gender': 'Gender:',
        'male': 'Male',
        'female': 'Female',
        'label-birth': 'Date of birth:',
        'label-color': 'Scale color:',
        'label-victims': 'Number of people eaten:',
        'label-breath': 'Fire breath length (0-100 m):',
        'cert': ' Non-flammability certificate',
        'label-code': 'Dragon flight code:',
        'code-help': 'Enter code in format: two uppercase letters, hyphen, 1 to 7 digits, one uppercase letter (e.g. CZ-48P)',
        'label-image': 'Dragon image:',
        'label-disciplines': 'Disciplines:',
        'submit': 'Submit registration',
        'reset': 'Reset',
        'cs-btn': 'Czech',
        'en-btn': 'English'
    }
};

function switchLanguage(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem('language', lang);
    applyTranslations(lang);
}

function applyTranslations(lang) {
    const trans = translations[lang];
    for (const [id, text] of Object.entries(trans)) {
        const element = document.getElementById(id);
        if (element) {
            // For labels and elements with complex content, update text nodes only
            if (element.tagName === 'LABEL' || element.hasChildNodes()) {
                let textNodeFound = false;
                for (let node of element.childNodes) {
                    if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                        node.textContent = text;
                        textNodeFound = true;
                        break;
                    }
                }
                if (!textNodeFound) {
                    element.textContent = text;
                }
            } else {
                element.textContent = text;
            }
        }
    }
}

window.addEventListener('load', () => {
    const saved = localStorage.getItem('language') || 'cs';
    switchLanguage(saved);
});

// ------------------- 4️⃣ RESET ANIMACE -------------------

const resetBtn = document.getElementById("reset");

resetBtn.addEventListener("click", () => {
    resetBtn.style.transform = "translate(10px,10px) scale(0.9)";
    setTimeout(() => {
        resetBtn.style.transform = "scale(1)";
        resetBtn.style.filter = "brightness(80%)";
    }, 200);
});

// ------------------- 5️⃣ POJÍZDNÉ AUTO -------------------

const runner = document.getElementById("runner");
let pos = -60;
let speed = 2;

function moveRunner() {
    pos += speed;
    runner.style.left = pos + "px";

    if (pos > window.innerWidth) {
        pos = -60;
        speed += 0.5;
    }
    requestAnimationFrame(moveRunner);
}

moveRunner();

runner.addEventListener("mouseleave", () => {
    pos = -60;
});

runner.style.transform = "scaleX(-1)";