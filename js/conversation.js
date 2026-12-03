
const conversationList = document.getElementById("conversationList");
const conversationTabs = document.getElementById("conversationTabs");
const conversationSearch = document.getElementById("conversationSearch");
const conversationCount = document.getElementById("conversationCount");
const conversationEmpty = document.getElementById("conversationEmpty");

let conversationData = [];
let currentCategory = "all";

// 整段播放控制
let playbackToken = 0;
let isPlayingAll = false;

const categoryNames = {
    greeting: "問候",
    restaurant: "餐廳",
    shopping: "購物",
    travel: "旅遊",
    hotel: "住宿",
    daily: "日常生活",
    emergency: "緊急情況",
    transport: "交通"
};

// 載入會話資料
async function loadConversations() {
    try {
        const response = await fetch("data/conversation.json");

        if (!response.ok) {
            throw new Error("無法讀取會話資料");
        }

        conversationData = await response.json();

        conversationCount.textContent = conversationData.length;

        renderConversations();

    } catch (error) {
        conversationList.innerHTML = `
            <p class="conversation-error">
                會話資料載入失敗，請確認 data/conversation.json 是否存在。
            </p>
        `;

        console.error(error);
    }
}

// 搜尋及顯示會話卡片
function renderConversations() {
    const keyword = conversationSearch.value.trim().toLowerCase();

    const filtered = conversationData.filter(item => {
        const matchCategory =
            currentCategory === "all" ||
            item.category === currentCategory;

        const dialogueText = item.dialogues
            .map(dialogue => [
                dialogue.korean,
                dialogue.roman,
                dialogue.meaning
            ].join(" "))
            .join(" ");

        const searchableText = [
            item.title,
            item.description,
            ...(item.expressions || []),
            dialogueText
        ].join(" ").toLowerCase();

        const matchKeyword = searchableText.includes(keyword);

        return matchCategory && matchKeyword;
    });

    conversationList.innerHTML = "";

    conversationEmpty.hidden = filtered.length !== 0;

    filtered.forEach(item => {
        const card = document.createElement("article");
        card.className = "conversation-card";

        card.innerHTML = `
            <span class="conversation-category">
                ${categoryNames[item.category] || "其他"}
            </span>

            <h3>${item.title}</h3>

            <p class="conversation-description">
                ${item.description}
            </p>

            <div class="conversation-expression-preview">
                ${(item.expressions || []).map(expression => `
                    <span>${expression}</span>
                `).join("")}
            </div>

            <p class="conversation-dialogue-count">
                ${item.dialogues.length} 句對話
            </p>

            <button class="conversation-detail-button">
                開始學習 ↓
            </button>

            <div class="conversation-inline-detail" hidden></div>
        `;

        const detailButton = card.querySelector(".conversation-detail-button");
        const detailContent = card.querySelector(".conversation-inline-detail");

        detailButton.addEventListener("click", () => {
            const isExpanded = !detailContent.hidden;

            if (isExpanded) {
                closeConversationDetail();
            } else {
                showConversationDetail(item, card, detailContent);
            }
        });

        conversationList.appendChild(card);
    });
}

// 展開會話詳細內容
function showConversationDetail(item, card, detailContent) {
    closeConversationDetail();

    card.classList.add("expanded");

    const detailButton = card.querySelector(".conversation-detail-button");
    detailButton.textContent = "收合對話 ↑";

    detailContent.innerHTML = `
        <p class="conversation-detail-description">
            ${item.description}
        </p>

        <div class="conversation-expressions">
            <h4>⭐ 常用表達</h4>

            <div class="conversation-expression-list">
                ${(item.expressions || []).map(expression => `
                    <span>${expression}</span>
                `).join("")}
            </div>
        </div>

        <div class="conversation-dialogues">
            <div class="conversation-dialogue-heading">
                <h4>💬 情境對話</h4>

                <div class="conversation-play-controls">
                    <button
                        class="conversation-play-all"
                        data-action="play-all"
                    >
                        ▶ 播放整段對話
                    </button>

                    <button
                        class="conversation-stop-all"
                        data-action="stop-all"
                        hidden
                    >
                        ■ 停止播放
                    </button>
                </div>
            </div>

            ${(item.dialogues || []).map((dialogue, index) => `
                <div class="conversation-line">
                    <div class="conversation-speaker">
                        ${dialogue.speaker === "A" ? "👤 A" : "👤 B"}
                    </div>

                    <div class="conversation-bubble">
                        <div class="conversation-korean-row">
                            <p class="conversation-korean">
                                ${dialogue.korean}
                            </p>

                            <button
                                class="conversation-speak-button"
                                data-action="play-line"
                                data-index="${index}"
                                title="播放韓文發音"
                                aria-label="播放韓文發音"
                            >
                                🔊
                            </button>
                        </div>

                        <p class="conversation-roman">
                            ${dialogue.roman}
                        </p>

                        <p class="conversation-meaning">
                            ${dialogue.meaning}
                        </p>
                    </div>
                </div>
            `).join("")}
        </div>
    `;

    detailContent.hidden = false;

    // 綁定單句播放
    detailContent.querySelectorAll('[data-action="play-line"]').forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            const dialogue = item.dialogues[index];

            if (dialogue) {
                speakConversation(dialogue.korean);
            }
        });
    });

    // 播放整段對話
    detailContent.querySelector('[data-action="play-all"]')
        .addEventListener("click", () => {
            playAllDialogues(item, detailContent);
        });

    // 停止整段播放
    detailContent.querySelector('[data-action="stop-all"]')
        .addEventListener("click", () => {
            stopConversationSpeech();
        });
}

// 收合所有會話卡片
function closeConversationDetail() {
    stopConversationSpeech();

    document.querySelectorAll(".conversation-card").forEach(card => {
        card.classList.remove("expanded");

        const detail = card.querySelector(".conversation-inline-detail");
        const button = card.querySelector(".conversation-detail-button");

        if (detail) {
            detail.hidden = true;
            detail.innerHTML = "";
        }

        if (button) {
            button.textContent = "開始學習 ↓";
        }
    });
}

// 取得韓文語音
function getKoreanVoice() {
    if (!("speechSynthesis" in window)) {
        alert("目前瀏覽器不支援語音播放功能。");
        return null;
    }

    const voices = window.speechSynthesis.getVoices();

    const koreanVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith("ko")
    );

    if (!koreanVoice) {
        alert("找不到韓文語音，請確認系統是否已安裝韓文語音。");
        return null;
    }

    return koreanVoice;
}

// 播放單句
function speakConversation(text) {
    const koreanVoice = getKoreanVoice();

    if (!koreanVoice) return;

    stopConversationSpeech();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "ko-KR";
    speech.voice = koreanVoice;
    speech.rate = 0.8;

    window.speechSynthesis.speak(speech);
}

// 播放整段對話
function playAllDialogues(item, detailContent) {
    if (!item.dialogues || item.dialogues.length === 0) {
        return;
    }

    const koreanVoice = getKoreanVoice();

    if (!koreanVoice) return;

    stopConversationSpeech();

    const currentToken = playbackToken;
    isPlayingAll = true;

    const playButton = detailContent.querySelector('[data-action="play-all"]');
    const stopButton = detailContent.querySelector('[data-action="stop-all"]');

    if (playButton) playButton.hidden = true;
    if (stopButton) stopButton.hidden = false;

    let currentIndex = 0;

    function playNext() {
        if (currentToken !== playbackToken || !isPlayingAll) {
            return;
        }

        if (currentIndex >= item.dialogues.length) {
            finishPlayback();
            return;
        }

        const dialogue = item.dialogues[currentIndex];

        const speech = new SpeechSynthesisUtterance(dialogue.korean);

        speech.lang = "ko-KR";
        speech.voice = koreanVoice;
        speech.rate = 0.8;

        speech.onend = () => {
            if (currentToken !== playbackToken || !isPlayingAll) {
                return;
            }

            currentIndex++;
            playNext();
        };

        speech.onerror = () => {
            if (currentToken === playbackToken) {
                finishPlayback();
            }
        };

        window.speechSynthesis.speak(speech);
    }

    function finishPlayback() {
        isPlayingAll = false;

        if (playButton) playButton.hidden = false;
        if (stopButton) stopButton.hidden = true;
    }

    playNext();
}

// 停止語音
function stopConversationSpeech() {
    playbackToken++;
    isPlayingAll = false;

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    document.querySelectorAll(".conversation-inline-detail").forEach(detail => {
        const playButton = detail.querySelector('[data-action="play-all"]');
        const stopButton = detail.querySelector('[data-action="stop-all"]');

        if (playButton) playButton.hidden = false;
        if (stopButton) stopButton.hidden = true;
    });
}

// 分類切換
conversationTabs.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");

    if (!button) return;

    closeConversationDetail();

    currentCategory = button.dataset.category;

    conversationTabs.querySelectorAll("button").forEach(tab => {
        tab.classList.remove("active");
    });

    button.classList.add("active");

    renderConversations();
});

// 搜尋
conversationSearch.addEventListener("input", () => {
    closeConversationDetail();
    renderConversations();
});

// 頁面離開時停止語音
window.addEventListener("beforeunload", stopConversationSpeech);

// 初始化
loadConversations();
