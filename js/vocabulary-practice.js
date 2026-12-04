
let allWords = [];
let quizQuestions = [];

let currentQuestionIndex = 0;
let correctCount = 0;
let answered = false;

const quizStart = document.getElementById("quizStart");
const quizContainer = document.getElementById("quizContainer");
const quizResult = document.getElementById("quizResult");

const startButton = document.getElementById("startQuiz");
const nextButton = document.getElementById("nextQuestion");
const restartButton = document.getElementById("restartQuiz");

const questionNumber = document.getElementById("questionNumber");
const quizScore = document.getElementById("quizScore");
const quizProgressFill = document.getElementById("quizProgressFill");

const questionWord = document.getElementById("questionWord");
const questionRoman = document.getElementById("questionRoman");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");

const finalScore = document.getElementById("finalScore");
const finalMessage = document.getElementById("finalMessage");
const finalAccuracy = document.getElementById("finalAccuracy");

const QUESTION_COUNT = 10;

// 讀取單字資料
async function loadQuizWords() {
    try {
        const response = await fetch("data/vocabulary.json");

        if (!response.ok) {
            throw new Error("無法讀取單字資料");
        }

        const data = await response.json();

        allWords = data.flatMap(category =>
            category.items.map(item => ({
                ...item,
                category: category.category,
                categoryName: category.categoryName
            }))
        ).filter(item =>
            item.word && item.roman && item.meaning
        );

        const uniqueMeanings = new Set(
            allWords.map(item => item.meaning)
        );

        if (allWords.length < 4 || uniqueMeanings.size < 4) {
            throw new Error("有效單字或不同中文意思不足，至少需要 4 個。");
        }

        startButton.disabled = false;

    } catch (error) {
        console.error("單字測驗資料載入失敗：", error);

        quizStart.innerHTML = `
            <h3>單字資料載入失敗</h3>
            <p>${error.message}</p>
        `;
    }
}

// 隨機排序
function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// 開始測驗
function startQuiz() {
    if (allWords.length < 4) return;

    const shuffledWords = shuffleArray(allWords);

    // 隨機抽取最多 10 題
    quizQuestions = shuffledWords.slice(
        0,
        Math.min(QUESTION_COUNT, shuffledWords.length)
    );

    currentQuestionIndex = 0;
    correctCount = 0;
    answered = false;

    nextButton.textContent = "下一題";

    quizStart.hidden = true;
    quizResult.hidden = true;
    quizContainer.hidden = false;

    showQuestion();
}

// 顯示題目
function showQuestion() {
    answered = false;

    const question = quizQuestions[currentQuestionIndex];

    questionNumber.textContent =
        `第 ${currentQuestionIndex + 1} / ${quizQuestions.length} 題`;

    quizScore.textContent = `目前答對：${correctCount} 題`;

    quizProgressFill.style.width =
        `${(currentQuestionIndex / quizQuestions.length) * 100}%`;

    questionWord.textContent = question.word;
    questionRoman.textContent = question.roman;

    quizFeedback.textContent = "";
    quizFeedback.className = "quiz-feedback";

    nextButton.hidden = true;
    nextButton.textContent = "下一題";

    quizOptions.innerHTML = "";

    // 排除正確答案，並避免中文意思重複
    const wrongOptions = shuffleArray(
        allWords.filter(item =>
            item.word !== question.word &&
            item.meaning !== question.meaning
        )
    );

    const uniqueWrongOptions = [];
    const usedMeanings = new Set([question.meaning]);

    wrongOptions.forEach(item => {
        if (!usedMeanings.has(item.meaning) &&
            uniqueWrongOptions.length < 3) {

            uniqueWrongOptions.push(item);
            usedMeanings.add(item.meaning);
        }
    });

    const options = shuffleArray([
        question,
        ...uniqueWrongOptions
    ]);

    options.forEach(option => {
        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option.meaning;
        button.dataset.correct =
            option.word === question.word ? "true" : "false";

        button.addEventListener("click", () => {
            checkAnswer(option, question, button);
        });

        quizOptions.appendChild(button);
    });
}

// 檢查答案
function checkAnswer(selected, question, selectedButton) {
    if (answered) return;

    answered = true;

    const buttons = quizOptions.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
    });

    if (selected.word === question.word) {
        correctCount++;

        quizFeedback.textContent = "答對了！做得很好！🎉";
        quizFeedback.classList.add("correct-feedback");

    } else {
        selectedButton.classList.add("wrong");

        quizFeedback.textContent =
            `答錯了！正確答案是：${question.meaning}`;

        quizFeedback.classList.add("wrong-feedback");
    }

    quizScore.textContent = `目前答對：${correctCount} 題`;

    quizProgressFill.style.width =
        `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;

    nextButton.hidden = false;

    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextButton.textContent = "查看測驗結果";
    } else {
        nextButton.textContent = "下一題";
    }
}

// 下一題
function goToNextQuestion() {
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

    finalScore.textContent = `${correctCount} / ${total}`;
    finalAccuracy.textContent = `正確率：${accuracy}%`;

    if (accuracy === 100) {
        finalMessage.textContent = "太厲害了！全部答對！";
    } else if (accuracy >= 80) {
        finalMessage.textContent = "表現很好，繼續保持！";
    } else if (accuracy >= 60) {
        finalMessage.textContent = "不錯喔！再多練習幾次會更熟悉。";
    } else {
        finalMessage.textContent = "別灰心！回到單字學習頁面複習一下吧。";
    }
}

// 重新測驗
function restartQuiz() {
    currentQuestionIndex = 0;
    correctCount = 0;
    answered = false;
    quizQuestions = [];

    quizOptions.innerHTML = "";
    quizFeedback.textContent = "";
    quizScore.textContent = "目前答對：0 題";
    quizProgressFill.style.width = "0%";

    nextButton.textContent = "下一題";
    nextButton.hidden = true;

    quizResult.hidden = true;
    quizContainer.hidden = true;
    quizStart.hidden = false;
}

// 綁定按鈕
startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", restartQuiz);

// 初始化
startButton.disabled = true;
loadQuizWords();
