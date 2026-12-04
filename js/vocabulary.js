
let vocabularyData = [];
let currentCategory = "all";
let selectedWord = null;

const vocabularyTabs = document.getElementById("vocabularyTabs");
const vocabularyList = document.getElementById("vocabularyList");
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
        vocabularyList.textContent =
            "單字資料載入失敗，請確認 vocabulary.json 是否正確。";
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
        closeVocabularyDetail();
        currentCategory = "all";
        renderVocabularyTabs();
        renderVocabularyList();
    });

    vocabularyTabs.appendChild(allButton);

    vocabularyData.forEach(category => {
        const button = document.createElement("button");

        button.textContent = category.categoryName;
        button.className =
            currentCategory === category.category ? "active" : "";

        button.addEventListener("click", () => {
            closeVocabularyDetail();
            currentCategory = category.category;
            renderVocabularyTabs();
            renderVocabularyList();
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
        const wrapper = document.createElement("div");
        wrapper.className = "vocabulary-card-wrapper";

        const card = document.createElement("button");
        card.className = "vocabulary-card";
        card.type = "button";
        card.setAttribute("aria-expanded", "false");

        const word = document.createElement("span");
        word.className = "vocabulary-card-word";
        word.textContent = item.word;

        const roman = document.createElement("span");
        roman.className = "vocabulary-card-roman";
        roman.textContent = item.roman;

        const meaning = document.createElement("span");
        meaning.className = "vocabulary-card-meaning";
        meaning.textContent = item.meaning;

        const hint = document.createElement("span");
        hint.className = "vocabulary-card-hint";
        hint.textContent = "點擊聽發音";

        card.append(word, roman, meaning, hint);

        const detail = document.createElement("div");
        detail.className = "vocabulary-inline-detail";
        detail.hidden = true;

        const divider = document.createElement("div");
        divider.className = "vocabulary-inline-divider";

        const category = document.createElement("p");
        category.innerHTML = `<strong>分類：</strong>${item.categoryName}`;

        const description = document.createElement("p");
        description.textContent = item.description;

        detail.append(divider, category, description);

        card.addEventListener("click", () => {

            // 再次點擊同一張卡片：重新播放，不收合
            if (selectedWord === item) {
                speakVocabulary(item.word);
                return;
            }

            // 點擊其他單字：切換卡片並播放
            openVocabularyDetail(item, wrapper, detail, card);
        });

        wrapper.append(card, detail);
        vocabularyList.appendChild(wrapper);
    });
}

// 展開單字資訊並播放
function openVocabularyDetail(item, wrapper, detail, card) {
    closeVocabularyDetail();

    selectedWord = item;

    wrapper.classList.add("active");
    card.classList.add("active");
    card.setAttribute("aria-expanded", "true");
    detail.hidden = false;

    speakVocabulary(item.word);
}

// 收合目前展開的單字
function closeVocabularyDetail() {
    window.speechSynthesis?.cancel();

    document.querySelectorAll(".vocabulary-card-wrapper").forEach(wrapper => {
        wrapper.classList.remove("active");

        const card = wrapper.querySelector(".vocabulary-card");
        const detail = wrapper.querySelector(".vocabulary-inline-detail");

        if (card) {
            card.classList.remove("active");
            card.setAttribute("aria-expanded", "false");
        }

        if (detail) {
            detail.hidden = true;
        }
    });

    selectedWord = null;
}

// 播放韓文單字
function speakVocabulary(word) {
    if (!("speechSynthesis" in window)) {
        alert("目前瀏覽器不支援語音播放功能。");
        return;
    }

    window.speechSynthesis.cancel();

    const voices = window.speechSynthesis.getVoices();

    const koreanVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith("ko")
    );

    if (!koreanVoice) {
        alert("目前找不到韓文語音，暫時無法播放。");
        return;
    }

    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "ko-KR";
    speech.voice = koreanVoice;
    speech.rate = 0.8;

    window.speechSynthesis.speak(speech);
}

// 搜尋單字
vocabularySearch.addEventListener("input", () => {
    closeVocabularyDetail();
    renderVocabularyList();
});

// 初始化
loadVocabulary();
