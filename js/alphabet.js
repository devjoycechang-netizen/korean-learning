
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

    // 停止目前語音
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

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

}

// 顯示字母卡片
function renderAlphabetList(items) {

    const list = document.getElementById("alphabetList");

    list.innerHTML = "";

    items.forEach(item => {

        // 卡片外層
        const wrapper = document.createElement("div");
        wrapper.className = "alphabet-card-wrapper";

        // 字母按鈕
        const card = document.createElement("button");

        card.type = "button";
        card.className = "alphabet-card";

        card.innerHTML = `
            <span class="alphabet-character">${item.char}</span>
            <span class="alphabet-roman">${item.roman}</span>
            <span class="alphabet-card-hint">點擊聽發音</span>
        `;

        // 詳細資訊區
        const detail = document.createElement("div");

        detail.className = "alphabet-inline-detail";
        detail.hidden = true;

        detail.innerHTML = `
            <div class="inline-detail-divider"></div>

            <h3>${item.name}</h3>

            <p>
                <strong>羅馬拼音：</strong>
                ${item.roman}
            </p>

            <p>
                <strong>發音說明：</strong>
                ${item.description}
            </p>

            <div class="inline-detail-example">
                <span>發音示範</span>
                <strong>${item.example}</strong>
                <p>${item.exampleRoman}</p>
                <p>${item.exampleMeaning}</p>
            </div>
        `;

        // 點擊字母
        card.addEventListener("click", () => {

            const isSameCharacter =
                selectedCharacter === item;

            // 停止前一個發音
            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }

            // 關閉所有卡片
            document.querySelectorAll(".alphabet-card-wrapper").forEach(
                element => {
                    element.classList.remove("active");

                    const detailArea = element.querySelector(
                        ".alphabet-inline-detail"
                    );

                    if (detailArea) {
                        detailArea.hidden = true;
                    }

                    const button = element.querySelector(
                        ".alphabet-card"
                    );

                    if (button) {
                        button.setAttribute("aria-expanded", "false");
                    }
                }
            );

            // 再次點擊相同字母：收合卡片
            if (isSameCharacter) {

                selectedCharacter = null;
                return;

            }

            // 展開目前卡片
            selectedCharacter = item;

            wrapper.classList.add("active");
            detail.hidden = false;

            card.setAttribute("aria-expanded", "true");

            // 立即播放發音
            speakKorean(item.example);

        });

        wrapper.appendChild(card);
        wrapper.appendChild(detail);

        list.appendChild(wrapper);

    });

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
