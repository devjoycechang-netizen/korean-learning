
const quizSetup = document.getElementById("quizSetup");
const quizContainer = document.getElementById("quizContainer");
const quizResult = document.getElementById("quizResult");

const startQuizButton = document.getElementById("startQuizButton");
const nextQuizButton = document.getElementById("nextQuizButton");
const retryQuizButton = document.getElementById("retryQuizButton");
const backSetupButton = document.getElementById("backSetupButton");

const quizProgressText = document.getElementById("quizProgressText");
const quizScoreText = document.getElementById("quizScoreText");
const quizProgressBar = document.getElementById("quizProgressBar");

const quizCategoryLabel = document.getElementById("quizCategoryLabel");
const quizQuestion = document.getElementById("quizQuestion");
const quizQuestionDescription = document.getElementById("quizQuestionDescription");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");

const finalScore = document.getElementById("finalScore");
const finalCorrectCount = document.getElementById("finalCorrectCount");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalComment = document.getElementById("finalComment");
const categoryResult = document.getElementById("categoryResult");

const categoryNames = {
    alphabet: "韓文字母",
    vocabulary: "單字",
    grammar: "文法",
    conversation: "日常會話"
};

let questionBank = [];
let quizQuestions = [];
let currentQuestionIndex = 0;
let correctCount = 0;
let categoryScores = {};
let selectedCategories = [];
let totalQuestions = 10;
let answered = false;


// 隨機排序
function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// 從 JSON 中尋找符合條件的資料
function collectItems(data, condition) {
    const result = [];

    function search(value) {
        if (Array.isArray(value)) {
            value.forEach(item => search(item));
            return;
        }

        if (!value || typeof value !== "object") {
            return;
        }

        if (condition(value)) {
            result.push(value);
        }

        Object.values(value).forEach(item => {
            if (item && typeof item === "object") {
                search(item);
            }
        });
    }

    search(data);

    return result;
}


// 載入測驗資料
async function loadQuizData() {
    try {
        const [
            alphabetResponse,
            vocabularyResponse,
            grammarResponse,
            conversationResponse
        ] = await Promise.all([
            fetch("data/alphabet.json"),
            fetch("data/vocabulary.json"),
            fetch("data/grammar.json"),
            fetch("data/conversation.json")
        ]);

        if (
            !alphabetResponse.ok ||
            !vocabularyResponse.ok ||
            !grammarResponse.ok ||
            !conversationResponse.ok
        ) {
            throw new Error("部分測驗資料讀取失敗");
        }

        const alphabetData = await alphabetResponse.json();
        const vocabularyData = await vocabularyResponse.json();
        const grammarData = await grammarResponse.json();
        const conversationData = await conversationResponse.json();

        questionBank = [
            ...createAlphabetQuestions(alphabetData),
            ...createVocabularyQuestions(vocabularyData),
            ...createGrammarQuestions(grammarData),
            ...createConversationQuestions(conversationData)
        ];

        if (questionBank.length === 0) {
            throw new Error("沒有讀取到任何測驗題目");
        }

        startQuizButton.disabled = false;
        startQuizButton.textContent = "開始測驗";

    } catch (error) {
        console.error("綜合測驗資料載入失敗：", error);

        startQuizButton.disabled = true;
        startQuizButton.textContent = "測驗資料載入失敗";

        alert("測驗資料載入失敗，請確認 data 資料夾中的 JSON 檔案。");
    }
}


// 建立韓文字母題目
function createAlphabetQuestions(data) {
    const items = collectItems(
        data,
        item => item.char && item.roman
    );

    return items.map(item => ({
        category: "alphabet",
        question: `「${item.char}」的羅馬拼音是？`,
        description: item.description || "",
        answer: item.roman,
        explanation: `${item.char} 的羅馬拼音為 ${item.roman}。`
    }));
}


// 建立單字題目
function createVocabularyQuestions(data) {
    const items = collectItems(
        data,
        item => item.word && item.meaning
    );

    return items.map(item => ({
        category: "vocabulary",
        question: `「${item.word}」的中文意思是？`,
        description: item.roman
            ? `羅馬拼音：${item.roman}`
            : "",
        answer: item.meaning,
        explanation: `${item.word}（${item.roman || ""}）：${item.meaning}`
    }));
}


// 建立文法題目
function createGrammarQuestions(data) {
    const items = collectItems(
        data,
        item => item.title && (item.meaning || item.form)
    );

    const questions = [];

    items.forEach(item => {

        // 文法意思題
        if (item.meaning) {
            questions.push({
                category: "grammar",
                question: `「${item.title}」的意思是什麼？`,
                description: item.description || "",
                answer: item.meaning,
                explanation: `${item.title}：${item.meaning}`
            });
        }

        // 文法接續方式題
        if (item.form) {
            questions.push({
                category: "grammar",
                question: `「${item.title}」的接續方式是？`,
                description: item.usage || "",
                answer: item.form,
                explanation: `${item.title}：${item.form}`
            });
        }
    });

    return questions;
}


// 建立日常會話題目
function createConversationQuestions(data) {
    const items = collectItems(
        data,
        item => item.korean && item.meaning
    );

    return items.map(item => ({
        category: "conversation",
        question: `「${item.korean}」的中文意思是？`,
        description: item.roman
            ? `羅馬拼音：${item.roman}`
            : "",
        answer: item.meaning,
        explanation: `${item.korean}：${item.meaning}`
    }));
}


// 建立每題的四個選項
function prepareQuestionOptions(question, allQuestions) {

    // 取得不重複的錯誤答案
    const wrongAnswers = [
        ...new Set(
            allQuestions
                .filter(item =>
                    item.answer &&
                    item.answer !== question.answer
                )
                .map(item => item.answer)
        )
    ];

    // 正確答案加上三個不同的錯誤答案
    const choices = shuffle([
        question.answer,
        ...shuffle(wrongAnswers).slice(0, 3)
    ]);

    return {
        ...question,
        choices
    };
}


// 開始測驗
function startQuiz() {

    selectedCategories = Array.from(
        document.querySelectorAll(
            'input[name="quizCategory"]:checked'
        )
    ).map(input => input.value);

    if (selectedCategories.length === 0) {
        alert("請至少選擇一種測驗範圍！");
        return;
    }

    totalQuestions = Number(
        document.getElementById("questionCount").value
    ) || 10;

    const availableQuestions = questionBank.filter(item =>
        selectedCategories.includes(item.category)
    );

    // 確認題目數量
    if (availableQuestions.length < 4) {
        alert("目前選擇的範圍題目不足，請選擇其他分類。");
        return;
    }

    // 確認是否有足夠的不同答案
    const uniqueAnswers = new Set(
        availableQuestions.map(item => item.answer)
    );

    if (uniqueAnswers.size < 4) {
        alert("目前選擇的範圍不足以提供四個不同選項，請選擇其他分類。");
        return;
    }

    // 隨機抽取題目
    const selectedQuestions = shuffle(availableQuestions)
        .slice(0, Math.min(totalQuestions, availableQuestions.length));

    quizQuestions = selectedQuestions.map(question =>
        prepareQuestionOptions(question, availableQuestions)
    );

    currentQuestionIndex = 0;
    correctCount = 0;
    answered = false;
    categoryScores = {};

    selectedCategories.forEach(category => {
        categoryScores[category] = {
            total: 0,
            correct: 0
        };
    });

    quizSetup.hidden = true;
    quizResult.hidden = true;
    quizContainer.hidden = false;

    showQuestion();
}


// 顯示題目
function showQuestion() {
    answered = false;

    const question = quizQuestions[currentQuestionIndex];

    quizProgressText.textContent =
        `第 ${currentQuestionIndex + 1} / ${quizQuestions.length} 題`;

    quizScoreText.textContent = `答對 ${correctCount} 題`;

    quizProgressBar.style.width =
        `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;

    quizCategoryLabel.textContent =
        categoryNames[question.category] || question.category;

    quizQuestion.textContent = question.question || "題目資料異常";

    quizQuestionDescription.textContent =
        question.description || "";

    quizOptions.innerHTML = "";

    quizFeedback.hidden = true;
    quizFeedback.textContent = "";

    nextQuizButton.hidden = true;

    question.choices.forEach(option => {
        const button = document.createElement("button");

        button.className = "comprehensive-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(option, question, button);
        });

        quizOptions.appendChild(button);
    });
}


// 判斷答案
function checkAnswer(selectedAnswer, question, selectedButton) {
    if (answered) return;

    answered = true;

    const buttons = quizOptions.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === question.answer) {
            button.classList.add("correct");
        }
    });

    const isCorrect = selectedAnswer === question.answer;

    if (isCorrect) {
        correctCount++;
        categoryScores[question.category].correct++;

        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("wrong");
    }

    categoryScores[question.category].total++;

    quizScoreText.textContent = `答對 ${correctCount} 題`;

    quizFeedback.hidden = false;

    quizFeedback.className = isCorrect
        ? "comprehensive-feedback correct-feedback"
        : "comprehensive-feedback wrong-feedback";

    quizFeedback.textContent =
        `${isCorrect ? "答對了！" : "答錯了！"} ${question.explanation}`;

    nextQuizButton.hidden = false;

    nextQuizButton.textContent =
        currentQuestionIndex === quizQuestions.length - 1
            ? "查看測驗結果"
            : "下一題";
}


// 下一題
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex >= quizQuestions.length) {
        showResult();
        return;
    }

    showQuestion();
}


// 顯示測驗結果
function showResult() {
    quizContainer.hidden = true;
    quizResult.hidden = false;

    const total = quizQuestions.length;
    const accuracy = Math.round((correctCount / total) * 100);
    const score = Math.round((correctCount / total) * 100);

    finalScore.textContent = score;
    finalCorrectCount.textContent =
        `答對 ${correctCount} 題，共 ${total} 題`;

    finalAccuracy.textContent = `正確率：${accuracy}%`;

    if (accuracy === 100) {
        finalComment.textContent =
            "太厲害了！全部答對，繼續保持！";
    } else if (accuracy >= 80) {
        finalComment.textContent =
            "表現非常好！已經掌握大部分內容。";
    } else if (accuracy >= 60) {
        finalComment.textContent =
            "不錯喔！再多複習幾次會更熟悉。";
    } else {
        finalComment.textContent =
            "繼續加油！建議回到學習頁面複習。";
    }

    categoryResult.innerHTML = "<h3>各分類答題狀況</h3>";

    Object.entries(categoryScores).forEach(([category, result]) => {
        if (result.total === 0) return;

        const percentage = Math.round(
            (result.correct / result.total) * 100
        );

        const row = document.createElement("div");
        row.className = "category-result-row";

        const name = document.createElement("span");
        name.textContent = categoryNames[category];

        const scoreText = document.createElement("strong");
        scoreText.textContent =
            `${result.correct} / ${result.total}（${percentage}%）`;

        row.append(name, scoreText);
        categoryResult.appendChild(row);
    });
}


// 返回測驗設定
function returnToSetup() {
    quizContainer.hidden = true;
    quizResult.hidden = true;
    quizSetup.hidden = false;
}


// 按鈕事件
startQuizButton.addEventListener("click", startQuiz);
nextQuizButton.addEventListener("click", nextQuestion);
retryQuizButton.addEventListener("click", startQuiz);
backSetupButton.addEventListener("click", returnToSetup);


// 載入資料
loadQuizData();
