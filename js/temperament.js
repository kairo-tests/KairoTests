
const questions = [
    {
        text: "Представь, что ты попал в незнакомый город без заранее составленного плана. Как, скорее всего, сложится твой день?",
        answers: [
            { text: "Быстро освоюсь, буду исследовать всё, что привлечёт внимание.", type: "sanguine" },
            { text: "Сразу выберу несколько интересных мест и постараюсь успеть как можно больше.", type: "choleric" },
            { text: "Сначала спокойно осмотрюсь и составлю удобный маршрут.", type: "phlegmatic" },
            { text: "Буду внимательно наблюдать за атмосферой города и искать места, которые вызывают особое чувство.", type: "melancholic" }
        ]
    },
    {
        text: "Ты работаешь над интересным проектом, но внезапно сталкиваешься с серьёзной проблемой. Твоя первая реакция?",
        answers: [
            { text: "Попробую несколько разных решений, не зацикливаясь на неудаче.", type: "sanguine" },
            { text: "Сразу возьмусь за проблему и буду добиваться результата.", type: "choleric" },
            { text: "Остановлюсь, спокойно разберусь в ситуации и продолжу.", type: "phlegmatic" },
            { text: "Тщательно проанализирую ошибку и постараюсь понять все её причины.", type: "melancholic" }
        ]
    },
    {
        text: "В компании людей неожиданно возникает долгая пауза. Что ты, скорее всего, сделаешь?",
        answers: [
            { text: "Предложу новую тему или расскажу что-нибудь интересное.", type: "sanguine" },
            { text: "Возьму инициативу на себя и направлю разговор.", type: "choleric" },
            { text: "Не стану вмешиваться: тишина меня не смущает.", type: "phlegmatic" },
            { text: "Буду наблюдать за реакциями окружающих и думать, почему разговор затих.", type: "melancholic" }
        ]
    },
    {
        text: "Тебе предлагают неожиданно изменить планы и отправиться навстречу приключению. Что ближе?",
        answers: [
            { text: "Звучит прекрасно! Люблю спонтанность и новые впечатления.", type: "sanguine" },
            { text: "Соглашусь, если это даст возможность получить яркий результат.", type: "choleric" },
            { text: "Предпочту сохранить первоначальный план, если нет веской причины менять его.", type: "phlegmatic" },
            { text: "Сначала подумаю, насколько мне комфортна эта идея и что она может повлечь.", type: "melancholic" }
        ]
    },
    {
        text: "Кто-то несправедливо критикует твою работу. Как ты реагируешь?",
        answers: [
            { text: "Постараюсь не принимать это близко к сердцу и переключусь на другое.", type: "sanguine" },
            { text: "Сразу обозначу свою позицию и не позволю обращаться со мной несправедливо.", type: "choleric" },
            { text: "Выслушаю, но не стану вступать в эмоциональный спор.", type: "phlegmatic" },
            { text: "Буду долго обдумывать сказанное, даже если критика была необоснованной.", type: "melancholic" }
        ]
    },
    {
        text: "Ты оказался в ситуации, где нужно быстро освоить совершенно незнакомое занятие.",
        answers: [
            { text: "С энтузиазмом начну пробовать и разберусь по ходу дела.", type: "sanguine" },
            { text: "Поставлю конкретную цель и постараюсь быстро достичь хорошего результата.", type: "choleric" },
            { text: "Буду постепенно осваивать навык, не торопясь.", type: "phlegmatic" },
            { text: "Сначала изучу теорию и постараюсь понять принципы занятия.", type: "melancholic" }
        ]
    },
    {
        text: "Представь, что близкий человек внезапно становится заметно холоднее в общении.",
        answers: [
            { text: "Попробую отвлечься и не делать поспешных выводов.", type: "sanguine" },
            { text: "Спрошу напрямую, что происходит, и захочу решить ситуацию.", type: "choleric" },
            { text: "Дам человеку пространство и подожду подходящего момента.", type: "phlegmatic" },
            { text: "Начну вспоминать детали общения и искать возможную причину перемен.", type: "melancholic" }
        ]
    },
    {
        text: "У тебя появляется свободный вечер без каких-либо обязательств. Что вероятнее?",
        answers: [
            { text: "Займусь чем-нибудь новым или найду интересную компанию.", type: "sanguine" },
            { text: "Выберу занятие, которое даст ощущение движения и достижений.", type: "choleric" },
            { text: "Предпочту привычный отдых и спокойную обстановку.", type: "phlegmatic" },
            { text: "Погружусь в размышления, творчество или любимый вымышленный мир.", type: "melancholic" }
        ]
    },
    {
        text: "Во время обсуждения кто-то выдвигает идею, с которой ты категорически не согласен.",
        answers: [
            { text: "Попробую рассмотреть её с разных сторон и предложить альтернативу.", type: "sanguine" },
            { text: "Активно отстою свою точку зрения.", type: "choleric" },
            { text: "Спокойно объясню своё мнение, не стремясь переубедить любой ценой.", type: "phlegmatic" },
            { text: "Сначала обдумаю аргументы, а затем подробно изложу возражения.", type: "melancholic" }
        ]
    },
    {
        text: "Ты долго готовился к событию, но в последний момент оно отменяется.",
        answers: [
            { text: "Немного расстроюсь, но быстро придумаю что-нибудь другое.", type: "sanguine" },
            { text: "Раздражусь из-за потраченных усилий и захочу найти решение.", type: "choleric" },
            { text: "Приму ситуацию и спокойно перестрою планы.", type: "phlegmatic" },
            { text: "Буду переживать из-за несбывшихся ожиданий.", type: "melancholic" }
        ]
    },
    {
        text: "Как ты обычно ведёшь себя, когда вокруг слишком много событий и информации?",
        answers: [
            { text: "Легко переключаюсь между разными впечатлениями.", type: "sanguine" },
            { text: "Стараюсь контролировать происходящее и выделить главное.", type: "choleric" },
            { text: "Предпочитаю двигаться последовательно и не перегружать себя.", type: "phlegmatic" },
            { text: "Могу глубоко погрузиться в отдельные детали и устать от избытка впечатлений.", type: "melancholic" }
        ]
    },
    {
        text: "Незнакомый человек обращается к тебе за помощью в неожиданной ситуации.",
        answers: [
            { text: "Легко вступлю в контакт и постараюсь помочь.", type: "sanguine" },
            { text: "Быстро оценю ситуацию и начну действовать.", type: "choleric" },
            { text: "Спокойно помогу в пределах своих возможностей.", type: "phlegmatic" },
            { text: "Сначала постараюсь понять, что именно нужно человеку.", type: "melancholic" }
        ]
    },
    {
        text: "Как ты относишься к длительному ожиданию результата, который для тебя важен?",
        answers: [
            { text: "Найду другие интересные занятия, чтобы не зацикливаться на ожидании.", type: "sanguine" },
            { text: "Буду искать способы ускорить процесс.", type: "choleric" },
            { text: "Спокойно приму необходимое ожидание.", type: "phlegmatic" },
            { text: "Буду мысленно возвращаться к возможным исходам.", type: "melancholic" }
        ]
    },
    {
        text: "Ты замечаешь, что кто-то в компании чувствует себя лишним.",
        answers: [
            { text: "Попробую вовлечь его в разговор и создать непринуждённую атмосферу.", type: "sanguine" },
            { text: "Напрямую предложу ему присоединиться к общей активности.", type: "choleric" },
            { text: "Буду вести себя доброжелательно, не оказывая давления.", type: "phlegmatic" },
            { text: "Постараюсь понять его настроение и подобрать деликатный подход.", type: "melancholic" }
        ]
    },
    {
        text: "В твоей жизни появляется сразу несколько интересных возможностей.",
        answers: [
            { text: "Захочу попробовать как можно больше из них.", type: "sanguine" },
            { text: "Выберу ту, которая обещает наибольший результат.", type: "choleric" },
            { text: "Взвешу варианты и выберу наиболее устойчивый и удобный.", type: "phlegmatic" },
            { text: "Буду долго сравнивать возможности, обращая внимание на нюансы.", type: "melancholic" }
        ]
    },
    {
        text: "Как ты обычно переживаешь сильное эмоциональное впечатление?",
        answers: [
            { text: "Ярко реагирую, но постепенно переключаюсь на новые впечатления.", type: "sanguine" },
            { text: "Переживаю интенсивно и могу сразу выразить свои эмоции.", type: "choleric" },
            { text: "Стараюсь сохранять внешнее спокойствие и постепенно осмыслить пережитое.", type: "phlegmatic" },
            { text: "Долго возвращаюсь мыслями к этому событию.", type: "melancholic" }
        ]
    },
    {
        text: "Тебе поручили организовать сложное мероприятие.",
        answers: [
            { text: "С удовольствием объединю людей и наполню процесс идеями.", type: "sanguine" },
            { text: "Возьму руководство на себя и распределю задачи.", type: "choleric" },
            { text: "Создам понятный порядок действий и буду следить за стабильностью процесса.", type: "phlegmatic" },
            { text: "Заранее продумaю детали и возможные сложности.", type: "melancholic" }
        ]
    },
    {
        text: "Ты обнаруживаешь, что человек, которому доверял, скрыл от тебя важную информацию.",
        answers: [
            { text: "Постараюсь выяснить обстоятельства и не делать окончательных выводов.", type: "sanguine" },
            { text: "Захочу немедленно выяснить отношения.", type: "choleric" },
            { text: "Сохраню спокойствие и сначала оценю, насколько это важно.", type: "phlegmatic" },
            { text: "Буду болезненно переживать и переосмысливать прежние моменты общения.", type: "melancholic" }
        ]
    },
    {
        text: "Как ты относишься к повторяющейся работе, в которой мало изменений?",
        answers: [
            { text: "Быстро начинаю искать новые способы сделать её интереснее.", type: "sanguine" },
            { text: "Стараюсь выполнить её быстрее и перейти к более значимым задачам.", type: "choleric" },
            { text: "Могу долго заниматься привычным делом без особого дискомфорта.", type: "phlegmatic" },
            { text: "Предпочитаю понимать смысл работы и замечать качество результата.", type: "melancholic" }
        ]
    },
    {
        text: "Представь, что ты попал в спор между двумя близкими людьми.",
        answers: [
            { text: "Попробую разрядить обстановку и переключить их внимание.", type: "sanguine" },
            { text: "Попытаюсь быстро разобраться и предложить конкретное решение.", type: "choleric" },
            { text: "Выслушаю обоих и не стану вмешиваться раньше времени.", type: "phlegmatic" },
            { text: "Постараюсь понять мотивы и чувства каждого.", type: "melancholic" }
        ]
    },
    {
        text: "Что происходит с тобой, когда ты сильно увлечён какой-то идеей?",
        answers: [
            { text: "Энтузиазм быстро захватывает меня, хочется поделиться идеей со всеми.", type: "sanguine" },
            { text: "Я сосредотачиваюсь на цели и стремлюсь воплотить её.", type: "choleric" },
            { text: "Спокойно и последовательно развиваю задумку.", type: "phlegmatic" },
            { text: "Глубоко погружаюсь в идею, представляя множество деталей и вариантов.", type: "melancholic" }
        ]
    },
    {
        text: "В незнакомой группе тебе предлагают высказать мнение первым.",
        answers: [
            { text: "Без особых трудностей выскажу то, что приходит в голову.", type: "sanguine" },
            { text: "Уверенно обозначу позицию и буду готов её защищать.", type: "choleric" },
            { text: "Предпочту сначала услышать остальных.", type: "phlegmatic" },
            { text: "Захочу сначала сформулировать мысль как можно точнее.", type: "melancholic" }
        ]
    },
    {
        text: "Как ты реагируешь на внезапное изменение привычной обстановки?",
        answers: [
            { text: "Воспринимаю это как возможность получить новые впечатления.", type: "sanguine" },
            { text: "Быстро адаптируюсь и стараюсь взять ситуацию под контроль.", type: "choleric" },
            { text: "Мне нужно немного времени, чтобы привыкнуть.", type: "phlegmatic" },
            { text: "Сильно замечаю перемены и долго привыкаю к новой атмосфере.", type: "melancholic" }
        ]
    },
    {
        text: "Как ты чаще всего принимаешь важные решения?",
        answers: [
            { text: "Ориентируюсь на общее впечатление и открывающиеся возможности.", type: "sanguine" },
            { text: "Быстро определяю цель и выбираю наиболее действенный путь.", type: "choleric" },
            { text: "Не тороплюсь и предпочитаю надёжные варианты.", type: "phlegmatic" },
            { text: "Тщательно анализирую последствия и возможные риски.", type: "melancholic" }
        ]
    },
    {
        text: "Ты замечаешь, что твои усилия остались незамеченными.",
        answers: [
            { text: "Не стану долго переживать: для меня важнее сам процесс.", type: "sanguine" },
            { text: "Захочу добиться признания конкретными результатами.", type: "choleric" },
            { text: "Отнесусь спокойно, если сам знаю, что сделал всё хорошо.", type: "phlegmatic" },
            { text: "Могу почувствовать разочарование, даже если не покажу его.", type: "melancholic" }
        ]
    },
    {
        text: "Как ты ведёшь себя в условиях неопределённости?",
        answers: [
            { text: "Воспринимаю неизвестность с любопытством.", type: "sanguine" },
            { text: "Стараюсь как можно быстрее прояснить ситуацию и действовать.", type: "choleric" },
            { text: "Предпочитаю переждать, пока обстоятельства станут понятнее.", type: "phlegmatic" },
            { text: "Мысленно рассматриваю множество возможных сценариев.", type: "melancholic" }
        ]
    },
    {
        text: "Друг приглашает тебя в большую компанию, где ты почти никого не знаешь.",
        answers: [
            { text: "Мне будет интересно познакомиться с новыми людьми.", type: "sanguine" },
            { text: "Я быстро найду себе занятие и смогу проявить инициативу.", type: "choleric" },
            { text: "Буду держаться рядом с теми, кого уже знаю, пока не освоюсь.", type: "phlegmatic" },
            { text: "Сначала понаблюдаю за людьми и общей атмосферой.", type: "melancholic" }
        ]
    },
    {
        text: "Что для тебя сложнее всего в напряжённой ситуации?",
        answers: [
            { text: "Не отвлекаться на другие интересные вещи.", type: "sanguine" },
            { text: "Сдерживать раздражение, когда всё идёт слишком медленно.", type: "choleric" },
            { text: "Заставить себя быстро перестроиться.", type: "phlegmatic" },
            { text: "Не погружаться слишком глубоко в тревожные мысли.", type: "melancholic" }
        ]
    },
    {
        text: "Как ты обычно относишься к собственным ошибкам?",
        answers: [
            { text: "Признаю их и стараюсь двигаться дальше.", type: "sanguine" },
            { text: "Злюсь на себя, но использую это как стимул исправиться.", type: "choleric" },
            { text: "Спокойно принимаю ошибку как часть процесса.", type: "phlegmatic" },
            { text: "Долго анализирую, что именно пошло не так.", type: "melancholic" }
        ]
    },
    {
        text: "Представь, что у тебя есть возможность полностью изменить один аспект своей жизни.",
        answers: [
            { text: "Добавил бы больше новых впечатлений и разнообразия.", type: "sanguine" },
            { text: "Поставил бы масштабную цель и начал активно менять обстоятельства.", type: "choleric" },
            { text: "Создал бы более спокойную и устойчивую повседневность.", type: "phlegmatic" },
            { text: "Стремился бы к внутренней гармонии и более глубокому пониманию себя.", type: "melancholic" }
        ]
    },
    {
        text: "Когда ты сталкиваешься с сильными эмоциями другого человека, что происходит?",
        answers: [
            { text: "Легко включаюсь в его настроение и стараюсь поддержать.", type: "sanguine" },
            { text: "Стараюсь помочь решить проблему и изменить ситуацию.", type: "choleric" },
            { text: "Сохраняю спокойствие и даю человеку возможность выговориться.", type: "phlegmatic" },
            { text: "Глубоко сопереживаю и тонко чувствую его состояние.", type: "melancholic" }
        ]
    },
    {
        text: "Какой внутренний ритм тебе ближе всего?",
        answers: [
            { text: "Подвижный: мне нравится переключаться и жить в потоке впечатлений.", type: "sanguine" },
            { text: "Интенсивный: мне важно чувствовать энергию, движение и результат.", type: "choleric" },
            { text: "Ровный: мне комфортнее сохранять стабильность и последовательность.", type: "phlegmatic" },
            { text: "Глубокий: мне важно иметь время для чувств, размышлений и осмысления.", type: "melancholic" }
        ]
    }
];

const temperaments = {
    sanguine: {
        name: "Сангвиник",
        intro: "Твой профиль указывает на подвижный, гибкий и эмоционально отзывчивый темперамент. Ты можешь быстро включаться в новые обстоятельства, легко переключаться и находить интерес в переменах.",
        strengths: "Адаптивность, живость реакций, открытость новому, способность быстро восстанавливаться после неудач.",
        reactions: "Эмоции могут возникать ярко, но нередко довольно быстро сменяются другими впечатлениями.",
        communication: "Обычно легче включаться в общение, поддерживать разговор и устанавливать новые контакты.",
        stress: "Однообразие, длительная изоляция и отсутствие новых впечатлений могут утомлять.",
        contradictions: "Интерес к множеству возможностей иногда мешает долго удерживать внимание на одной задаче."
    },
    choleric: {
        name: "Холерик",
        intro: "В твоём профиле заметна высокая интенсивность реакций, стремление к действию и выраженная внутренняя энергия. Ты можешь остро реагировать на препятствия и предпочитать активное влияние на обстоятельства.",
        strengths: "Решительность, инициативность, энергичность, способность действовать в сложных ситуациях.",
        reactions: "Переживания могут быть сильными и быстро достигать высокой эмоциональной интенсивности.",
        communication: "В общении может проявляться прямота, инициативность и желание обсуждать вопросы открыто.",
        stress: "Бездействие, неопределённость и ощущение потери контроля могут вызывать напряжение.",
        contradictions: "Стремление действовать быстро иногда вступает в противоречие с необходимостью терпения и учёта чужого темпа."
    },
    phlegmatic: {
        name: "Флегматик",
        intro: "Твой профиль отражает устойчивость, последовательность и относительно ровный эмоциональный ритм. Тебе может быть комфортнее действовать без спешки, сохраняя внутреннюю стабильность.",
        strengths: "Выдержка, надёжность, последовательность, способность сохранять спокойствие и концентрацию.",
        reactions: "Эмоциональные реакции могут развиваться постепенно и не всегда заметны окружающим.",
        communication: "Чаще комфортно спокойное, содержательное общение без необходимости постоянно поддерживать активность.",
        stress: "Резкие перемены, давление и необходимость мгновенно перестраиваться могут требовать дополнительных усилий.",
        contradictions: "Стремление к стабильности иногда затрудняет начало перемен, даже когда они необходимы."
    },
    melancholic: {
        name: "Меланхолик",
        intro: "Твой профиль указывает на чувствительность, глубину переживаний и склонность к тщательному осмыслению происходящего. Ты можешь уделять большое внимание нюансам, эмоциональным оттенкам и внутреннему смыслу событий.",
        strengths: "Внимательность к деталям, эмпатия, рефлексивность, вдумчивость и способность глубоко погружаться в интересующие темы.",
        reactions: "Впечатления могут оставлять длительный эмоциональный след, а события — возвращаться в мыслях спустя время.",
        communication: "Может быть особенно важно доверие, искренность и содержательная близость.",
        stress: "Резкая критика, эмоциональное давление и неопределённость могут переживаться особенно интенсивно.",
        contradictions: "Стремление всё тщательно осмыслить иногда приводит к сомнениям и затрудняет принятие решений."
    }
};

const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const startButton = document.getElementById("start-test");
const questionCounter = document.getElementById("question-counter");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const progressFill = document.getElementById("progress-fill");

const resultTitle = document.getElementById("result-title");
const resultIntro = document.getElementById("result-intro");
const resultDetails = document.getElementById("result-details");

let currentQuestion = 0;
let answerHistory = [];

const backButton = document.getElementById("backQuestion");

const scores = {
    sanguine: 0,
    choleric: 0,
    phlegmatic: 0,
    melancholic: 0
};

startButton.addEventListener("click", () => {
    intro.hidden = true;
    quiz.hidden = false;
    showQuestion();
});

function calculateScores() {
    Object.keys(scores).forEach(type => {
        scores[type] = 0;
    });

    answerHistory.forEach(type => {
        if (type) {
            scores[type]++;
        }
    });
}

function showQuestion() {
    const question = questions[currentQuestion];

    questionCounter.textContent =
        `Вопрос ${currentQuestion + 1} из ${questions.length}`;

    questionText.textContent = question.text;

    progressFill.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    backButton.classList.toggle("hidden", currentQuestion === 0);

    answerOptions.innerHTML = "";

    question.answers.forEach(answer => {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = answer.text;

        button.addEventListener("click", () => {
            answerHistory = answerHistory.slice(0, currentQuestion);
            answerHistory[currentQuestion] = answer.type;

            calculateScores();

            currentQuestion++;

            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                showResult();
            }
        });

        answerOptions.appendChild(button);
    });
}

backButton.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
});

function showResult() {
    quiz.hidden = true;
    result.hidden = false;

    progressFill.style.width = "100%";

    const sorted = Object.entries(scores)
        .sort((a, b) => b[1] - a[1]);

    const highest = sorted[0][1];
    const secondHighest = sorted[1][1];

    const first = temperaments[sorted[0][0]];
    const second = temperaments[sorted[1][0]];

    if (highest === secondHighest) {
        resultTitle.textContent =
            `${first.name} + ${second.name}`;
    } else if (highest - secondHighest <= 2) {
        resultTitle.textContent =
            `${first.name} с чертами ${second.name.toLowerCase()}`;
    } else {
        resultTitle.textContent = first.name;
    }

    resultIntro.textContent = first.intro;

    resultDetails.innerHTML = "";

    const sections = [
        ["Сильные стороны", first.strengths],
        ["Эмоциональные реакции", first.reactions],
        ["Общение", first.communication],
        ["Реакция на стресс", first.stress],
        ["Внутренние противоречия", first.contradictions]
    ];

    sections.forEach(([heading, description]) => {
        const section = document.createElement("div");
        section.className = "result-section";

        const title = document.createElement("h3");
        title.textContent = heading;

        const paragraph = document.createElement("p");
        paragraph.textContent = description;

        section.append(title, paragraph);
        resultDetails.appendChild(section);
    });

    const scalesHeading = document.createElement("h2");
    scalesHeading.textContent = "Твой профиль темперамента";
    scalesHeading.style.marginTop = "35px";
    scalesHeading.style.color = "#e9ddff";

    resultDetails.appendChild(scalesHeading);

    sorted.forEach(([type, score]) => {
        const temperament = temperaments[type];
        const percent = Math.round((score / questions.length) * 100);

        const row = document.createElement("div");
        row.className = "result-scale";

        const heading = document.createElement("h3");
        heading.textContent = temperament.name;

        const labels = document.createElement("div");
        labels.className = "result-scale-labels";

        const value = document.createElement("span");
        value.textContent = `${score} из 30 баллов`;

        const percentage = document.createElement("span");
        percentage.textContent = `${percent}%`;

        labels.append(value, percentage);

        const bar = document.createElement("div");
        bar.className = "result-bar";

        const fill = document.createElement("div");
        fill.className = "result-bar-first";
        fill.style.width = `${percent}%`;

        bar.appendChild(fill);
        row.append(heading, labels, bar);

        resultDetails.appendChild(row);
    });

    const note = document.createElement("p");
    note.textContent =
        "Это ориентировочный профиль по ответам на вопросы, а не диагноз. У человека могут сочетаться черты разных темпераментов.";
    note.style.marginTop = "30px";
    note.style.fontSize = "14px";

    resultDetails.appendChild(note);
}

