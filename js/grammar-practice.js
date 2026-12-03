
const startButton = document.getElementById("grammarStartButton");
const quizStart = document.getElementById("grammarQuizStart");
const quizContainer = document.getElementById("grammarQuizContainer");
const quizResult = document.getElementById("grammarQuizResult");

const questionNumber = document.getElementById("grammarQuestionNumber");
const correctCount = document.getElementById("grammarCorrectCount");
const progressBar = document.getElementById("grammarProgressBar");

const questionCategory = document.getElementById("grammarQuestionCategory");
const questionElement = document.getElementById("grammarQuestion");
const questionHint = document.getElementById("grammarQuestionHint");
const optionsContainer = document.getElementById("grammarOptions");

const feedback = document.getElementById("grammarFeedback");
const nextButton = document.getElementById("grammarNextButton");

const finalScore = document.getElementById("grammarFinalScore");
const accuracy = document.getElementById("grammarAccuracy");
const resultMessage = document.getElementById("grammarResultMessage");
const retryButton = document.getElementById("grammarRetryButton");

const categoryNames = {
    basic: "基礎句型",
    particle: "助詞",
    verb: "動詞與形容詞",
    tense: "時態",
    honorific: "敬語"
};

let grammarData = [];
let quizQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

const QUESTION_TOTAL = 10;

async function loadGrammarQuestions() {
    try {
        const response = await fetch("data/grammar.json");

        if (!response.ok) {
            throw new Error("無法讀取文法資料");
        }

        grammarData = await response.json();

        if (grammarData.length < 4) {
            throw new Error("文法資料不足，至少需要 4 個項目");
        }

        startButton.disabled = false;
        startButton.textContent = "開始測驗";

    } catch (error) {
        startButton.textContent = "題目載入失敗";
        console.error(error);
    }
}

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function createQuestions() {
    const questions = [];

    grammarData.forEach(item => {
        const questionType = Math.random() < 0.5 ? "meaning" : "form";

        if (questionType === "meaning") {
            questions.push({
                type: "meaning",
                grammar: item,
                title: `「${item.title}」的意思是什麼？`,
                hint: `請選出「${item.title}」的正確中文意思。`,
                answer: item.meaning,
                explanation: item.description
            });
        } else {
            questions.push({
                type: "form",
                grammar: item,
                title: `「${item.title}」的正確接續方式是？`,
                hint: "請選出正確的文法接續方式。",
                answer: item.form,
                explanation: item.usage
            });
        }
    });

    return shuffle(questions).slice(0, QUESTION_TOTAL);
}

function startQuiz() {
    quizQuestions = createQuestions();
    currentIndex = 0;
    score = 0;
    answered = false;

    quizStart.hidden = true;
    quizResult.hidden = true;
    quizContainer.hidden = false;

    showQuestion();
}

function showQuestion() {
    answered = false;

    const question = quizQuestions[currentIndex];
    const item = question.grammar;

    questionNumber.textContent =
        `第 ${currentIndex + 1} / ${quizQuestions.length} 題`;

    correctCount.textContent = `答對 ${score} 題`;

    progressBar.style.width =
        `${(currentIndex / quizQuestions.length) * 100}%`;

    questionCategory.textContent =
        categoryNames[item.category] || "其他";

    questionElement.textContent = question.title;
    questionHint.textContent = question.hint;

    feedback.hidden = true;
    nextButton.hidden = true;

    optionsContainer.innerHTML = "";

    const wrongOptions = shuffle(
        grammarData
            .filter(other => other.id !== item.id)
            .map(other => question.type === "meaning"
                ? other.meaning
                : other.form
            )
            .filter(option => option !== question.answer)
    ).filter((value, index, array) => array.indexOf(value) === index);

    const options = shuffle([
        question.answer,
        ...wrongOptions.slice(0, 3)
    ]);

    options.forEach(option => {
        const button = document.createElement("button");
        button.className = "grammar-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(option, question, button);
        });

        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selected, question, selectedButton) {
    if (answered) return;

    answered = true;

    const isCorrect = selected === question.answer;

    if (isCorrect) {
        score++;
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("wrong");
    }

    const allButtons = optionsContainer.querySelectorAll("button");

    allButtons.forEach(button => {
        button.disabled = true;

        if (button.textContent === question.answer) {
            button.classList.add("correct");
        }
    });

    correctCount.textContent = `答對 ${score} 題`;

    feedback.hidden = false;

    if (isCorrect) {
        feedback.className = "grammar-feedback success";
        feedback.innerHTML = `
            <strong>✓ 答對了！</strong>
            <p>${question.explanation}</p>
        `;
    } else {
        feedback.className = "grammar-feedback error";
        feedback.innerHTML = `
            <strong>✗ 答錯了！</strong>
            <p>正確答案：${question.answer}</p>
            <p>${question.explanation}</p>
        `;
    }

    nextButton.textContent =
        currentIndex === quizQuestions.length - 1
            ? "查看測驗結果"
            : "下一題 →";

    nextButton.hidden = false;
}

function nextQuestion() {
    currentIndex++;

    if (currentIndex >= quizQuestions.length) {
        showResult();
        return;
    }

    showQuestion();
}

function showResult() {
    quizContainer.hidden = true;
    quizResult.hidden = false;

    const total = quizQuestions.length;
    const rate = Math.round((score / total) * 100);

    finalScore.textContent = `${score} / ${total}`;
    accuracy.textContent = `${rate}%`;

    if (rate === 100) {
        resultMessage.textContent = "太厲害了！你已經完全掌握這次的文法題目！";
    } else if (rate >= 80) {
        resultMessage.textContent = "表現很好！繼續保持，多練習就能更熟悉韓文文法。";
    } else if (rate >= 60) {
        resultMessage.textContent = "不錯喔！再複習一下錯誤的文法，就會更進步。";
    } else {
        resultMessage.textContent = "別灰心！建議先回到文法學習頁面複習，再挑戰一次。";
    }
}

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
retryButton.addEventListener("click", startQuiz);

loadGrammarQuestions();
