
const pronunciationData = [
    {
        category: "basic",
        title: "基本拼讀",
        description: "練習基本子音與母音的組合。",
        items: [
            { char: "가", roman: "ga", sound: "ㄱ＋ㅏ", description: "ㄱ與ㅏ組合。ㄱ是不送氣音，發音介於中文的ㄍ與較輕的 k 之間。" },
            { char: "나", roman: "na", sound: "ㄴ＋ㅏ", description: "ㄴ與ㅏ組合，練習 n 音。" },
            { char: "다", roman: "da", sound: "ㄷ＋ㅏ", description: "ㄷ與ㅏ組合。ㄷ是不送氣音，發音介於 d 與較輕的 t 之間。" },
            { char: "라", roman: "ra", sound: "ㄹ＋ㅏ", description: "ㄹ與ㅏ組合。此處的ㄹ位於母音之間，發音接近輕彈舌尖的 r。" },
            { char: "마", roman: "ma", sound: "ㅁ＋ㅏ", description: "ㅁ與ㅏ組合，練習 m 音。" },
            { char: "바", roman: "ba", sound: "ㅂ＋ㅏ", description: "ㅂ與ㅏ組合。ㅂ是不送氣音，發音介於 b 與較輕的 p 之間。" },
            { char: "사", roman: "sa", sound: "ㅅ＋ㅏ", description: "ㅅ與ㅏ組合，練習 s 音。" },
            { char: "아", roman: "a", sound: "ㅇ＋ㅏ", description: "ㅇ位於音節開頭時不發音，ㅏ直接發出 a 的母音。" },
            { char: "자", roman: "ja", sound: "ㅈ＋ㅏ", description: "ㅈ與ㅏ組合，練習不送氣的塞擦音。" },
            { char: "차", roman: "cha", sound: "ㅊ＋ㅏ", description: "ㅊ與ㅏ組合，練習送氣的 ch 音。" },
            { char: "카", roman: "ka", sound: "ㅋ＋ㅏ", description: "ㅋ與ㅏ組合，練習送氣的 k 音。" },
            { char: "타", roman: "ta", sound: "ㅌ＋ㅏ", description: "ㅌ與ㅏ組合，練習送氣的 t 音。" },
            { char: "파", roman: "pa", sound: "ㅍ＋ㅏ", description: "ㅍ與ㅏ組合，練習送氣的 p 音。" },
            { char: "하", roman: "ha", sound: "ㅎ＋ㅏ", description: "ㅎ與ㅏ組合，練習 h 氣音。" },
            { char: "거", roman: "geo", sound: "ㄱ＋ㅓ", description: "ㄱ與基本母音ㅓ組合，練習 eo 音。" },
            { char: "너", roman: "neo", sound: "ㄴ＋ㅓ", description: "ㄴ與基本母音ㅓ組合。" },
            { char: "더", roman: "deo", sound: "ㄷ＋ㅓ", description: "ㄷ與基本母音ㅓ組合。" },
            { char: "러", roman: "reo", sound: "ㄹ＋ㅓ", description: "ㄹ與基本母音ㅓ組合，練習母音之間的輕彈音。" },
            { char: "머", roman: "meo", sound: "ㅁ＋ㅓ", description: "ㅁ與基本母音ㅓ組合。" },
            { char: "버", roman: "beo", sound: "ㅂ＋ㅓ", description: "ㅂ與基本母音ㅓ組合。" },
            { char: "고", roman: "go", sound: "ㄱ＋ㅗ", description: "ㄱ與基本母音ㅗ組合，注意ㅗ的圓唇發音。" },
            { char: "노", roman: "no", sound: "ㄴ＋ㅗ", description: "ㄴ與基本母音ㅗ組合。" },
            { char: "도", roman: "do", sound: "ㄷ＋ㅗ", description: "ㄷ與基本母音ㅗ組合。" },
            { char: "로", roman: "ro", sound: "ㄹ＋ㅗ", description: "ㄹ與基本母音ㅗ組合。" },
            { char: "모", roman: "mo", sound: "ㅁ＋ㅗ", description: "ㅁ與基本母音ㅗ組合。" },
            { char: "보", roman: "bo", sound: "ㅂ＋ㅗ", description: "ㅂ與基本母音ㅗ組合。" },
            { char: "구", roman: "gu", sound: "ㄱ＋ㅜ", description: "ㄱ與基本母音ㅜ組合，注意ㅜ的圓唇發音。" },
            { char: "누", roman: "nu", sound: "ㄴ＋ㅜ", description: "ㄴ與基本母音ㅜ組合。" },
            { char: "두", roman: "du", sound: "ㄷ＋ㅜ", description: "ㄷ與基本母音ㅜ組合。" },
            { char: "무", roman: "mu", sound: "ㅁ＋ㅜ", description: "ㅁ與基本母音ㅜ組合。" },
            { char: "그", roman: "geu", sound: "ㄱ＋ㅡ", description: "ㄱ與基本母音ㅡ組合，注意嘴唇不要向前圓起。" },
            { char: "느", roman: "neu", sound: "ㄴ＋ㅡ", description: "ㄴ與基本母音ㅡ組合。" },
            { char: "드", roman: "deu", sound: "ㄷ＋ㅡ", description: "ㄷ與基本母音ㅡ組合。" },
            { char: "미", roman: "mi", sound: "ㅁ＋ㅣ", description: "ㅁ與基本母音ㅣ組合，練習 i 音。" },
            { char: "비", roman: "bi", sound: "ㅂ＋ㅣ", description: "ㅂ與基本母音ㅣ組合。" },
            { char: "시", roman: "si", sound: "ㅅ＋ㅣ", description: "ㅅ與ㅣ組合時，會帶有較明顯的舌面摩擦音色，聽起來接近 shi，但不完全等同英文 sh。" },
            { char: "야", roman: "ya", sound: "ㅇ＋ㅑ", description: "ㅇ在音節開頭不發音，練習母音ㅑ的 ya 音。" },
            { char: "여", roman: "yeo", sound: "ㅇ＋ㅕ", description: "ㅇ在音節開頭不發音，練習母音ㅕ的 yeo 音。" },
            { char: "요", roman: "yo", sound: "ㅇ＋ㅛ", description: "ㅇ在音節開頭不發音，練習母音ㅛ的 yo 音。" },
            { char: "유", roman: "yu", sound: "ㅇ＋ㅠ", description: "ㅇ在音節開頭不發音，練習母音ㅠ的 yu 音。" }
        ]
    },
    {
        category: "double",
        title: "雙子音拼讀",
        description: "練習緊音子音與母音的組合，感受緊音與一般子音的差異。",
        items: [
            { char: "까", roman: "kka", sound: "ㄲ＋ㅏ", description: "ㄲ與ㅏ組合。ㄲ是緊音，發音時口腔肌肉較緊，氣流較少。" },
            { char: "따", roman: "tta", sound: "ㄸ＋ㅏ", description: "ㄸ與ㅏ組合。ㄸ是緊音，不是單純將ㄷ加長。" },
            { char: "빠", roman: "ppa", sound: "ㅃ＋ㅏ", description: "ㅃ與ㅏ組合。雙唇緊閉後釋放，發出緊實的音。" },
            { char: "싸", roman: "ssa", sound: "ㅆ＋ㅏ", description: "ㅆ與ㅏ組合。緊音 s，發音時摩擦感較明顯。" },
            { char: "짜", roman: "jja", sound: "ㅉ＋ㅏ", description: "ㅉ與ㅏ組合。緊音 j，發音時舌頭與口腔肌肉較緊。" },
            { char: "께", roman: "kke", sound: "ㄲ＋ㅔ", description: "ㄲ與ㅔ組合，練習緊音與母音ㅔ的搭配。" },
            { char: "또", roman: "tto", sound: "ㄸ＋ㅗ", description: "ㄸ與ㅗ組合，練習緊音與圓唇母音的搭配。" },
            { char: "뽀", roman: "ppo", sound: "ㅃ＋ㅗ", description: "ㅃ與ㅗ組合，練習雙唇緊音。" },
            { char: "쏘", roman: "sso", sound: "ㅆ＋ㅗ", description: "ㅆ與ㅗ組合，練習緊音 s。" },
            { char: "쪼", roman: "jjo", sound: "ㅉ＋ㅗ", description: "ㅉ與ㅗ組合，練習緊音 j。" },
            { char: "꺼", roman: "kkeo", sound: "ㄲ＋ㅓ", description: "ㄲ與母音ㅓ組合，練習緊音發音。" },
            { char: "꾸", roman: "kku", sound: "ㄲ＋ㅜ", description: "ㄲ與母音ㅜ組合，練習緊音發音。" },
            { char: "끼", roman: "kki", sound: "ㄲ＋ㅣ", description: "ㄲ與母音ㅣ組合，練習緊音發音。" },
            { char: "떠", roman: "tteo", sound: "ㄸ＋ㅓ", description: "ㄸ與母音ㅓ組合，練習緊音發音。" },
            { char: "뚜", roman: "ttu", sound: "ㄸ＋ㅜ", description: "ㄸ與母音ㅜ組合，練習緊音發音。" },
            { char: "띠", roman: "tti", sound: "ㄸ＋ㅣ", description: "ㄸ與母音ㅣ組合，練習緊音發音。" },
            { char: "뻐", roman: "ppeo", sound: "ㅃ＋ㅓ", description: "ㅃ與母音ㅓ組合，練習雙唇緊音。" },
            { char: "뿌", roman: "ppu", sound: "ㅃ＋ㅜ", description: "ㅃ與母音ㅜ組合，練習雙唇緊音。" },
            { char: "삐", roman: "ppi", sound: "ㅃ＋ㅣ", description: "ㅃ與母音ㅣ組合，練習雙唇緊音。" },
            { char: "써", roman: "sseo", sound: "ㅆ＋ㅓ", description: "ㅆ與母音ㅓ組合，練習緊音 s。" },
            { char: "쑤", roman: "ssu", sound: "ㅆ＋ㅜ", description: "ㅆ與母音ㅜ組合，練習緊音 s。" },
            { char: "씨", roman: "ssi", sound: "ㅆ＋ㅣ", description: "ㅆ與母音ㅣ組合，練習緊音 s。" },
            { char: "쩌", roman: "jjeo", sound: "ㅉ＋ㅓ", description: "ㅉ與母音ㅓ組合，練習緊音 j。" },
            { char: "쭈", roman: "jju", sound: "ㅉ＋ㅜ", description: "ㅉ與母音ㅜ組合，練習緊音 j。" },
            { char: "찌", roman: "jji", sound: "ㅉ＋ㅣ", description: "ㅉ與母音ㅣ組合，練習緊音 j。" }
        ]
    },
    {
        category: "batchim",
        title: "收音拼讀",
        description: "練習音節下方有收音的發音，認識七種收音代表音。",
        items: [
            { char: "간", roman: "gan", sound: "ㄱ＋ㅏ＋ㄴ", description: "收音ㄴ，實際發音為 n，舌尖抵住上齒齦，氣流從鼻腔通過。" },
            { char: "감", roman: "gam", sound: "ㄱ＋ㅏ＋ㅁ", description: "收音ㅁ，實際發音為 m，雙唇閉合，氣流從鼻腔通過。" },
            { char: "강", roman: "gang", sound: "ㄱ＋ㅏ＋ㅇ", description: "收音ㅇ，實際發音為 ng，舌根抬起形成鼻音。" },
            { char: "갈", roman: "gal", sound: "ㄱ＋ㅏ＋ㄹ", description: "收音ㄹ，實際發音接近 l，舌尖輕觸上齒齦。" },
            { char: "갑", roman: "gap", sound: "ㄱ＋ㅏ＋ㅂ", description: "收音ㅂ，歸為ㅂ代表音，雙唇閉合，結尾不釋放明顯氣流。" },
            { char: "갓", roman: "gat", sound: "ㄱ＋ㅏ＋ㅅ", description: "收音ㅅ歸為ㄷ代表音，結尾發音時舌尖抵住上齒齦，不釋放明顯氣流。" },
            { char: "각", roman: "gak", sound: "ㄱ＋ㅏ＋ㄱ", description: "收音ㄱ，舌根閉塞，結尾不釋放明顯氣流。" },
            { char: "눈", roman: "nun", sound: "ㄴ＋ㅜ＋ㄴ", description: "再次練習ㄴ收音，發音時保持鼻腔氣流。" },
            { char: "물", roman: "mul", sound: "ㅁ＋ㅜ＋ㄹ", description: "再次練習ㄹ收音，結尾發音接近 l。" },
            { char: "밥", roman: "bap", sound: "ㅂ＋ㅏ＋ㅂ", description: "再次練習ㅂ收音，雙唇閉合後結束發音。" },
            { char: "옷", roman: "ot", sound: "ㅇ＋ㅗ＋ㅅ", description: "收音ㅅ歸為ㄷ代表音，實際讀音接近 ot，結尾不釋放明顯氣流。" },
            { char: "집", roman: "jip", sound: "ㅈ＋ㅣ＋ㅂ", description: "再次練習ㅂ收音，注意結尾雙唇閉合。" },
            { char: "밖", roman: "bak", sound: "ㅂ＋ㅏ＋ㄲ", description: "收音ㄲ歸為ㄱ代表音，實際讀音接近 bak，結尾舌根閉塞。" },
            { char: "부엌", roman: "bueok", sound: "ㅂ＋ㅜ＋ㅓ＋ㅋ", description: "收音ㅋ歸為ㄱ代表音，實際發音時結尾不會明顯送氣。" },
            { char: "낮", roman: "nat", sound: "ㄴ＋ㅏ＋ㅈ", description: "收音ㅈ歸為ㄷ代表音，實際讀音接近 nat。" },
            { char: "꽃", roman: "kkot", sound: "ㄲ＋ㅗ＋ㅊ", description: "收音ㅊ歸為ㄷ代表音，實際讀音接近 kkot。" },
            { char: "숲", roman: "sup", sound: "ㅅ＋ㅜ＋ㅍ", description: "收音ㅍ歸為ㅂ代表音，實際發音時雙唇閉合。" },
            { char: "앞", roman: "ap", sound: "ㅇ＋ㅏ＋ㅍ", description: "收音ㅍ歸為ㅂ代表音，結尾雙唇閉合，不明顯送氣。" },
            { char: "국", roman: "guk", sound: "ㄱ＋ㅜ＋ㄱ", description: "再次練習ㄱ收音，舌根閉塞後結束發音。" },
            { char: "산", roman: "san", sound: "ㅅ＋ㅏ＋ㄴ", description: "再次練習ㄴ收音，注意鼻腔共鳴。" },
            { char: "달", roman: "dal", sound: "ㄷ＋ㅏ＋ㄹ", description: "再次練習ㄹ收音，結尾舌尖輕觸上齒齦。" },
            { char: "밤", roman: "bam", sound: "ㅂ＋ㅏ＋ㅁ", description: "再次練習ㅁ收音，雙唇閉合並保留鼻音。" },
            { char: "공", roman: "gong", sound: "ㄱ＋ㅗ＋ㅇ", description: "再次練習ㅇ收音，發出 ng 鼻音。" },
            { char: "옆", roman: "yeop", sound: "ㅇ＋ㅕ＋ㅍ", description: "收音ㅍ歸為ㅂ代表音，實際讀音接近 yeop。" },
            { char: "책", roman: "chaek", sound: "ㅊ＋ㅐ＋ㄱ", description: "再次練習ㄱ收音，舌根閉塞，結尾不釋放明顯氣流。" }
        ]
    },
    {
        category: "compound",
        title: "複合母音拼讀",
        description: "練習子音與複合母音的組合，熟悉不同母音的滑音變化。",
        items: [
            { char: "과", roman: "gwa", sound: "ㄱ＋ㅘ", description: "ㄱ與複合母音ㅘ組合，ㅘ由ㅗ與ㅏ組成。" },
            { char: "괘", roman: "gwae", sound: "ㄱ＋ㅙ", description: "ㄱ與複合母音ㅙ組合，ㅙ由ㅗ與ㅐ組成。" },
            { char: "괴", roman: "goe", sound: "ㄱ＋ㅚ", description: "ㄱ與複合母音ㅚ組合，標準羅馬拼音為 goe，現代韓語實際發音常接近 gwe。" },
            { char: "귀", roman: "gwi", sound: "ㄱ＋ㅟ", description: "ㄱ與複合母音ㅟ組合，ㅟ由ㅜ與ㅣ組成。" },
            { char: "궈", roman: "gwo", sound: "ㄱ＋ㅝ", description: "ㄱ與複合母音ㅝ組合，ㅝ由ㅜ與ㅓ組成。" },
            { char: "궤", roman: "gwe", sound: "ㄱ＋ㅞ", description: "ㄱ與複合母音ㅞ組合，ㅞ由ㅜ與ㅔ組成。" },
            { char: "의", roman: "ui", sound: "ㅇ＋ㅢ", description: "ㅇ在開頭不發音，ㅢ由ㅡ與ㅣ組成。作為詞首時通常讀作 ui。" },
            { char: "뇌", roman: "noe", sound: "ㄴ＋ㅚ", description: "ㄴ與複合母音ㅚ組合，現代韓語實際發音常接近 nwe。" },
            { char: "뭐", roman: "mwo", sound: "ㅁ＋ㅝ", description: "ㅁ與複合母音ㅝ組合，常見於日常口語，意思是「什麼」。" },
            { char: "왜", roman: "wae", sound: "ㅇ＋ㅙ", description: "ㅇ在開頭不發音，ㅙ發音接近 wae，왜常用來表示「為什麼」。" },
            { char: "개", roman: "gae", sound: "ㄱ＋ㅐ", description: "ㄱ與複合母音ㅐ組合，ㅐ的發音在現代韓語中常與ㅔ相近。" },
            { char: "게", roman: "ge", sound: "ㄱ＋ㅔ", description: "ㄱ與複合母音ㅔ組合，現代韓語中ㅔ常與ㅐ發音相近。" },
            { char: "걔", roman: "gyae", sound: "ㄱ＋ㅒ", description: "ㄱ與複合母音ㅒ組合，ㅒ由ㅑ與ㅣ的滑音結構形成，現代發音常與ㅖ接近。" },
            { char: "계", roman: "gye", sound: "ㄱ＋ㅖ", description: "ㄱ與複合母音ㅖ組合，ㅖ由ㅕ的 y 滑音與ㅔ構成。" },
            { char: "돼", roman: "dwae", sound: "ㄷ＋ㅙ", description: "ㄷ與複合母音ㅙ組合，常見於돼요、돼지等詞語。" },
            { char: "줘", roman: "jwo", sound: "ㅈ＋ㅝ", description: "ㅈ與複合母音ㅝ組合，常見於주세요等日常表達。" },
            { char: "뒤", roman: "dwi", sound: "ㄷ＋ㅟ", description: "ㄷ與複合母音ㅟ組合，常見於表示後方的單字뒤。" },
            { char: "희", roman: "hui", sound: "ㅎ＋ㅢ", description: "ㅎ與複合母音ㅢ組合。ㅢ在子音後面時，現代韓語通常讀得接近ㅣ，因此희常讀作히。" },
            { char: "놔", roman: "nwa", sound: "ㄴ＋ㅘ", description: "ㄴ與複合母音ㅘ組合，ㅘ由ㅗ與ㅏ組成。" },
            { char: "눠", roman: "nwo", sound: "ㄴ＋ㅝ", description: "ㄴ與複合母音ㅝ組合，練習從圓唇母音滑向ㅓ。" },
            { char: "웨", roman: "we", sound: "ㅇ＋ㅞ", description: "ㅇ在音節開頭不發音，ㅞ由ㅜ與ㅔ組合，現代韓語中常與ㅙ、ㅚ發音接近。" },
            { char: "쥐", roman: "jwi", sound: "ㅈ＋ㅟ", description: "ㅈ與複合母音ㅟ組合，ㅟ由ㅜ與ㅣ組成。" }
        ]
    },
    {
        category: "change",
        title: "音變練習",
        description: "練習韓文單字連讀時常見的發音變化。",
        items: [
            {
                char: "한국어",
                roman: "hangugeo",
                sound: "한구거",
                description: "連音：한국的收音ㄱ後面接母音ㅇ開頭的어時，ㄱ移到下一音節開頭，因此한국어實際讀作한구거。"
            },
            {
                char: "음악",
                roman: "eumak",
                sound: "으막",
                description: "連音：음的收音ㅁ留在原音節，악的收音ㄱ在單獨發音時保留；整個詞음악讀作으막。注意這個詞的音節為으＋막。"
            },
            {
                char: "꽃이",
                roman: "kkochi",
                sound: "꼬치",
                description: "連音與音變：꽃的收音ㅊ遇到母音이時移到下一音節，並與이結合，꽃이讀作꼬치。"
            },
            {
                char: "옷을",
                roman: "oseul",
                sound: "오슬",
                description: "連音：옷的收音ㅅ遇到母音을時移到下一音節，옷을讀作오슬。"
            },
            {
                char: "국물",
                roman: "gungmul",
                sound: "궁물",
                description: "鼻音化：收音ㄱ遇到鼻音ㅁ時，ㄱ轉變為ㅇ音，국물讀作궁물。"
            },
            {
                char: "입니다",
                roman: "imnida",
                sound: "임니다",
                description: "鼻音化：입的收音ㅂ遇到下一音節的ㄴ時，ㅂ轉變為ㅁ音，입니다讀作임니다。"
            },
            {
                char: "먹는",
                roman: "meongneun",
                sound: "멍는",
                description: "鼻音化：먹的收音ㄱ遇到下一音節的ㄴ時，ㄱ轉變為ㅇ音，먹는讀作멍는。"
            },
            {
                char: "신라",
                roman: "silla",
                sound: "실라",
                description: "流音化：ㄴ與ㄹ相鄰時，兩者通常都讀成ㄹ音，신라讀作실라。"
            },
            {
                char: "학교",
                roman: "hakgyo",
                sound: "학꾜",
                description: "緊音化：학교的收音ㄱ後面接ㄱ時，後面的ㄱ變成緊音ㄲ，因此학교讀作학꾜。"
            },
            {
                char: "국밥",
                roman: "gukbap",
                sound: "국빱",
                description: "緊音化：국的收音ㄱ後面接ㅂ時，後面的ㅂ變成緊音ㅃ，因此국밥讀作국빱。"
            },
            {
                char: "좋다",
                roman: "jota",
                sound: "조타",
                description: "送氣音化：ㅎ與後面的ㄷ結合，形成送氣音ㅌ，因此좋다讀作조타。"
            },
            {
                char: "축하",
                roman: "chukha",
                sound: "추카",
                description: "送氣音化：축的收音ㄱ遇到下一音節開頭的ㅎ時，形成送氣音ㅋ，因此축하讀作추카。"
            },
            {
                char: "같이",
                roman: "gachi",
                sound: "가치",
                description: "口蓋音化：같的收音ㅌ遇到이時，發音轉變為ㅊ，因此같이讀作가치。"
            },
            {
                char: "색연필",
                roman: "saengyeonpil",
                sound: "생년필",
                description: "ㄴ插入與鼻音化：색與연필組合時，在ㅣ類母音前出現ㄴ音；前面的收音ㄱ再遇到ㄴ而鼻音化為ㅇ，因此색연필讀作생년필。"
            }
        ]
    }
];

const pronunciationTabs = document.getElementById("pronunciationTabs");
const pronunciationList = document.getElementById("pronunciationList");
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
            window.speechSynthesis?.cancel();

            currentCategory = category.category;
            selectedItem = null;

            renderPronunciationTabs();
            renderPronunciationList();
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
        const wrapper = document.createElement("div");
        wrapper.className = "pronunciation-card-wrapper";

        const card = document.createElement("button");
        card.className = "pronunciation-card";
        card.type = "button";
        card.setAttribute("aria-expanded", "false");

        card.innerHTML = `
            <span class="pronunciation-card-char">${item.char}</span>
            <span class="pronunciation-card-roman">${item.roman}</span>
            <span class="pronunciation-card-hint">點擊聽發音</span>
        `;

        const detail = document.createElement("div");
        detail.className = "pronunciation-inline-detail";
        detail.hidden = true;

        detail.innerHTML = `
            <div class="pronunciation-inline-divider"></div>
            <h3>發音資訊</h3>
            <p><strong>羅馬拼音：</strong>${item.roman}</p>
            <p><strong>組合方式：</strong>${item.sound}</p>
            <p>${item.description}</p>
        `;

        card.addEventListener("click", () => {
            if (selectedItem === item) {
                speakKorean(item.char);
                return;
            }

            openPronunciationDetail(item, wrapper, detail, card);
        });

        wrapper.appendChild(card);
        wrapper.appendChild(detail);
        pronunciationList.appendChild(wrapper);
    });
}

// 展開音節資訊並播放
function openPronunciationDetail(item, wrapper, detail, card) {
    closePronunciationDetail();

    selectedItem = item;

    wrapper.classList.add("active");
    card.classList.add("active");
    card.setAttribute("aria-expanded", "true");
    detail.hidden = false;

    speakKorean(item.char);
}

// 收合目前展開的卡片
function closePronunciationDetail() {
    window.speechSynthesis?.cancel();

    document.querySelectorAll(".pronunciation-card-wrapper").forEach(wrapper => {
        wrapper.classList.remove("active");

        const card = wrapper.querySelector(".pronunciation-card");
        const detail = wrapper.querySelector(".pronunciation-inline-detail");

        if (card) {
            card.classList.remove("active");
            card.setAttribute("aria-expanded", "false");
        }

        if (detail) {
            detail.hidden = true;
        }
    });

    selectedItem = null;
}

// 播放韓文發音
function speakKorean(text) {
    if (!("speechSynthesis" in window)) {
        alert("目前瀏覽器不支援語音播放功能。");
        return;
    }

    const synth = window.speechSynthesis;

    synth.cancel();

    function playWithKoreanVoice() {
        const voices = synth.getVoices();

        const koreanVoice = voices.find(voice =>
            voice.lang.toLowerCase().startsWith("ko")
        );

        if (!koreanVoice) {
            alert("目前找不到韓文語音，請確認裝置或瀏覽器是否已安裝韓文語音。");
            return;
        }

        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "ko-KR";
        speech.voice = koreanVoice;
        speech.rate = 0.8;

        synth.speak(speech);
    }

    const voices = synth.getVoices();

    if (voices.length > 0) {
        playWithKoreanVoice();
    } else {
        synth.addEventListener("voiceschanged", function onVoicesChanged() {
            synth.removeEventListener("voiceschanged", onVoicesChanged);
            playWithKoreanVoice();
        }, { once: true });
    }
}

// 隨機抽取音節
function randomPronunciation() {
    const category = getCurrentCategory();

    const randomIndex = Math.floor(
        Math.random() * category.items.length
    );

    const item = category.items[randomIndex];

    const wrappers = Array.from(
        pronunciationList.querySelectorAll(".pronunciation-card-wrapper")
    );

    const index = category.items.indexOf(item);
    const wrapper = wrappers[index];

    const card = wrapper.querySelector(".pronunciation-card");
    const detail = wrapper.querySelector(".pronunciation-inline-detail");

    openPronunciationDetail(item, wrapper, detail, card);

    wrapper.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

// 初始化
randomButton.addEventListener("click", randomPronunciation);

renderPronunciationTabs();
renderPronunciationList();
