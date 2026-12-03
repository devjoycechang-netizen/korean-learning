
const grammarList = document.getElementById("grammarList");
const grammarTabs = document.getElementById("grammarTabs");
const grammarSearch = document.getElementById("grammarSearch");
const grammarCount = document.getElementById("grammarCount");
const grammarDetail = document.getElementById("grammarDetail");
const grammarDetailContent = document.getElementById("grammarDetailContent");
const closeGrammarDetail = document.getElementById("closeGrammarDetail");
const grammarEmpty = document.getElementById("grammarEmpty");

let grammarData = [];
let currentCategory = "all";

const categoryNames = {
    basic: "基礎句型",
    particle: "助詞",
    verb: "動詞與形容詞",
    tense: "時態",
    honorific: "敬語"
};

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
                查看完整文法 →
            </button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            showGrammarDetail(item);
        });

        grammarList.appendChild(card);
    });
}

function showGrammarDetail(item) {
    grammarDetailContent.innerHTML = `
        <span class="grammar-category">
            ${categoryNames[item.category] || "其他"}
        </span>

        <h2>${item.title}</h2>

        <h3>${item.meaning}</h3>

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

            ${item.examples.map(example => `
                <div class="grammar-example">
                    <p class="grammar-example-korean">
                        ${example.korean}
                    </p>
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

    grammarDetail.hidden = false;

    grammarDetail.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

grammarTabs.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");

    if (!button) return;

    currentCategory = button.dataset.category;

    grammarTabs.querySelectorAll("button").forEach(tab => {
        tab.classList.remove("active");
    });

    button.classList.add("active");

    grammarDetail.hidden = true;

    renderGrammar();
});

grammarSearch.addEventListener("input", () => {
    renderGrammar();
});

closeGrammarDetail.addEventListener("click", () => {
    grammarDetail.hidden = true;
});

loadGrammar();
