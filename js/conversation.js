
const conversationList = document.getElementById("conversationList");
const conversationTabs = document.getElementById("conversationTabs");
const conversationSearch = document.getElementById("conversationSearch");
const conversationCount = document.getElementById("conversationCount");
const conversationDetail = document.getElementById("conversationDetail");
const conversationDetailContent = document.getElementById("conversationDetailContent");
const closeConversationDetail = document.getElementById("closeConversationDetail");
const conversationEmpty = document.getElementById("conversationEmpty");

let conversationData = [];
let currentCategory = "all";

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
            ...item.expressions,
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
                ${item.expressions.map(expression => `
                    <span>${expression}</span>
                `).join("")}
            </div>

            <p class="conversation-dialogue-count">
                ${item.dialogues.length} 句對話
            </p>

            <button class="conversation-detail-button">
                開始學習 →
            </button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            showConversationDetail(item);
        });

        conversationList.appendChild(card);
    });
}

function showConversationDetail(item) {
    conversationDetailContent.innerHTML = `
        <span class="conversation-category">
            ${categoryNames[item.category] || "其他"}
        </span>

        <h2>${item.title}</h2>

        <p class="conversation-detail-description">
            ${item.description}
        </p>

        <div class="conversation-expressions">
            <h3>⭐ 常用表達</h3>

            <div class="conversation-expression-list">
                ${item.expressions.map(expression => `
                    <span>${expression}</span>
                `).join("")}
            </div>
        </div>

        <div class="conversation-dialogues">
            <h3>💬 情境對話</h3>

            ${item.dialogues.map(dialogue => `
                <div class="conversation-line">
                    <div class="conversation-speaker">
                        ${dialogue.speaker === "A" ? "👤 A" : "👤 B"}
                    </div>

                    <div class="conversation-bubble">
                        <p class="conversation-korean">
                            ${dialogue.korean}
                        </p>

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

    conversationDetail.hidden = false;

    conversationDetail.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

conversationTabs.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");

    if (!button) return;

    currentCategory = button.dataset.category;

    conversationTabs.querySelectorAll("button").forEach(tab => {
        tab.classList.remove("active");
    });

    button.classList.add("active");

    conversationDetail.hidden = true;

    renderConversations();
});

conversationSearch.addEventListener("input", renderConversations);

closeConversationDetail.addEventListener("click", () => {
    conversationDetail.hidden = true;
});

loadConversations();
