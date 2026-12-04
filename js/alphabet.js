
let alphabetData = [];
let currentCategory = "";
let selectedCharacter = null;

// 判斷目前分類是否為子音
function isConsonantCategory(category) {
    return category === "基本子音" || category === "雙子音";
}

// 判斷目前分類是否為母音
function isVowelCategory(category) {
    return category === "基本母音" || category === "複合母音";
}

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

// 將母音與 ㄱ 組合成音節
function createCombinedSyllable(vowel) {
    const vowelIndex = vowel.charCodeAt(0) - 0x314F;

    if (vowelIndex < 0 || vowelIndex > 20) {
        return "";
    }

    // ㄱ 的初聲索引為 0，無終聲
    const syllableCode = 0xAC00 + vowelIndex * 28;

    return String.fromCharCode(syllableCode);
}

// 取得卡片點擊時要播放的文字
function getCardSpeech(item) {
    return item.example;
}

// 顯示字母卡片
function renderAlphabetList(items) {
    const list = document.getElementById("alphabetList");

    list.innerHTML = "";

    items.forEach(item => {
        const wrapper = document.createElement("div");
        wrapper.className = "alphabet-card-wrapper";

        const card = document.createElement("button");

        card.type = "button";
        card.className = "alphabet-card";
        card.setAttribute("aria-expanded", "false");

        card.innerHTML = `
            <span class="alphabet-character">${item.char}</span>
            <span class="alphabet-roman">${item.roman}</span>
            <span class="alphabet-card-hint">點擊聽發音</span>
        `;

        const detail = document.createElement("div");

        detail.className = "alphabet-inline-detail";
        detail.hidden = true;

        const consonant = isConsonantCategory(currentCategory);
        const vowel = isVowelCategory(currentCategory);

        let detailHTML = `
            <div class="inline-detail-divider"></div>
        `;

        // 子音：字母名稱
        if (consonant) {
            detailHTML += `
                <section class="alphabet-detail-section">
                    <h3>① 字母名稱</h3>
                    <p class="alphabet-detail-main">${item.name}</p>
                    <p>這是韓國人稱呼這個字母的名稱。</p>
                    <button type="button" class="alphabet-speak-button"
                        data-speak="${item.name}">
                        ▶ 播放字母名稱
                    </button>
                </section>
            `;
        }

        // 母音：不另外設置字母名稱
        if (vowel) {
            detailHTML += `
                <section class="alphabet-detail-section">
                    <h3>① 字母名稱</h3>
                    <p>母音沒有另外設置專屬的字母名稱，以下直接學習它的發音。</p>
                </section>
            `;
        }

        // 實際音值
        detailHTML += `
            <section class="alphabet-detail-section">
                <h3>② ${vowel ? "母音本身的發音" : "字母實際音值"}</h3>
                <p><strong>羅馬拼音：</strong>${item.roman}</p>
                <p>${item.description}</p>
        `;

        if (vowel) {
            detailHTML += `
                <div class="alphabet-pronunciation-note">
                    <strong>發音示範：${item.example}</strong>
                    <p>韓文母音單獨組成音節時，前面會使用 ㅇ 作為占位字母。
                    這裡的 ㅇ 不發音，實際聽到的是 ${item.char} 的母音音值。</p>
                </div>
                <button type="button" class="alphabet-speak-button"
                    data-speak="${item.example}">
                    ▶ 播放母音發音
                </button>
            `;
        } else {
            detailHTML += `
                <p class="alphabet-pronunciation-note">
                    子音單獨時不強行合成單音，請參考發音說明，
                    並透過下方音節示範理解實際聲音。
                </p>
            `;
        }

        detailHTML += `
            </section>
        `;

        // 組合後的發音
        const combined = vowel
            ? createCombinedSyllable(item.char)
            : item.example;

        const combinedDescription = vowel
            ? `ㄱ + ${item.char}`
            : `${item.char} + 母音`;

        detailHTML += `
            <section class="alphabet-detail-section">
                <h3>③ 組合後的發音</h3>
                <div class="inline-detail-example">
                    <span>${combinedDescription}</span>
                    <strong>${combined}</strong>
                    <p>組合後的音節示範</p>
                </div>
                <button type="button" class="alphabet-speak-button"
                    data-speak="${combined}">
                    ▶ 播放組合發音
                </button>
            </section>
        `;

        detail.innerHTML = detailHTML;

        // 卡片點擊
        card.addEventListener("click", () => {
            const isSameCharacter = selectedCharacter === item;

            window.speechSynthesis.cancel();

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

            if (isSameCharacter) {
                selectedCharacter = null;
                return;
            }

            selectedCharacter = item;

            wrapper.classList.add("active");
            detail.hidden = false;

            card.setAttribute("aria-expanded", "true");

            // 點擊卡片自動播放對應內容
            speakKorean(getCardSpeech(item));
        });

        // 詳細資訊中的手動播放按鈕
        detail.addEventListener("click", event => {
            const button = event.target.closest("[data-speak]");

            if (!button) return;

            event.stopPropagation();

            speakKorean(button.dataset.speak);
        });

        wrapper.appendChild(card);
        wrapper.appendChild(detail);

        list.appendChild(wrapper);
    });
}

// 等待瀏覽器載入韓文語音
async function getKoreanVoice() {
    if (!("speechSynthesis" in window)) {
        return null;
    }

    let voices = window.speechSynthesis.getVoices();

    if (voices.length === 0) {
        await new Promise(resolve => {
            let finished = false;

            const finish = () => {
                if (finished) return;

                finished = true;
                window.speechSynthesis.removeEventListener(
                    "voiceschanged",
                    finish
                );
                resolve();
            };

            window.speechSynthesis.addEventListener(
                "voiceschanged",
                finish
            );

            // 部分瀏覽器不會立即觸發 voiceschanged
            setTimeout(finish, 1500);
        });

        voices = window.speechSynthesis.getVoices();
    }

    return voices.find(
        voice => voice.lang.toLowerCase() === "ko-kr"
    ) || null;
}

// 播放韓文語音
async function speakKorean(text) {
    if (!("speechSynthesis" in window)) {
        alert("目前瀏覽器不支援語音播放功能。");
        return;
    }

    window.speechSynthesis.cancel();

    const koreanVoice = await getKoreanVoice();

    if (!koreanVoice) {
        alert(
            "目前裝置沒有找到韓文語音（ko-KR）。\n" +
            "請確認瀏覽器或作業系統是否已安裝韓文語音。"
        );
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);

    speech.voice = koreanVoice;
    speech.lang = "ko-KR";
    speech.rate = 0.75;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

// 初始化
document.addEventListener("DOMContentLoaded", () => {
    loadAlphabet();
});
