
let alphabetData = [];
let currentCategory = "";
let selectedCharacter = null;

// 讀取韓文字母 JSON
async function loadAlphabet() {
    try {
        const response = await fetch("data/alphabet.json");

        if (!response.ok) {
            throw new Error("無法讀取字母資料");
        }

        alphabetData = await response.json();

        renderAlphabetTabs();

        if (alphabetData.length > 0) {
            selectCategory(alphabetData[0].category);
        }

    } catch (error) {
        document.getElementById("alphabetList").innerHTML =
            "<p>字母資料載入失敗，請確認 JSON 檔案。</p>";

        console.error(error);
    }
}

// 產生分類按鈕
function renderAlphabetTabs() {

    const tabs = document.getElementById("alphabetTabs");

    tabs.innerHTML = "";

    alphabetData.forEach(category => {

        const button = document.createElement("button");

        button.className = "alphabet-tab";
        button.textContent = category.category;

        button.addEventListener("click", () => {
            selectCategory(category.category);
        });

        tabs.appendChild(button);

    });

}

// 切換分類
function selectCategory(categoryName) {

    currentCategory = categoryName;
    selectedCharacter = null;

    document.querySelectorAll(".alphabet-tab").forEach(button => {

        button.classList.toggle(
            "active",
            button.textContent === categoryName
        );

    });

    const category = alphabetData.find(
        item => item.category === categoryName
    );

    if (!category) return;

    renderAlphabetList(category.items);

    document.getElementById("alphabetDetail").innerHTML =
        "<p>請點選上方任一個字母，查看詳細資訊。</p>";

}

// 顯示字母卡片
function renderAlphabetList(items) {

    const list = document.getElementById("alphabetList");

    list.innerHTML = "";

    items.forEach(item => {

        const card = document.createElement("button");

        card.className = "alphabet-card";
        card.innerHTML = `
            <span class="alphabet-character">${item.char}</span>
            <span class="alphabet-roman">${item.roman}</span>
        `;

        card.addEventListener("click", () => {

            selectedCharacter = item;

            document.querySelectorAll(".alphabet-card").forEach(
                element => element.classList.remove("active")
            );

            card.classList.add("active");

            showAlphabetDetail(item);

        });

        list.appendChild(card);

    });

}

// 顯示字母詳細資訊
function showAlphabetDetail(item) {

    const detail = document.getElementById("alphabetDetail");

    detail.innerHTML = `
        <div class="detail-character">${item.char}</div>

        <h2>${item.name}</h2>

        <div class="detail-info">

            <p>
                <strong>羅馬拼音：</strong>
                ${item.roman}
            </p>

            <p>
                <strong>發音說明：</strong>
                ${item.description}
            </p>

            <div class="detail-example">
                <span>發音示範</span>
                <strong>${item.example}</strong>
                <p>${item.exampleRoman}</p>
                <p>${item.exampleMeaning}</p>
            </div>

            <button class="speak-button" id="speakButton">
                🔊 播放韓文發音
            </button>

        </div>
    `;

    document.getElementById("speakButton").addEventListener(
        "click",
        () => speakKorean(item.example)
    );

}

// 播放韓文語音
function speakKorean(text) {

    if (!("speechSynthesis" in window)) {
        alert("目前瀏覽器不支援語音播放功能。");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "ko-KR";
    speech.rate = 0.75;
    speech.pitch = 1;

    const voices = window.speechSynthesis.getVoices();

    const koreanVoice = voices.find(
        voice => voice.lang.toLowerCase() === "ko-kr"
    );

    if (koreanVoice) {
        speech.voice = koreanVoice;
    }

    window.speechSynthesis.speak(speech);

}

// 初始化
document.addEventListener("DOMContentLoaded", () => {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.getVoices();
    }

    loadAlphabet();

});
