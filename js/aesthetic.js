const aestheticQuestions = [
    {
        question: "Представь, что у тебя появился целый свободный день. Как бы тебе хотелось его провести?",
        answers: [
            ["Исследовать старинное здание, заглядывать в потайные комнаты и разгадывать его историю.", "darkAcademia"],
            ["Уехать за город, гулять среди цветов и наслаждаться тишиной.", "cottagecore"],
            ["Отправиться в незнакомый город, где яркие огни, необычные места и никогда не спящая жизнь.", "cyberpunk"],
            ["Провести день в красивом месте, наслаждаясь искусством, музыкой и приятной атмосферой.", "lightAcademia"]
        ]
    },
    {
        question: "Какое место тебе хотелось бы однажды посетить?",
        answers: [
            ["Огромную библиотеку с деревянными лестницами, старинными книгами и высокими окнами.", "darkAcademia"],
            ["Небольшой домик у озера, окружённый лесом и цветущим садом.", "cottagecore"],
            ["Роскошный старинный особняк с антикварной мебелью и ухоженным парком.", "oldMoney"],
            ["Заброшенный театр, в котором сохранились следы давно прошедших представлений.", "gothic"]
        ]
    },
    {
        question: "Какой вечер кажется тебе наиболее привлекательным?",
        answers: [
            ["Прогулка по городу после дождя, когда отражения неоновых вывесок мерцают на асфальте.", "cyberpunk"],
            ["Свечи, любимая книга, тихая музыка и размышления о жизни.", "darkAcademia"],
            ["Пикник на природе, плед, домашняя выпечка и закат.", "cottagecore"],
            ["Красивый ресторан, элегантная обстановка и неспешная беседа.", "oldMoney"]
        ]
    },
    {
        question: "Какой предмет ты бы сохранил(а) на память о себе?",
        answers: [
            ["Старое письмо, написанное от руки и перевязанное лентой.", "coquette"],
            ["Необычную фотографию места, которое кажется знакомым, хотя ты никогда там не был(а).", "dreamcore"],
            ["Винтажную брошь или украшение с историей.", "oldMoney"],
            ["Минималистичный предмет с необычной формой и лаконичным дизайном.", "minimalism"]
        ]
    },
    {
        question: "Ты попадаешь в незнакомый город. Что первым делом привлечёт твоё внимание?",
        answers: [
            ["Уличное искусство, независимые магазины и необычные люди.", "grunge"],
            ["Архитектура, старинные соборы и мрачные переулки.", "gothic"],
            ["Маленькие кафе, цветочные лавки и уютные дворики.", "cottagecore"],
            ["Современные здания, технологичные пространства и футуристические конструкции.", "cyberpunk"]
        ]
    },
    {
        question: "Какую музыку тебе хотелось бы слышать на фоне своей жизни?",
        answers: [
            ["Нежные мелодии, фортепиано и романтичные композиции.", "coquette"],
            ["Спокойную классику, джаз или инструментальную музыку.", "lightAcademia"],
            ["Мрачные, атмосферные композиции с драматичным звучанием.", "gothic"],
            ["Альтернативный рок, гранж и музыку с характером.", "grunge"]
        ]
    },
    {
        question: "Какой сюжет фильма или книги тебе ближе?",
        answers: [
            ["История о загадочном мире, где реальность постепенно превращается в сон.", "dreamcore"],
            ["История о человеке, который ищет знания, раскрывает тайны и изучает прошлое.", "darkAcademia"],
            ["История о любви, красивых жестах и тонких чувствах.", "coquette"],
            ["История о будущем, где технологии изменили общество и жизнь людей.", "cyberpunk"]
        ]
    },
    {
        question: "Как ты представляешь себе идеальное личное пространство?",
        answers: [
            ["Светлая комната с картинами, книгами, растениями и солнечными лучами.", "lightAcademia"],
            ["Просторное помещение без лишних вещей, где всё находится на своём месте.", "minimalism"],
            ["Комната с мягкими тканями, кружевом, цветами и приятными мелочами.", "coquette"],
            ["Тёмное пространство с необычным декором, старинными предметами и приглушённым светом.", "gothic"]
        ]
    },
    {
        question: "Какое воспоминание тебе хотелось бы пережить ещё раз?",
        answers: [
            ["Тихое утро в деревне, когда за окном слышны птицы и пахнет свежей выпечкой.", "cottagecore"],
            ["Ночь, проведённую в незнакомом городе, полном огней и впечатлений.", "cyberpunk"],
            ["День, когда ты оказался(ась) в красивом месте и почувствовал(а) себя частью чего-то прекрасного.", "lightAcademia"],
            ["Момент, когда ты совершенно случайно обнаружил(а) что-то загадочное и необъяснимое.", "dreamcore"]
        ]
    },
    {
        question: "Какой подарок вызвал бы у тебя наибольший восторг?",
        answers: [
            ["Редкая книга с красивым переплётом.", "darkAcademia"],
            ["Необычный винтажный аксессуар, словно из другой эпохи.", "oldMoney"],
            ["Букет цветов, изящная открытка и маленькое украшение.", "coquette"],
            ["Необычный гаджет или устройство с интересными возможностями.", "cyberpunk"]
        ]
    },
    {
        question: "Какое время года больше всего соответствует твоему внутреннему настроению?",
        answers: [
            ["Поздняя осень с туманом, дождём и опавшими листьями.", "gothic"],
            ["Весна, когда всё расцветает и воздух наполнен свежестью.", "cottagecore"],
            ["Зима с холодными вечерами, старинными улицами и огнями в окнах.", "darkAcademia"],
            ["Лето с длинными днями, природой и ощущением свободы.", "cottagecore"]
        ]
    },
    {
        question: "Какой стиль одежды тебе ближе по настроению?",
        answers: [
            ["Небрежный, свободный, немного дерзкий и неидеальный.", "grunge"],
            ["Сдержанный, качественный, классический и элегантный.", "oldMoney"],
            ["Удобный, простой, без лишних деталей.", "minimalism"],
            ["Романтичный, с изящными силуэтами и красивыми аксессуарами.", "coquette"]
        ]
    },
    {
        question: "Если бы ты мог(ла) жить в вымышленном мире, каким бы он был?",
        answers: [
            ["Миром старинных университетов, тайных обществ и забытых знаний.", "darkAcademia"],
            ["Миром, где сны, воспоминания и реальность переплетаются.", "dreamcore"],
            ["Миром сказочных садов, маленьких домиков и спокойной жизни.", "cottagecore"],
            ["Миром мрачных замков, древних легенд и мистических существ.", "gothic"]
        ]
    },
    {
        question: "Что тебе ближе в людях?",
        answers: [
            ["Умение видеть красоту в простых вещах и наслаждаться моментом.", "lightAcademia"],
            ["Независимость, смелость быть собой и нежелание подстраиваться под правила.", "grunge"],
            ["Внутренняя загадочность, глубина и любовь к необычным вещам.", "gothic"],
            ["Спокойная уверенность, хороший вкус и чувство собственного достоинства.", "oldMoney"]
        ]
    },
    {
        question: "Какую картину ты бы повесил(а) у себя дома?",
        answers: [
            ["Абстрактную картину с необычными формами и минимальным количеством деталей.", "minimalism"],
            ["Сюрреалистичный пейзаж, похожий на странный сон.", "dreamcore"],
            ["Пейзаж с цветущим лугом, деревьями и уютным домиком.", "cottagecore"],
            ["Мрачную картину с готической архитектурой и загадочной атмосферой.", "gothic"]
        ]
    },
    {
        question: "Какой запах вызывает у тебя наиболее приятные ассоциации?",
        answers: [
            ["Старые книги, дерево и свежесваренный кофе.", "darkAcademia"],
            ["Свежая выпечка, травы и цветы после дождя.", "cottagecore"],
            ["Дорогой парфюм, чистые ткани и лёгкий аромат древесины.", "oldMoney"],
            ["Ночная прохлада, мокрый асфальт и запах города после дождя.", "cyberpunk"]
        ]
    },
    {
        question: "Представь, что ты оказался(ась) в совершенно незнакомом месте без планов и ограничений. Что сделаешь?",
        answers: [
            ["Буду долго гулять, фотографировать странные детали и искать необычные места.", "dreamcore"],
            ["Найду красивое кафе или галерею и проведу время в спокойной обстановке.", "lightAcademia"],
            ["Попробую отыскать что-то историческое: музей, старый архив или необычную библиотеку.", "darkAcademia"],
            ["Уйду подальше от города, чтобы побыть на природе.", "cottagecore"]
        ]
    },
    {
        question: "Какая атмосфера кажется тебе наиболее комфортной?",
        answers: [
            ["Тихая, светлая и наполненная ощущением внутреннего равновесия.", "minimalism"],
            ["Немного хаотичная, живая, свободная и непредсказуемая.", "grunge"],
            ["Таинственная, драматичная и немного меланхоличная.", "gothic"],
            ["Мягкая, романтичная и наполненная красивыми деталями.", "coquette"]
        ]
    },
    {
        question: "Какой образ лучше всего отражает твоё представление о красоте?",
        answers: [
            ["Старинный дворец с колоннами, произведениями искусства и роскошным интерьером.", "oldMoney"],
            ["Неоновый город будущего, полный света и движения.", "cyberpunk"],
            ["Пустая галерея с идеальным освещением и несколькими произведениями искусства.", "minimalism"],
            ["Старинная библиотека в лучах вечернего солнца.", "darkAcademia"]
        ]
    },
    {
        question: "Какое описание больше всего похоже на твоё внутреннее состояние?",
        answers: [
            ["Я часто замечаю красоту в мелочах, которые другие могут не заметить.", "lightAcademia"],
            ["Мне нравится мечтать, фантазировать и представлять альтернативные реальности.", "dreamcore"],
            ["Я ценю свободу и не хочу, чтобы кто-то определял, каким человеком мне быть.", "grunge"],
            ["Мне близки спокойствие, уют и ощущение, что я нахожусь на своём месте.", "cottagecore"]
        ]
    }
];

const aestheticResults = {
    darkAcademia: {
        name: "Dark Academia",
        subtitle: "ИНТЕЛЛЕКТУАЛЬНОСТЬ · ТАЙНЫ · МЕЛАНХОЛИЯ",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200",
        description: "Твой мир — между страницами старых книг и тихими коридорами истории. Тебя привлекают загадки, глубокие разговоры, искусство и вещи, которые хранят в себе прошлое. Ты ценишь интеллектуальную глубину, атмосферу и красоту несовершенства.",
        palette: "Бордовый, тёмно-коричневый, бежевый, глубокий зелёный.",
        places: "Старинные библиотеки, университеты, музеи, тихие кофейни.",
        details: "Книги, винтажные украшения, блокноты, свечи, классическая музыка."
    },
    lightAcademia: {
        name: "Light Academia",
        subtitle: "СВЕТ · ИСКУССТВО · ВДОХНОВЕНИЕ",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1200",
        description: "Тебе близка красота повседневности. Ты умеешь замечать солнечный свет на стенах, интересные детали архитектуры и особое настроение тихих мгновений. Тебя вдохновляют искусство, знания, музыка и гармония.",
        palette: "Молочный, кремовый, светло-бежевый, золотистый, нежно-голубой.",
        places: "Художественные галереи, светлые библиотеки, музеи, уютные кафе.",
        details: "Картины, цветы, книги, фортепианная музыка, лёгкие ткани."
    },
    coquette: {
        name: "Coquette",
        subtitle: "РОМАНТИКА · НЕЖНОСТЬ · ИЗЯЩЕСТВО",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200",
        description: "Твой мир наполнен романтикой, красивыми деталями и тонкими чувствами. Ты ценишь эстетику маленьких жестов, изящные вещи и атмосферу, в которой даже обычный день может стать особенным.",
        palette: "Пудрово-розовый, молочный, нежно-голубой, кремовый.",
        places: "Цветочные магазины, красивые кондитерские, старинные сады.",
        details: "Ленты, жемчуг, кружево, цветы, открытки, романтичная музыка."
    },
    gothic: {
        name: "Gothic",
        subtitle: "МИСТИКА · ДРАМАТИЗМ · ЗАГАДОЧНОСТЬ",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200",
        description: "Тебя притягивает красота таинственного и необычного. Ты ценишь выразительные образы, глубокую атмосферу и истории, в которых есть место загадкам. Тебе близка эстетика контрастов, драматизма и меланхолии.",
        palette: "Чёрный, бордовый, тёмно-фиолетовый, серебристый.",
        places: "Старинные соборы, театры, замки, антикварные магазины.",
        details: "Старинные украшения, свечи, тёмные цветы, готическая архитектура."
    },
    cottagecore: {
        name: "Cottagecore",
        subtitle: "ПРИРОДА · УЮТ · ПРОСТОТА",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200",
        description: "Тебе близок мир, в котором можно замедлиться и почувствовать связь с природой. Ты ценишь уют, искренность, простые радости и маленькие ритуалы. Твоё идеальное пространство — там, где спокойно и по-настоящему хорошо.",
        palette: "Шалфейный, травяной, кремовый, тёплый коричневый.",
        places: "Загородные домики, сады, лесные тропы, небольшие деревни.",
        details: "Растения, керамика, домашняя выпечка, книги, цветочные ткани."
    },
    grunge: {
        name: "Grunge",
        subtitle: "СВОБОДА · БУНТАРСТВО · ИНДИВИДУАЛЬНОСТЬ",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200",
        description: "Ты не стремишься соответствовать чужим ожиданиям. Тебе близки свобода самовыражения, необычные сочетания и красота в несовершенстве. Ты предпочитаешь характер идеальности, а искренность — правилам.",
        palette: "Выцветший чёрный, серый, бордовый, тёмно-зелёный.",
        places: "Концертные площадки, независимые магазины, городские улицы.",
        details: "Винтажная одежда, потёртые вещи, постеры, альтернативный рок."
    },
    dreamcore: {
        name: "Dreamcore",
        subtitle: "СНЫ · СЮРРЕАЛИЗМ · ВООБРАЖЕНИЕ",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
        description: "Твой внутренний мир полон фантазии, образов и необычных ассоциаций. Тебя притягивает всё странное, загадочное и немного нереальное. Ты умеешь находить красоту в ощущениях, которые сложно объяснить словами.",
        palette: "Лавандовый, бледно-голубой, розовый, туманный белый.",
        places: "Пустые пространства, необычные музеи, тихие поля, странные пейзажи.",
        details: "Сюрреалистичные фотографии, сны, старые игрушки, атмосферная музыка."
    },
    minimalism: {
        name: "Minimalism",
        subtitle: "ПРОСТОТА · БАЛАНС · ЯСНОСТЬ",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
        description: "Ты находишь красоту в простоте и не нуждаешься в избытке деталей. Тебе важны пространство, ясность и гармония. Ты предпочитаешь вещи, которые имеют смысл, а не просто занимают место.",
        palette: "Белый, серый, бежевый, чёрный, песочный.",
        places: "Современные галереи, лаконичные интерьеры, тихие пространства.",
        details: "Простые формы, функциональные предметы, чистые линии, спокойная музыка."
    },
    oldMoney: {
        name: "Old Money",
        subtitle: "КЛАССИКА · ЭЛЕГАНТНОСТЬ · СДЕРЖАННОСТЬ",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
        description: "Тебе близка сдержанная эстетика, в которой ценятся качество, традиции и внимание к деталям. Ты предпочитаешь элегантность, которая не нуждается в демонстративности, и вещи, способные оставаться красивыми вне времени.",
        palette: "Тёмно-синий, кремовый, шоколадный, белый, бордовый.",
        places: "Исторические отели, классические особняки, библиотеки, загородные клубы.",
        details: "Классические силуэты, часы, книги, качественные ткани, джаз."
    },
    cyberpunk: {
        name: "Cyberpunk",
        subtitle: "ТЕХНОЛОГИИ · НЕОН · БУДУЩЕЕ",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200",
        description: "Тебя завораживает энергия большого города и возможности будущего. Ты любишь необычные идеи, контрасты, технологии и смелые визуальные решения. Тебе интересен мир, который постоянно меняется.",
        palette: "Неоновый синий, фиолетовый, чёрный, ярко-розовый.",
        places: "Ночные мегаполисы, игровые пространства, современные выставки.",
        details: "Неоновые вывески, электронная музыка, гаджеты, футуристичный дизайн."
    }
};

const aestheticKeys = Object.keys(aestheticResults);

let currentAestheticQuestion = 0;
let selectedAesthetic = null;
let aestheticAnswerHistory = [];
let aestheticScores = {};
let aestheticMaxScores = {};

const aestheticIntro = document.getElementById("aestheticIntro");
const aestheticQuiz = document.getElementById("aestheticQuiz");
const aestheticResult = document.getElementById("aestheticResult");

const aestheticStart = document.getElementById("aestheticStart");
const aestheticNext = document.getElementById("aestheticNext");
const aestheticBack = document.getElementById("aestheticBack");
const aestheticRestart = document.getElementById("aestheticRestart");

const aestheticQuestionText = document.getElementById("aestheticQuestion");
const aestheticAnswers = document.getElementById("aestheticAnswers");

function resetAestheticScores() {
    aestheticScores = {};
    aestheticMaxScores = {};

    aestheticKeys.forEach(key => {
        aestheticScores[key] = 0;
        aestheticMaxScores[key] = 0;
    });

    aestheticQuestions.forEach(question => {
        question.answers.forEach(answer => {
            aestheticMaxScores[answer[1]]++;
        });
    });
}

function startAestheticQuiz() {
    currentAestheticQuestion = 0;
    aestheticAnswerHistory = [];

    selectedAesthetic = null;

    resetAestheticScores();

    aestheticIntro.classList.add("hidden");
    aestheticResult.classList.add("hidden");
    aestheticQuiz.classList.remove("hidden");

    showAestheticQuestion();
}

function showAestheticQuestion() {
    const question = aestheticQuestions[currentAestheticQuestion];

    selectedAesthetic = aestheticAnswerHistory[currentAestheticQuestion] || null;
    aestheticBack.classList.toggle("hidden", currentAestheticQuestion === 0);

    aestheticQuestionText.textContent = question.question;
    aestheticAnswers.innerHTML = "";
    aestheticNext.disabled = !selectedAesthetic;

    const number = currentAestheticQuestion + 1;
    document.getElementById("aestheticQuestionNumber").textContent =
        `Вопрос ${number} из ${aestheticQuestions.length}`;
    document.getElementById("aestheticPercent").textContent =
        `${Math.round(currentAestheticQuestion / aestheticQuestions.length * 100)}%`;
    document.getElementById("aestheticProgressFill").style.width =
        `${currentAestheticQuestion / aestheticQuestions.length * 100}%`;

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "aesthetic-answer";
        button.type = "button";
        button.textContent = `${String.fromCharCode(65 + index)}. ${answer[0]}`;

        if (aestheticAnswerHistory[currentAestheticQuestion] === answer[1]) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {
            document.querySelectorAll(".aesthetic-answer").forEach(option => {
                option.classList.remove("selected");
            });

            button.classList.add("selected");
            selectedAesthetic = answer[1];
            aestheticAnswerHistory[currentAestheticQuestion] = answer[1];
            aestheticNext.disabled = false;
        });

        aestheticAnswers.appendChild(button);
    });

    aestheticNext.textContent =
        currentAestheticQuestion === aestheticQuestions.length - 1
            ? "Узнать результат"
            : "Далее";
}

function nextAestheticQuestion() {
    if (!selectedAesthetic) return;

    currentAestheticQuestion++;

    if (currentAestheticQuestion < aestheticQuestions.length) {
        showAestheticQuestion();
    } else {
        showAestheticResult();
    }
}

function showAestheticResult() {
    aestheticKeys.forEach(key => {
        aestheticScores[key] = 0;
    });

    aestheticAnswerHistory.forEach(key => {
        if (key && aestheticScores[key] !== undefined) {
            aestheticScores[key]++;
        }
    });



    aestheticQuiz.classList.add("hidden");
    aestheticResult.classList.remove("hidden");

    document.getElementById("aestheticProgressFill").style.width = "100%";

    const rankings = aestheticKeys.map(key => ({
        key,
        score: aestheticScores[key],
        max: aestheticMaxScores[key],
        percent: aestheticMaxScores[key] > 0
            ? aestheticScores[key] / aestheticMaxScores[key] * 100
            : 0
    })).sort((a, b) => b.percent - a.percent);

    const winner = rankings[0];
    const second = rankings[1];
    const result = aestheticResults[winner.key];

    document.getElementById("aestheticResultImage").src = result.image;
    document.getElementById("aestheticResultImage").alt = result.name;
    document.getElementById("aestheticResultName").textContent = result.name;
    document.getElementById("aestheticResultSubtitle").textContent = result.subtitle;
    document.getElementById("aestheticResultDescription").textContent = result.description;

    document.getElementById("aestheticResultDetails").innerHTML = `
        <div class="aesthetic-detail">
            <h3>Твоя цветовая палитра</h3>
            <p>${result.palette}</p>
        </div>
        <div class="aesthetic-detail">
            <h3>Твои места</h3>
            <p>${result.places}</p>
        </div>
        <div class="aesthetic-detail">
            <h3>Твои символы</h3>
            <p>${result.details}</p>
        </div>
        <div class="aesthetic-detail">
            <h3>Совпадение</h3>
            <p>${Math.round(winner.percent)}% по выбранным ответам</p>
        </div>
    `;

    const secondary = document.getElementById("aestheticSecondary");

    if (second.percent >= winner.percent - 15) {
        secondary.textContent =
            `В тебе также заметны черты эстетики ${aestheticResults[second.key].name}. ` +
            `Она набрала ${Math.round(second.percent)}% совпадения. ` +
            `Возможно, именно сочетание этих двух эстетик делает твой стиль особенным.`;
    } else {
        secondary.textContent =
            `Твоя дополнительная эстетика — ${aestheticResults[second.key].name}. ` +
            `Она тоже немного проявилась в твоих ответах: ${Math.round(second.percent)}% совпадения.`;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function restartAestheticQuiz() {
    aestheticResult.classList.add("hidden");
    aestheticQuiz.classList.add("hidden");
    aestheticIntro.classList.remove("hidden");

    currentAestheticQuestion = 0;
    aestheticAnswerHistory = [];
    selectedAesthetic = null;

    resetAestheticScores();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

aestheticStart.addEventListener("click", startAestheticQuiz);
aestheticNext.addEventListener("click", nextAestheticQuestion);
aestheticBack.addEventListener("click", () => {
    if (currentAestheticQuestion > 0) {
        currentAestheticQuestion--;
        showAestheticQuestion();
    }
});

aestheticRestart.addEventListener("click", restartAestheticQuiz);

resetAestheticScores();
