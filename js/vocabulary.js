
let vocabularyData = [];
let currentCategory = "all";
let selectedWord = null;

const vocabularyTabs = document.getElementById("vocabularyTabs");
const vocabularyList = document.getElementById("vocabularyList");
const vocabularyDetail = document.getElementById("vocabularyDetail");
const vocabularyCount = document.getElementById("vocabularyCount");
const vocabularySearch = document.getElementById("vocabularySearch");

// 讀取 JSON 單字資料
async function loadVocabulary() {
    try {
        const response = await fetch("data/vocabulary.json");

        if (!response.ok) {
            throw new Error("無法讀取單字資料");
        }

        vocabularyData = await response.json();

        renderVocabularyTabs();
        renderVocabularyList();

    } catch (error) {
        console.error("單字資料載入失敗：", error);
        vocabularyList.textContent = "單字資料載入失敗，請確認 vocabulary.json 是否正確。";
    }
}

// 取得全部單字
function getAllVocabulary() {
    return vocabularyData.flatMap(category =>
        category.items.map(item => ({
            ...item,
            category: category.category,
            categoryName: category.categoryName
        }))
    );
}

// 建立分類按鈕
function renderVocabularyTabs() {
    vocabularyTabs.innerHTML = "";

    const allButton = document.createElement("button");
    allButton.textContent = "全部單字";
    allButton.className = currentCategory === "all" ? "active" : "";

    allButton.addEventListener("click", () => {
        currentCategory = "all";
        renderVocabularyTabs();
        renderVocabularyList();
        resetVocabularyDetail();
    });

    vocabularyTabs.appendChild(allButton);

    vocabularyData.forEach(category => {
        const button = document.createElement("button");

        button.textContent = category.categoryName;
        button.className =
            currentCategory === category.category ? "active" : "";

        button.addEventListener("click", () => {
            currentCategory = category.category;
            renderVocabularyTabs();
            renderVocabularyList();
            resetVocabularyDetail();
        });

        vocabularyTabs.appendChild(button);
    });
}

// 取得目前篩選的單字
function getFilteredVocabulary() {
    let words = getAllVocabulary();

    if (currentCategory !== "all") {
        words = words.filter(item =>
            item.category === currentCategory
        );
    }

    const keyword = vocabularySearch.value.trim().toLowerCase();

    if (keyword) {
        words = words.filter(item =>
            item.word.toLowerCase().includes(keyword) ||
            item.roman.toLowerCase().includes(keyword) ||
            item.meaning.toLowerCase().includes(keyword)
        );
    }

    return words;
}

// 顯示單字卡片
function renderVocabularyList() {
    const words = getFilteredVocabulary();

    vocabularyCount.textContent = words.length;
    vocabularyList.innerHTML = "";

    if (words.length === 0) {
        vocabularyList.textContent = "找不到符合條件的單字。";
        return;
    }

    words.forEach(item => {
        const card = document.createElement("button");
        card.className = "vocabulary-card";

        const word = document.createElement("span");
        word.className = "vocabulary-card-word";
        word.textContent = item.word;

        const roman = document.createElement("span");
        roman.className = "vocabulary-card-roman";
        roman.textContent = item.roman;

        const meaning = document.createElement("span");
        meaning.className = "vocabulary-card-meaning";
        meaning.textContent = item.meaning;

        card.append(word, roman, meaning);

        card.addEventListener("click", () => {
            showVocabularyDetail(item);
        });

        vocabularyList.appendChild(card);
    });
}

// 顯示單字詳細資訊
function showVocabularyDetail(item) {
    selectedWord = item;

    vocabularyDetail.innerHTML = "";

    const word = document.createElement("div");
    word.className = "vocabulary-detail-word";
    word.textContent = item.word;

    const roman = document.createElement("h3");
    roman.textContent = item.roman;

    const meaning = document.createElement("p");
    meaning.className = "vocabulary-detail-meaning";
    meaning.textContent = `中文意思：${item.meaning}`;

    const category = document.createElement("p");
    category.textContent = `分類：${item.categoryName}`;

    const description = document.createElement("p");
    description.textContent = item.description;

    const playButton = document.createElement("button");
    playButton.className = "primary-btn";
    playButton.textContent = "🔊 播放發音";

    playButton.addEventListener("click", () => {
        speakVocabulary(item.word);
    });

    vocabularyDetail.append(
        word,
        roman,
        meaning,
        category,
        description,
        playButton
    );
}

// 清除詳細資訊
function resetVocabularyDetail() {
    selectedWord = null;

    vocabularyDetail.innerHTML = `
        <div class="vocabulary-detail-word">가</div>
        <h3>請選擇一個單字</h3>
        <p>點擊上方單字卡片，即可查看詳細資訊。</p>
    `;
}

// 播放韓文單字
function speakVocabulary(word) {
    if (!("speechSynthesis" in window)) {
        alert("目前瀏覽器不支援語音播放功能。");
        return;
    }

    const voices = window.speechSynthesis.getVoices();

    const koreanVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith("ko")
    );

    if (!koreanVoice) {
        alert("目前找不到韓文語音，暫時無法播放。");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "ko-KR";
    speech.voice = koreanVoice;
    speech.rate = 0.8;

    window.speechSynthesis.speak(speech);
}

// 搜尋單字
vocabularySearch.addEventListener("input", () => {
    renderVocabularyList();
    resetVocabularyDetail();
});

// 初始化
loadVocabulary();
