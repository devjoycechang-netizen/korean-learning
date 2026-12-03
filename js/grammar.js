
const grammarList = document.getElementById("grammarList");
const grammarTabs = document.getElementById("grammarTabs");
const grammarSearch = document.getElementById("grammarSearch");
const grammarCount = document.getElementById("grammarCount");
const grammarEmpty = document.getElementById("grammarEmpty");

let grammarData = [];
let currentCategory = "all";
let selectedGrammar = null;

const categoryNames = {
    basic: "基礎句型",
    particle: "助詞",
    verb: "動詞與形容詞",
    tense: "時態",
    honorific: "敬語"
};

// 載入文法資料
async function loadGrammar() {
    try {
        const response = await fetch("data/grammar.json");

        if (!response.ok) {
            throw new Error("無法讀取文法資料");
        }

        grammarData = await response.json();

        grammarCount.textContent = grammarData.length;
        renderGrammar();

    } catch (error) {
        grammarList.innerHTML = `
            <p class="grammar-error">
                文法資料載入失敗，請確認 data/grammar.json 是否存在。
            </p>
        `;

        console.error(error);
    }
}

// 顯示文法列表
function renderGrammar() {
    const keyword = grammarSearch.value.trim().toLowerCase();

    const filtered = grammarData.filter(item => {
        const matchCategory =
            currentCategory === "all" ||
            item.category === currentCategory;

        const searchableText = [
            item.title,
            item.meaning,
            item.form,
            item.description,
            item.usage,
            item.tip
        ].join(" ").toLowerCase();

        const matchKeyword = searchableText.includes(keyword);

        return matchCategory && matchKeyword;
    });

    grammarList.innerHTML = "";

    grammarEmpty.hidden = filtered.length !== 0;

    filtered.forEach(item => {
        const card = document.createElement("article");
        card.className = "grammar-card";

        card.innerHTML = `
            <span class="grammar-category">
                ${categoryNames[item.category] || "其他"}
            </span>

            <h3>${item.title}</h3>

            <p class="grammar-meaning">${item.meaning}</p>

            <p class="grammar-form">${item.form}</p>

            <p class="grammar-description">
                ${item.description}
            </p>

            <button class="grammar-detail-button">
                查看完整文法 ↓
            </button>

            <div class="grammar-inline-detail" hidden></div>
        `;

        const detailButton = card.querySelector(".grammar-detail-button");
        const detailContent = card.querySelector(".grammar-inline-detail");

        detailButton.addEventListener("click", () => {
            if (selectedGrammar === item) {
                closeGrammarDetail();
            } else {
                showGrammarDetail(item, card, detailContent);
            }
        });

        grammarList.appendChild(card);
    });
}

// 展開文法詳細資訊
function showGrammarDetail(item, card, detailContent) {
    closeGrammarDetail();

    selectedGrammar = item;

    card.classList.add("expanded");

    detailContent.innerHTML = `
        <div class="grammar-info-block">
            <h4>📝 文法接續</h4>
            <p>${item.form}</p>
        </div>

        <div class="grammar-info-block">
            <h4>📚 文法說明</h4>
            <p>${item.description}</p>
        </div>

        <div class="grammar-info-block">
            <h4>💡 使用方式</h4>
            <p>${item.usage}</p>
        </div>

        <div class="grammar-info-block">
            <h4>✏️ 例句</h4>

            ${(item.examples || []).map((example, index) => `
                <div class="grammar-example">
                    <div class="grammar-example-korean-row">
                        <p class="grammar-example-korean">
                            ${example.korean}
                        </p>

                        <button
                            class="grammar-speak-button"
                            data-example-index="${index}"
                            title="播放韓文發音"
                            aria-label="播放韓文發音"
                        >
                            🔊
                        </button>
                    </div>

                    <p class="grammar-example-roman">
                        ${example.roman}
                    </p>

                    <p class="grammar-example-meaning">
                        ${example.meaning}
                    </p>
                </div>
            `).join("")}
        </div>

        <div class="grammar-tip">
            <strong>⚠️ 使用提醒</strong>
            <p>${item.tip}</p>
        </div>
    `;

    detailContent.hidden = false;

    const detailButton = card.querySelector(".grammar-detail-button");
    detailButton.textContent = "收合詳細文法 ↑";

    // 綁定每個例句的語音按鈕
    detailContent.querySelectorAll(".grammar-speak-button").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.exampleIndex);
            const example = item.examples[index];

            if (example) {
                speakGrammar(example.korean);
            }
        });
    });
}

// 收合詳細資訊
function closeGrammarDetail() {
    stopGrammarSpeech();

    document.querySelectorAll(".grammar-card").forEach(card => {
        card.classList.remove("expanded");

        const detail = card.querySelector(".grammar-inline-detail");
        const button = card.querySelector(".grammar-detail-button");

        if (detail) {
            detail.hidden = true;
            detail.innerHTML = "";
        }

        if (button) {
            button.textContent = "查看完整文法 ↓";
        }
    });

    selectedGrammar = null;
}

// 播放韓文發音
function speakGrammar(text) {
    if (!("speechSynthesis" in window)) {
        alert("目前瀏覽器不支援語音播放功能。");
        return;
    }

    const voices = window.speechSynthesis.getVoices();

    const koreanVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith("ko")
    );

    if (!koreanVoice) {
        alert("找不到韓文語音，請確認系統是否已安裝韓文語音。");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "ko-KR";
    speech.voice = koreanVoice;
    speech.rate = 0.8;

    window.speechSynthesis.speak(speech);
}

// 停止語音
function stopGrammarSpeech() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}

// 分類切換
grammarTabs.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");

    if (!button) return;

    closeGrammarDetail();

    currentCategory = button.dataset.category;

    grammarTabs.querySelectorAll("button").forEach(tab => {
        tab.classList.remove("active");
    });

    button.classList.add("active");

    renderGrammar();
});

// 搜尋文法
grammarSearch.addEventListener("input", () => {
    closeGrammarDetail();
    renderGrammar();
});

// 頁面離開時停止語音
window.addEventListener("beforeunload", stopGrammarSpeech);

// 初始化
loadGrammar();
