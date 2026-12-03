
const pronunciationData = [
    {
        category: "basic",
        title: "基本拼讀",
        description: "練習基本子音與母音的組合。",
        items: [
            { char: "가", roman: "ga", sound: "ㄍ＋ㅏ", description: "基本音節練習" },
            { char: "나", roman: "na", sound: "ㄴ＋ㅏ", description: "基本音節練習" },
            { char: "다", roman: "da", sound: "ㄷ＋ㅏ", description: "基本音節練習" },
            { char: "라", roman: "ra", sound: "ㄹ＋ㅏ", description: "基本音節練習" },
            { char: "마", roman: "ma", sound: "ㅁ＋ㅏ", description: "基本音節練習" },
            { char: "바", roman: "ba", sound: "ㅂ＋ㅏ", description: "基本音節練習" },
            { char: "사", roman: "sa", sound: "ㅅ＋ㅏ", description: "基本音節練習" },
            { char: "아", roman: "a", sound: "ㅇ＋ㅏ", description: "母音前的ㅇ不發音" },
            { char: "자", roman: "ja", sound: "ㅈ＋ㅏ", description: "基本音節練習" },
            { char: "차", roman: "cha", sound: "ㅊ＋ㅏ", description: "基本音節練習" },
            { char: "카", roman: "ka", sound: "ㅋ＋ㅏ", description: "基本音節練習" },
            { char: "타", roman: "ta", sound: "ㅌ＋ㅏ", description: "基本音節練習" },
            { char: "파", roman: "pa", sound: "ㅍ＋ㅏ", description: "基本音節練習" },
            { char: "하", roman: "ha", sound: "ㅎ＋ㅏ", description: "基本音節練習" },
            { char: "거", roman: "geo", sound: "ㄱ＋ㅓ", description: "子音與母音組合" },
            { char: "너", roman: "neo", sound: "ㄴ＋ㅓ", description: "子音與母音組合" },
            { char: "더", roman: "deo", sound: "ㄷ＋ㅓ", description: "子音與母音組合" },
            { char: "러", roman: "reo", sound: "ㄹ＋ㅓ", description: "子音與母音組合" },
            { char: "머", roman: "meo", sound: "ㅁ＋ㅓ", description: "子音與母音組合" },
            { char: "버", roman: "beo", sound: "ㅂ＋ㅓ", description: "子音與母音組合" }
        ]
    },
    {
        category: "double",
        title: "雙子音拼讀",
        description: "練習緊音子音與母音的組合。",
        items: [
            { char: "까", roman: "kka", sound: "ㄲ＋ㅏ", description: "雙子音練習" },
            { char: "따", roman: "tta", sound: "ㄸ＋ㅏ", description: "雙子音練習" },
            { char: "빠", roman: "ppa", sound: "ㅃ＋ㅏ", description: "雙子音練習" },
            { char: "싸", roman: "ssa", sound: "ㅆ＋ㅏ", description: "雙子音練習" },
            { char: "짜", roman: "jja", sound: "ㅉ＋ㅏ", description: "雙子音練習" },
            { char: "께", roman: "kke", sound: "ㄲ＋ㅔ", description: "雙子音練習" },
            { char: "또", roman: "tto", sound: "ㄸ＋ㅗ", description: "雙子音練習" },
            { char: "뽀", roman: "ppo", sound: "ㅃ＋ㅗ", description: "雙子音練習" },
            { char: "쏘", roman: "sso", sound: "ㅆ＋ㅗ", description: "雙子音練習" },
            { char: "쪼", roman: "jjo", sound: "ㅉ＋ㅗ", description: "雙子音練習" }
        ]
    },
    {
        category: "batchim",
        title: "收音拼讀",
        description: "練習音節下方有收音的發音。",
        items: [
            { char: "간", roman: "gan", sound: "ㄱ＋ㅏ＋ㄴ", description: "ㄴ收音" },
            { char: "감", roman: "gam", sound: "ㄱ＋ㅏ＋ㅁ", description: "ㅁ收音" },
            { char: "강", roman: "gang", sound: "ㄱ＋ㅏ＋ㅇ", description: "ㅇ收音" },
            { char: "갈", roman: "gal", sound: "ㄱ＋ㅏ＋ㄹ", description: "ㄹ收音" },
            { char: "갑", roman: "gap", sound: "ㄱ＋ㅏ＋ㅂ", description: "ㅂ收音" },
            { char: "갓", roman: "gat", sound: "ㄱ＋ㅏ＋ㅅ", description: "ㅅ收音" },
            { char: "각", roman: "gak", sound: "ㄱ＋ㅏ＋ㄱ", description: "ㄱ收音" },
            { char: "눈", roman: "nun", sound: "ㄴ＋ㅜ＋ㄴ", description: "ㄴ收音" },
            { char: "물", roman: "mul", sound: "ㅁ＋ㅜ＋ㄹ", description: "ㄹ收音" },
            { char: "밥", roman: "bap", sound: "ㅂ＋ㅏ＋ㅂ", description: "ㅂ收音" },
            { char: "옷", roman: "ot", sound: "ㅇ＋ㅗ＋ㅅ", description: "ㅅ收音" },
            { char: "집", roman: "jip", sound: "ㅈ＋ㅣ＋ㅂ", description: "ㅂ收音" }
        ]
    },
    {
        category: "compound",
        title: "複合母音拼讀",
        description: "練習子音與複合母音的組合。",
        items: [
            { char: "과", roman: "gwa", sound: "ㄱ＋ㅘ", description: "複合母音ㅘ" },
            { char: "괘", roman: "gwae", sound: "ㄱ＋ㅙ", description: "複合母音ㅙ" },
            { char: "괴", roman: "goe", sound: "ㄱ＋ㅚ", description: "複合母音ㅚ" },
            { char: "귀", roman: "gwi", sound: "ㄱ＋ㅟ", description: "複合母音ㅟ" },
            { char: "궈", roman: "gwo", sound: "ㄱ＋ㅝ", description: "複合母音ㅝ" },
            { char: "궤", roman: "gwe", sound: "ㄱ＋ㅞ", description: "複合母音ㅞ" },
            { char: "의", roman: "ui", sound: "ㅇ＋ㅢ", description: "複合母音ㅢ" },
            { char: "뇌", roman: "noe", sound: "ㄴ＋ㅚ", description: "複合母音ㅚ" },
            { char: "뭐", roman: "mwo", sound: "ㅁ＋ㅝ", description: "複合母音ㅝ" },
            { char: "왜", roman: "wae", sound: "ㅇ＋ㅙ", description: "複合母音ㅙ" }
        ]
    }
];

const pronunciationTabs = document.getElementById("pronunciationTabs");
const pronunciationList = document.getElementById("pronunciationList");
const pronunciationDetail = document.getElementById("pronunciationDetail");
const pronunciationDescription = document.getElementById("pronunciationDescription");
const randomButton = document.getElementById("randomPronunciation");

let currentCategory = "basic";
let selectedItem = null;

// 建立分類按鈕
function renderPronunciationTabs() {
    pronunciationTabs.innerHTML = "";

    pronunciationData.forEach(category => {
        const button = document.createElement("button");

        button.textContent = category.title;
        button.className = category.category === currentCategory ? "active" : "";

        button.addEventListener("click", () => {
            currentCategory = category.category;
            renderPronunciationTabs();
            renderPronunciationList();
            resetPronunciationDetail();
        });

        pronunciationTabs.appendChild(button);
    });
}

// 取得目前分類
function getCurrentCategory() {
    return pronunciationData.find(
        category => category.category === currentCategory
    );
}

// 顯示音節卡片
function renderPronunciationList() {
    const category = getCurrentCategory();

    pronunciationDescription.textContent = category.description;
    pronunciationList.innerHTML = "";

    category.items.forEach(item => {
        const card = document.createElement("button");

        card.className = "pronunciation-card";
        card.innerHTML = `
            <span class="pronunciation-card-char">${item.char}</span>
            <span class="pronunciation-card-roman">${item.roman}</span>
        `;

        card.addEventListener("click", () => {
            showPronunciationDetail(item);
        });

        pronunciationList.appendChild(card);
    });
}

// 顯示選取音節資訊
function showPronunciationDetail(item) {
    selectedItem = item;

    pronunciationDetail.innerHTML = `
        <div class="pronunciation-character">${item.char}</div>
        <h3>${item.roman}</h3>
        <p>組合方式：${item.sound}</p>
        <p>${item.description}</p>
        <button class="primary-btn" id="playPronunciation">
            🔊 播放發音
        </button>
    `;

    document.getElementById("playPronunciation")
        .addEventListener("click", () => {
            speakKorean(item.char);
        });

    // 選取音節後也自動播放
    speakKorean(item.char);
}

// 重設詳細資訊
function resetPronunciationDetail() {
    selectedItem = null;

    pronunciationDetail.innerHTML = `
        <div class="pronunciation-character">가</div>
        <h3>請選擇一個音節</h3>
        <p>點擊上方音節卡片，即可查看發音資訊。</p>
    `;
}

// 播放韓文發音
function speakKorean(text) {
    if (!("speechSynthesis" in window)) {
        alert("目前瀏覽器不支援語音播放功能。");
        return;
    }

    const voices = window.speechSynthesis.getVoices();

    const koreanVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith("ko")
    );

    if (!koreanVoice) {
        alert("目前找不到韓文語音，請先安裝韓文語音套件。");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "ko-KR";
    speech.voice = koreanVoice;
    speech.rate = 0.8;

    window.speechSynthesis.speak(speech);
}

// 隨機抽取音節
function randomPronunciation() {
    const category = getCurrentCategory();

    const randomIndex = Math.floor(
        Math.random() * category.items.length
    );

    const item = category.items[randomIndex];

    showPronunciationDetail(item);
}

// 初始化
randomButton.addEventListener("click", randomPronunciation);

renderPronunciationTabs();
renderPronunciationList();
