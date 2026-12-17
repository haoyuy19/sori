// Hangeul Bridge — Complete 24 Basic Jamo Dataset (14 Consonants + 10 Vowels)
// Each entry connects: Hangeul <-> Chinese Pinyin Approx <-> English Anchor
// Includes Example Word, Starter Sentence (基础例句), and Modern Daily/Vlog Sentence (日常例句)
// Every sentence has word-by-word Chinese glosses (`gloss`) and `target: true` highlighting.

window.HANGEUL_DATA = [
  // ===================== 14 CONSONANTS (辅音) =====================
  {
    id: "g",
    jamo: "ㄱ",
    type: "consonant",
    nameKo: "기역",
    nameZh: "辅音 ㄱ (giyeok)",
    nameEn: "Consonant ㄱ (giyeok)",
    ttsLetter: "그",
    pinyin: "g / k (轻柔不送气)",
    englishAnchor: "Soft 'g' in 'go' (at word start, softer than English 'k')",
    roman: "g / k",
    noteZh: "词首读轻柔不送气的 k/g（介于“哥”和“科”之间，声带不剧烈震动）；夹在元音中间时浊化接近轻“g”；作收音时舌根堵住气流不爆破。",
    noteEn: "At the start of a word, pronounce as a soft, unaspirated k/g (no puff of air). Between vowels it softens to a voiced 'g'. As a final consonant (batchim), stop airflow at the back of the tongue without releasing.",
    word: {
      ko: "가방",
      pinyin: "ga-bang",
      roman: "ga-bang",
      meaningZh: "包 / 书包",
      meaningEn: "bag / backpack"
    },
    starterSentence: {
      ko: "가방이 정말 예뻐요.",
      pinyin: "ga-bang-i jeong-mal ye-ppeo-yo",
      roman: "gabang-i jeongmal yeppeoyo",
      meaningZh: "这个包真好看。",
      meaningEn: "The bag is really pretty.",
      gloss: [
        { w: "가방이", zh: "包(主语)", target: true },
        { w: "정말", zh: "真的" },
        { w: "예뻐요.", zh: "好看" }
      ]
    },
    dailySentence: {
      ko: "오늘 출근할 때 가방에 보조 배터리를 챙겼어요.",
      pinyin: "o-neul chul-geun-hal ttae ga-bang-e bo-jo bae-teo-ri-leul chaeng-gyeo-sseo-yo",
      roman: "oneul chulgeunhal ttae gabang-e bojo baeteorireul chaenggyeosseoyo",
      meaningZh: "今天上班时我在包里装了充电宝。",
      meaningEn: "I packed a power bank in my bag before heading to work today.",
      gloss: [
        { w: "오늘", zh: "今天" },
        { w: "출근할", zh: "上班" },
        { w: "때", zh: "的时候" },
        { w: "가방에", zh: "在包里", target: true },
        { w: "보조", zh: "备用" },
        { w: "배터리를", zh: "电池/充电宝" },
        { w: "챙겼어요.", zh: "带上了" }
      ]
    }
  },
  {
    id: "n",
    jamo: "ㄴ",
    type: "consonant",
    nameKo: "니은",
    nameZh: "辅音 ㄴ (nieun)",
    nameEn: "Consonant ㄴ (nieun)",
    ttsLetter: "느",
    pinyin: "n (“呢”)",
    englishAnchor: "'n' in 'nice' (clean nasal alveolar)",
    roman: "n",
    noteZh: "和中文拼音 n（“呢”）几乎完全一致！舌尖轻抵上齿龈，气流从鼻腔出来。注意南方朋友不要把 n 和 l 混读。",
    noteEn: "Matches English 'n' in 'nice' and Mandarin 'n'. Rest the tip of your tongue gently against the upper gum ridge and let air flow through the nose.",
    word: {
      ko: "나무",
      pinyin: "na-mu",
      roman: "na-mu",
      meaningZh: "树 / 木头",
      meaningEn: "tree / wood"
    },
    starterSentence: {
      ko: "공원 나무가 커요.",
      pinyin: "gong-won na-mu-ga keo-yo",
      roman: "gongwon namuga keoyo",
      meaningZh: "公园里的树很大。",
      meaningEn: "The trees in the park are big.",
      gloss: [
        { w: "공원", zh: "公园" },
        { w: "나무가", zh: "树(主语)", target: true },
        { w: "커요.", zh: "很大" }
      ]
    },
    dailySentence: {
      ko: "한강 공원 나무 아래에서 돗자리를 펴고 쉬었어요.",
      pinyin: "han-gang gong-won na-mu a-lae-e-seo dot-ja-li-leul pyeo-go swi-eo-sseo-yo",
      roman: "hangang gongwon namu araeseo dotjarireul pyeogo swieosseoyo",
      meaningZh: "我在汉江公园的树下铺了野餐垫休息。",
      meaningEn: "I spread a picnic mat under the trees at Hangang Park and chilled.",
      gloss: [
        { w: "한강", zh: "汉江" },
        { w: "공원", zh: "公园" },
        { w: "나무", zh: "树", target: true },
        { w: "아래에서", zh: "在下面" },
        { w: "돗자리를", zh: "野餐垫" },
        { w: "펴고", zh: "铺开然后" },
        { w: "쉬었어요.", zh: "休息了" }
      ]
    }
  },
  {
    id: "d",
    jamo: "ㄷ",
    type: "consonant",
    nameKo: "디귿",
    nameZh: "辅音 ㄷ (digeut)",
    nameEn: "Consonant ㄷ (digeut)",
    ttsLetter: "드",
    pinyin: "d / t (不送气清音)",
    englishAnchor: "Unaspirated 'd/t' like 't' in 'stop'",
    roman: "d / t",
    noteZh: "词首读不送气的 t/d（类似拼音 d 但声带更轻，接近“得”但不带强气流）；夹在元音之间时变成清脆的“d”。",
    noteEn: "Unaspirated dental stop: at word start it sounds like the 't' in 'stop' (no puff of air). Between vowels it sounds like a gentle 'd'.",
    word: {
      ko: "도시",
      pinyin: "do-si",
      roman: "do-si",
      meaningZh: "城市 / 都市",
      meaningEn: "city"
    },
    starterSentence: {
      ko: "서울은 멋진 도시예요.",
      pinyin: "seo-ul-eun meot-jin do-si-ye-yo",
      roman: "seoureun meotjin dosiyeyo",
      meaningZh: "首尔是一座很酷的城市。",
      meaningEn: "Seoul is a cool city.",
      gloss: [
        { w: "서울은", zh: "首尔" },
        { w: "멋진", zh: "很帅/很棒的" },
        { w: "도시예요.", zh: "是城市", target: true }
      ]
    },
    dailySentence: {
      ko: "밤이 되면 이 도시는 야경이 진짜 예뻐요.",
      pinyin: "bam-i doe-myeon i do-si-neun ya-gyeong-i jin-jja ye-ppeo-yo",
      roman: "bami doemyeon i dosineun yagyeong-i jinjja yeppeoyo",
      meaningZh: "到了晚上，这座城市的夜景真的超美。",
      meaningEn: "When night falls, this city's night view is seriously gorgeous.",
      gloss: [
        { w: "밤이", zh: "夜晚" },
        { w: "되면", zh: "一到" },
        { w: "이", zh: "这座" },
        { w: "도시는", zh: "城市", target: true },
        { w: "야경이", zh: "夜景" },
        { w: "진짜", zh: "真的" },
        { w: "예뻐요.", zh: "很漂亮" }
      ]
    }
  },
  {
    id: "r",
    jamo: "ㄹ",
    type: "consonant",
    nameKo: "리을",
    nameZh: "辅音 ㄹ (rieul)",
    nameEn: "Consonant ㄹ (rieul)",
    ttsLetter: "르",
    pinyin: "l / r (轻弹舌“了”)",
    englishAnchor: "Tapped 'r/tt' in American 'butter' (at start); 'l' at syllable end",
    roman: "r / l",
    noteZh: "它既不是英语卷舌 r，也不是死板的 l：在词首或元音间时舌尖轻弹一下上齿龈（像极轻的“拉”）；在词尾作收音时读清晰的边音“l”。",
    noteEn: "Between vowels or at the start, tap the tongue tip once lightly against the upper ridge (like 'tt' in American 'water'). At the end of a syllable, hold it as a soft 'l'.",
    word: {
      ko: "라떼",
      pinyin: "la-tte",
      roman: "la-tte",
      meaningZh: "拿铁咖啡",
      meaningEn: "latte"
    },
    starterSentence: {
      ko: "아이스 라떼 주세요.",
      pinyin: "a-i-seu la-tte ju-se-yo",
      roman: "aiseu latte juseyo",
      meaningZh: "请给我一杯冰拿铁。",
      meaningEn: "An iced latte, please.",
      gloss: [
        { w: "아이스", zh: "冰的" },
        { w: "라떼", zh: "拿铁", target: true },
        { w: "주세요.", zh: "请给我" }
      ]
    },
    dailySentence: {
      ko: "라떼는 우유 대신 밀크로 바꿔 주실 수 있나요?",
      pinyin: "la-tte-neun u-yu dae-sin mil-keu-lo ba-kkwo ju-sil su it-na-yo",
      roman: "latteneun uyu daesin milkeuro bakkwo jusil su innayo",
      meaningZh: "拿铁可以帮我把牛奶换成植物奶吗？",
      meaningEn: "Could you swap the dairy milk in the latte for alt-milk?",
      gloss: [
        { w: "라떼는", zh: "拿铁(的话)", target: true },
        { w: "우유", zh: "牛奶" },
        { w: "대신", zh: "代替" },
        { w: "밀크로", zh: "换成(植物)奶" },
        { w: "바꿔", zh: "换一下" },
        { w: "주실", zh: "给(我)" },
        { w: "수", zh: "可能/可以" },
        { w: "있나요?", zh: "吗？" }
      ]
    }
  },
  {
    id: "m",
    jamo: "ㅁ",
    type: "consonant",
    nameKo: "미음",
    nameZh: "辅音 ㅁ (mieum)",
    nameEn: "Consonant ㅁ (mieum)",
    ttsLetter: "므",
    pinyin: "m (“么”)",
    englishAnchor: "'m' in 'mom' (closed lips nasal)",
    roman: "m",
    noteZh: "和中文拼音 m（“么”）及英语 m 完全相同。双唇自然闭拢，声音从鼻腔发出；形状像一张方形的嘴巴，很好记！",
    noteEn: "Identical to English 'm' in 'mom' and Mandarin 'm'. The square shape even looks like a closed mouth!",
    word: {
      ko: "마음",
      pinyin: "ma-eum",
      roman: "ma-eum",
      meaningZh: "心意 / 心情",
      meaningEn: "heart / mind / feeling"
    },
    starterSentence: {
      ko: "마음이 따뜻해요.",
      pinyin: "ma-eum-i tta-tteut-hae-yo",
      roman: "maeumi ttatteuthaeyo",
      meaningZh: "心地很温暖。",
      meaningEn: "Warm-hearted / feels warm.",
      gloss: [
        { w: "마음이", zh: "心/心意", target: true },
        { w: "따뜻해요.", zh: "很温暖" }
      ]
    },
    dailySentence: {
      ko: "카페 분위기가 너무 마음에 들어서 자주 와요.",
      pinyin: "ka-pe bun-wi-gi-ga neo-mu ma-eum-e deul-eo-seo ja-ju wa-yo",
      roman: "kape bunwigiga neomu maeume deureoseo jaju wayo",
      meaningZh: "我超喜欢这家咖啡店的氛围，所以经常来。",
      meaningEn: "I love the vibe of this café so much that I come here often.",
      gloss: [
        { w: "카페", zh: "咖啡馆" },
        { w: "분위기가", zh: "氛围" },
        { w: "너무", zh: "太/非常" },
        { w: "마음에", zh: "合心意", target: true },
        { w: "들어서", zh: "因为喜欢" },
        { w: "자주", zh: "经常" },
        { w: "와요.", zh: "来" }
      ]
    }
  },
  {
    id: "b",
    jamo: "ㅂ",
    type: "consonant",
    nameKo: "비읍",
    nameZh: "辅音 ㅂ (bieup)",
    nameEn: "Consonant ㅂ (bieup)",
    ttsLetter: "브",
    pinyin: "b / p (不送气清音)",
    englishAnchor: "Soft unaspirated 'b/p' like 'p' in 'spin'",
    roman: "b / p",
    noteZh: "词首不送气，介于拼音 b（“波”）和轻 p 之间，嘴唇不要用力喷气；夹在元音间时听起来就像柔和的“b”。",
    noteEn: "Unaspirated bilabial stop: softer than English 'p', closer to the 'p' in 'spin'. Between vowels it voices into a smooth 'b'.",
    word: {
      ko: "바다",
      pinyin: "ba-da",
      roman: "ba-da",
      meaningZh: "大海",
      meaningEn: "ocean / sea"
    },
    starterSentence: {
      ko: "여름 바다가 좋아요.",
      pinyin: "yeo-leum ba-da-ga jo-a-yo",
      roman: "yeoreum badaga joayo",
      meaningZh: "我喜欢夏天的大海。",
      meaningEn: "I like the summer sea.",
      gloss: [
        { w: "여름", zh: "夏天" },
        { w: "바다가", zh: "大海", target: true },
        { w: "좋아요.", zh: "喜欢/好" }
      ]
    },
    dailySentence: {
      ko: "주말에 친구들이랑 부산 바다 보러 가기로 했어요.",
      pinyin: "ju-mal-e chin-gu-deul-i-lang bu-san ba-da bo-leo ga-gi-lo hae-sseo-yo",
      roman: "jumare chingudeurirang busan bada boreo gagiro haesseoyo",
      meaningZh: "周末和朋友们约好去釜山看海了。",
      meaningEn: "I made plans with friends to go see the Busan sea this weekend.",
      gloss: [
        { w: "주말에", zh: "周末" },
        { w: "친구들이랑", zh: "和朋友们" },
        { w: "부산", zh: "釜山" },
        { w: "바다", zh: "大海", target: true },
        { w: "보러", zh: "去看" },
        { w: "가기로", zh: "决定去" },
        { w: "했어요.", zh: "了" }
      ]
    }
  },
  {
    id: "s",
    jamo: "ㅅ",
    type: "consonant",
    nameKo: "시옷",
    nameZh: "辅音 ㅅ (siot)",
    nameEn: "Consonant ㅅ (siot)",
    ttsLetter: "스",
    pinyin: "s / x (遇 i 似“西”)",
    englishAnchor: "'s' in 'see' (becomes 'sh' before 'i' or 'y-')",
    roman: "s / sh",
    noteZh: "平时像较柔和的拼音 s（“思”），但遇到 ㅣ(i) 或 ㅑㅕㅛㅠ 等带 y 的元音时，会自动变成接近拼音 x（“西”）或英语 sh 的音！",
    noteEn: "Usually a gentle 's' (less hissy than English 's'). Before 'i' (ㅣ) or 'y-' vowels (ㅑ/ㅕ/ㅛ/ㅠ), it shifts naturally to 'sh' (like 'she').",
    word: {
      ko: "시간",
      pinyin: "xi-gan",
      roman: "si-gan",
      meaningZh: "时间",
      meaningEn: "time"
    },
    starterSentence: {
      ko: "지금 시간이 있어요?",
      pinyin: "ji-geum xi-gan-i i-sseo-yo",
      roman: "jigeum sigani isseoyo",
      meaningZh: "你现在有时间吗？",
      meaningEn: "Do you have time right now?",
      gloss: [
        { w: "지금", zh: "现在" },
        { w: "시간이", zh: "时间", target: true },
        { w: "있어요?", zh: "有吗？" }
      ]
    },
    dailySentence: {
      ko: "요즘 일이 너무 많아서 쉴 시간도 부족해요.",
      pinyin: "yo-jeum il-i neo-mu man-a-seo swil xi-gan-do bu-jok-hae-yo",
      roman: "yojeum iri neomu manaseo swil sigando bujokhaeyo",
      meaningZh: "最近事情太多了，连休息的时间都不够。",
      meaningEn: "I've had so much work lately that I barely have time to rest.",
      gloss: [
        { w: "요즘", zh: "最近" },
        { w: "일이", zh: "事情/工作" },
        { w: "너무", zh: "太多" },
        { w: "많아서", zh: "因为多" },
        { w: "쉴", zh: "休息的" },
        { w: "시간도", zh: "时间也", target: true },
        { w: "부족해요.", zh: "不够" }
      ]
    }
  },
  {
    id: "ng",
    jamo: "ㅇ",
    type: "consonant",
    nameKo: "이응",
    nameZh: "辅音 ㅇ (ieung)",
    nameEn: "Consonant ㅇ (ieung)",
    ttsLetter: "응",
    pinyin: "词首静音 / 韵尾 -ng",
    englishAnchor: "Silent at start; '-ng' in 'song' at syllable end",
    roman: "- / ng",
    noteZh: "一字两用！放在音节开头只是占位的“零声母”，完全不发音（直接读后面的元音）；放在音节底部作收音时，读后鼻音 -ng。",
    noteEn: "Dual role: completely silent placeholder when at the top/left of a syllable block; pronounced '-ng' (as in 'song') when at the bottom.",
    word: {
      ko: "안녕",
      pinyin: "an-nyeong",
      roman: "an-nyeong",
      meaningZh: "你好 / 安宁",
      meaningEn: "hello / peace"
    },
    starterSentence: {
      ko: "안녕하세요, 반가워요!",
      pinyin: "an-nyeong-ha-se-yo ban-ga-wo-yo",
      roman: "annyeonghaseyo, bangawoyo",
      meaningZh: "您好，很高兴见到您！",
      meaningEn: "Hello, nice to meet you!",
      gloss: [
        { w: "안녕하세요,", zh: "您好", target: true },
        { w: "반가워요!", zh: "很高兴见到您" }
      ]
    },
    dailySentence: {
      ko: "오랜만에 만나니까 반가워서 안녕 인사만 한참 했어요.",
      pinyin: "o-laen-man-e man-na-ni-kka ban-ga-wo-seo an-nyeong in-sa-man han-cham hae-sseo-yo",
      roman: "oraenmane mannanikka bangawoseo annyeong insaman hancham haesseoyo",
      meaningZh: "好久不见太开心了，光打招呼说你好就聊了好半天。",
      meaningEn: "It'd been so long since we met that we stood greeting each other forever.",
      gloss: [
        { w: "오랜만에", zh: "时隔好久" },
        { w: "만나니까", zh: "因为见面" },
        { w: "반가워서", zh: "太高兴了" },
        { w: "안녕", zh: "你好", target: true },
        { w: "인사만", zh: "光打招呼" },
        { w: "한참", zh: "好半天" },
        { w: "했어요.", zh: "做了/聊了" }
      ]
    }
  },
  {
    id: "j",
    jamo: "ㅈ",
    type: "consonant",
    nameKo: "지읒",
    nameZh: "辅音 ㅈ (jieut)",
    nameEn: "Consonant ㅈ (jieut)",
    ttsLetter: "즈",
    pinyin: "j / z (不送气清音)",
    englishAnchor: "Soft 'j' in 'juice' (tongue flatter, less air)",
    roman: "j",
    noteZh: "词首不送气，听起来像轻柔版的拼音 j（“基”）或 z；夹在元音之间时更接近浊化的“j”。注意不要像“七”那样吐大气。",
    noteEn: "Unaspirated palatal sound between 'j' and 'ch' at the start of a word; becomes a clear soft 'j' between vowels.",
    word: {
      ko: "주말",
      pinyin: "ju-mal",
      roman: "ju-mal",
      meaningZh: "周末",
      meaningEn: "weekend"
    },
    starterSentence: {
      ko: "주말에 뭐 해요?",
      pinyin: "ju-mal-e mwo hae-yo",
      roman: "jumare mwo haeyo",
      meaningZh: "周末做什么？",
      meaningEn: "What are you doing this weekend?",
      gloss: [
        { w: "주말에", zh: "在周末", target: true },
        { w: "뭐", zh: "什么" },
        { w: "해요?", zh: "做？" }
      ]
    },
    dailySentence: {
      ko: "이번 주말에는 집에서 넷플릭스 보면서 푹 쉴 거예요.",
      pinyin: "i-beon ju-mal-e-neun jib-e-seo net-peul-lik-seu bo-myeon-seo puk swil geo-ye-yo",
      roman: "ibeon jumareneun jibeseo netpeullikseu bomyeonseo puk swil geoyeyo",
      meaningZh: "这个周末我打算在家边看 Netflix 边好好休息。",
      meaningEn: "This weekend I'm just going to stay home, watch Netflix, and rest up.",
      gloss: [
        { w: "이번", zh: "这次" },
        { w: "주말에는", zh: "周末的话", target: true },
        { w: "집에서", zh: "在家里" },
        { w: "넷플릭스", zh: "Netflix" },
        { w: "보면서", zh: "一边看" },
        { w: "푹", zh: "好好地" },
        { w: "쉴", zh: "休息" },
        { w: "거예요.", zh: "打算/将要" }
      ]
    }
  },
  {
    id: "ch",
    jamo: "ㅊ",
    type: "consonant",
    nameKo: "치읓",
    nameZh: "辅音 ㅊ (chieut)",
    nameEn: "Consonant ㅊ (chieut)",
    ttsLetter: "츠",
    pinyin: "q / ch (强送气)",
    englishAnchor: "Strongly aspirated 'ch' in 'cheese!'",
    roman: "ch",
    noteZh: "ㅈ 头上多了一点/一横，代表“送气加强版”！像拼音 q（“七”）或英语 ch，发音时手放在嘴前能感觉到明显气流。",
    noteEn: "ㅈ with an extra top stroke = strong burst of air! Pronounced like a crisp, breathy 'ch' in 'church' or 'cheese'.",
    word: {
      ko: "친구",
      pinyin: "chin-gu",
      roman: "chin-gu",
      meaningZh: "朋友",
      meaningEn: "friend"
    },
    starterSentence: {
      ko: "제 한국 친구예요.",
      pinyin: "je han-guk chin-gu-ye-yo",
      roman: "je hanguk chinguyeyo",
      meaningZh: "这是我的韩国朋友。",
      meaningEn: "This is my Korean friend.",
      gloss: [
        { w: "제", zh: "我的" },
        { w: "한국", zh: "韩国" },
        { w: "친구예요.", zh: "是朋友", target: true }
      ]
    },
    dailySentence: {
      ko: "퇴근하고 오랜만에 친구랑 성수동에서 저녁 먹었어요.",
      pinyin: "toe-geun-ha-go o-laen-man-e chin-gu-lang seong-su-dong-e-seo jeo-nyeok meok-eo-sseo-yo",
      roman: "toegeunhago oraenmane chingurang seongsudong-eseo jeonyeok meogeosseoyo",
      meaningZh: "下班后和好久不见的朋友在圣水洞吃了晚饭。",
      meaningEn: "After work, I caught up with a friend over dinner in Seongsu-dong.",
      gloss: [
        { w: "퇴근하고", zh: "下班后" },
        { w: "오랜만에", zh: "久违地" },
        { w: "친구랑", zh: "和朋友", target: true },
        { w: "성수동에서", zh: "在圣水洞" },
        { w: "저녁", zh: "晚饭" },
        { w: "먹었어요.", zh: "吃了" }
      ]
    }
  },
  {
    id: "k",
    jamo: "ㅋ",
    type: "consonant",
    nameKo: "키읔",
    nameZh: "辅音 ㅋ (kieuk)",
    nameEn: "Consonant ㅋ (kieuk)",
    ttsLetter: "크",
    pinyin: "k (“科”，强送气)",
    englishAnchor: "Breathy 'k' in 'kite' or 'coffee'",
    roman: "k",
    noteZh: "ㄱ 里面多了一横，是强送气版本！就像中文拼音 k（“科”），爆破出一股明显的气流。外来词（咖啡 커피、相机 카메라）最常用它。",
    noteEn: "ㄱ with an extra horizontal stroke = aspirated 'k' as in 'kite' or 'coffee'. Very common in Korean loanwords.",
    word: {
      ko: "커피",
      pinyin: "keo-pi",
      roman: "keo-pi",
      meaningZh: "咖啡",
      meaningEn: "coffee"
    },
    starterSentence: {
      ko: "따뜻한 커피 한 잔.",
      pinyin: "tta-tteut-han keo-pi han jan",
      roman: "ttatteuthan keopi han jan",
      meaningZh: "一杯热咖啡。",
      meaningEn: "One cup of hot coffee.",
      gloss: [
        { w: "따뜻한", zh: "热的/温暖的" },
        { w: "커피", zh: "咖啡", target: true },
        { w: "한", zh: "一" },
        { w: "잔.", zh: "杯" }
      ]
    },
    dailySentence: {
      ko: "아침에 일어나자마자 커피부터 한 잔 마셔야 정신이 들어요.",
      pinyin: "a-chim-e il-eo-na-ja-ma-ja keo-pi-bu-teo han jan ma-syeo-ya jeong-sin-i deul-eo-yo",
      roman: "achime ireonajamaja keopibuteo han jan masyeoya jeongsini deureoyo",
      meaningZh: "早上一起床得先喝一杯咖啡才能清醒过来。",
      meaningEn: "I need to drink a cup of coffee right after waking up to feel awake.",
      gloss: [
        { w: "아침에", zh: "早上" },
        { w: "일어나자마자", zh: "一起床就" },
        { w: "커피부터", zh: "先从咖啡", target: true },
        { w: "한", zh: "一" },
        { w: "잔", zh: "杯" },
        { w: "마셔야", zh: "得喝" },
        { w: "정신이", zh: "精神/清醒" },
        { w: "들어요.", zh: "进来/恢复" }
      ]
    }
  },
  {
    id: "t",
    jamo: "ㅌ",
    type: "consonant",
    nameKo: "티읕",
    nameZh: "辅音 ㅌ (tieut)",
    nameEn: "Consonant ㅌ (tieut)",
    ttsLetter: "트",
    pinyin: "t (“特”，强送气)",
    englishAnchor: "Crisp breathy 't' in 'time' or 'tea'",
    roman: "t",
    noteZh: "ㄷ 多加一横，变成强送气的拼音 t（“特”），吐气明显，不像 ㄷ 那么轻。",
    noteEn: "ㄷ with an extra stroke = strong aspirated 't' like in 'tea' or 'time', with a clear puff of air.",
    word: {
      ko: "택시",
      pinyin: "taek-xi",
      roman: "taek-si",
      meaningZh: "出租车",
      meaningEn: "taxi"
    },
    starterSentence: {
      ko: "여기서 택시 타요.",
      pinyin: "yeo-gi-seo taek-xi ta-yo",
      roman: "yeogiseo taeksi tayo",
      meaningZh: "在这里坐出租车。",
      meaningEn: "Let's take a taxi here.",
      gloss: [
        { w: "여기서", zh: "在这里" },
        { w: "택시", zh: "出租车", target: true },
        { w: "타요.", zh: "乘坐" }
      ]
    },
    dailySentence: {
      ko: "비가 너무 많이 와서 지하철 대신 택시 타고 집에 갔어요.",
      pinyin: "bi-ga neo-mu man-i wa-seo ji-ha-cheol dae-sin taek-xi ta-go jib-e ga-sseo-yo",
      roman: "biga neomu mani waseo jihacheol daesin taeksi tago jibe gasseoyo",
      meaningZh: "雨下得太大了，我没坐地铁而是打车回家的。",
      meaningEn: "It was pouring so hard that I took a taxi home instead of the subway.",
      gloss: [
        { w: "비가", zh: "雨" },
        { w: "너무", zh: "太" },
        { w: "많이", zh: "大/多" },
        { w: "와서", zh: "因为下" },
        { w: "지하철", zh: "地铁" },
        { w: "대신", zh: "代替" },
        { w: "택시", zh: "出租车", target: true },
        { w: "타고", zh: "坐着" },
        { w: "집에", zh: "回家" },
        { w: "갔어요.", zh: "去了" }
      ]
    }
  },
  {
    id: "p",
    jamo: "ㅍ",
    type: "consonant",
    nameKo: "피읖",
    nameZh: "辅音 ㅍ (pieup)",
    nameEn: "Consonant ㅍ (pieup)",
    ttsLetter: "프",
    pinyin: "p (“坡”，强送气)",
    englishAnchor: "Crisp breathy 'p' in 'pie' or 'pizza'",
    roman: "p",
    noteZh: "ㅂ 的送气强化版！双唇闭紧再猛地吐出一口气，完全对应汉语拼音 p（“坡”）。",
    noteEn: "The aspirated cousin of ㅂ: press lips together and release a strong puff of air, like 'p' in 'pie'.",
    word: {
      ko: "피곤",
      pinyin: "pi-gon",
      roman: "pi-gon",
      meaningZh: "疲惫 / 累",
      meaningEn: "tired / fatigued"
    },
    starterSentence: {
      ko: "조금 피곤해요.",
      pinyin: "jo-geum pi-gon-hae-yo",
      roman: "jogeum pigonhaeyo",
      meaningZh: "有点累。",
      meaningEn: "I'm a bit tired.",
      gloss: [
        { w: "조금", zh: "稍微/有点" },
        { w: "피곤해요.", zh: "累/疲惫", target: true }
      ]
    },
    dailySentence: {
      ko: "오늘 너무 피곤해서 그냥 일찍 집에 가서 쉬고 싶어요.",
      pinyin: "o-neul neo-mu pi-gon-hae-seo geu-nyang il-jjik jib-e ga-seo swi-go sip-eo-yo",
      roman: "oneul neomu pigonhaeseo geunyang iljjik jibe gaseo swigo sipeoyo",
      meaningZh: "今天太累了，就想早点回家休息。",
      meaningEn: "I'm so tired today that I just want to go home early and rest.",
      gloss: [
        { w: "오늘", zh: "今天" },
        { w: "너무", zh: "太" },
        { w: "피곤해서", zh: "因为累", target: true },
        { w: "그냥", zh: "干脆/就" },
        { w: "일찍", zh: "早早地" },
        { w: "집에", zh: "回家" },
        { w: "가서", zh: "去然后" },
        { w: "쉬고", zh: "休息" },
        { w: "싶어요.", zh: "想要" }
      ]
    }
  },
  {
    id: "h",
    jamo: "ㅎ",
    type: "consonant",
    nameKo: "히읗",
    nameZh: "辅音 ㅎ (hieut)",
    nameEn: "Consonant ㅎ (hieut)",
    ttsLetter: "흐",
    pinyin: "h (“呵”，轻柔吐气)",
    englishAnchor: "Soft 'h' in 'hello' (lighter than Chinese 'h')",
    roman: "h",
    noteZh: "像英语的 h（“hello”），从喉咙轻轻哈出一口气；注意比中文拼音 h（“喝”）擦音更轻、更松，不刮嗓子。在词中常会变弱甚至被连读省略。",
    noteEn: "Like a soft, airy English 'h' in 'hello'—gentler than Mandarin 'h' (no throat friction). Often weakens or drops in rapid speech between vowels.",
    word: {
      ko: "하늘",
      pinyin: "ha-neul",
      roman: "ha-neul",
      meaningZh: "天空",
      meaningEn: "sky"
    },
    starterSentence: {
      ko: "오늘 하늘이 맑아요.",
      pinyin: "o-neul ha-neul-i mal-ga-yo",
      roman: "oneul haneuri malgayo",
      meaningZh: "今天天空很晴朗。",
      meaningEn: "The sky is clear today.",
      gloss: [
        { w: "오늘", zh: "今天" },
        { w: "하늘이", zh: "天空", target: true },
        { w: "맑아요.", zh: "很晴朗" }
      ]
    },
    dailySentence: {
      ko: "비 온 뒤라서 그런지 하늘이 완전 파랗고 예쁘네요.",
      pinyin: "bi on dwi-la-seo geu-leon-ji ha-neul-i wan-jeon pa-lat-go ye-ppeu-ne-yo",
      roman: "bi on dwiraseo geureonji haneuri wanjeon parako yeppeuneyo",
      meaningZh: "大概因为下过雨吧，天空蓝得特别好看。",
      meaningEn: "Maybe because it just rained, the sky is completely blue and gorgeous.",
      gloss: [
        { w: "비", zh: "雨" },
        { w: "온", zh: "下过" },
        { w: "뒤라서", zh: "因为之后" },
        { w: "그런지", zh: "不知是不是" },
        { w: "하늘이", zh: "天空", target: true },
        { w: "완전", zh: "完全/超级" },
        { w: "파랗고", zh: "蓝而且" },
        { w: "예쁘네요.", zh: "真好看呀" }
      ]
    }
  },

  // ===================== 10 BASIC VOWELS (元音 · 按笔画与发音规律排序) =====================
  // 1-stroke base lines: ㅣ (vertical) → ㅡ (horizontal)
  // Vertical + ticks (unrounded): ㅏ → ㅑ, ㅓ → ㅕ
  // Horizontal + ticks (rounded): ㅗ → ㅛ, ㅜ → ㅠ
  {
    id: "i",
    jamo: "ㅣ",
    type: "vowel",
    nameKo: "이",
    nameZh: "元音 ㅣ (i · 单竖基础)",
    nameEn: "Vowel ㅣ (i · 1-stroke vertical)",
    ttsLetter: "이",
    pinyin: "i (“衣”)",
    englishAnchor: "'ee' in 'see' (high front vowel)",
    roman: "i",
    noteZh: "最简单的 1 笔竖线！和中文拼音 i（“衣”）完全一样：嘴角向两边舒展，舌尖轻抵下齿背。后面的 ㅏ ㅑ ㅓ ㅕ 都是在这根竖线上加短横演变来的。",
    noteEn: "Simplest 1-stroke vertical line (standing person). Identical to 'ee' in 'see'. All vertical vowels (ㅏ ㅑ ㅓ ㅕ) build on this base line.",
    word: {
      ko: "이야기",
      pinyin: "i-ya-gi",
      roman: "i-ya-gi",
      meaningZh: "故事 / 聊天",
      meaningEn: "story / conversation"
    },
    starterSentence: {
      ko: "재미있는 이야기예요.",
      pinyin: "jae-mi-it-neun i-ya-gi-ye-yo",
      roman: "jaemiinneun iyagiyeyo",
      meaningZh: "是一个很有趣的故事。",
      meaningEn: "It's a fun story.",
      gloss: [
        { w: "재미있는", zh: "有趣的" },
        { w: "이야기예요.", zh: "是故事", target: true }
      ]
    },
    dailySentence: {
      ko: "오랜만에 만나서 커피 마시면서 재미있는 이야기 많이 나눴어요.",
      pinyin: "o-laen-man-e man-na-seo keo-pi ma-si-myeon-seo jae-mi-it-neun i-ya-gi man-i na-nwo-sseo-yo",
      roman: "oraenmane mannaseo keopi masimyeonseo jaemiinneun iyagi mani nanwosseoyo",
      meaningZh: "好久不见，边喝咖啡边聊了好多有趣的话题。",
      meaningEn: "We caught up over coffee after so long and shared tons of fun stories.",
      gloss: [
        { w: "오랜만에", zh: "久违地" },
        { w: "만나서", zh: "见面然后" },
        { w: "커피", zh: "咖啡" },
        { w: "마시면서", zh: "一边喝" },
        { w: "재미있는", zh: "有趣的" },
        { w: "이야기", zh: "故事/话题", target: true },
        { w: "많이", zh: "很多" },
        { w: "나눴어요.", zh: "分享/聊了" }
      ]
    }
  },
  {
    id: "eu",
    jamo: "ㅡ",
    type: "vowel",
    nameKo: "으",
    nameZh: "元音 ㅡ (eu · 单横基础)",
    nameEn: "Vowel ㅡ (eu · 1-stroke horizontal)",
    ttsLetter: "으",
    pinyin: "e / -i (扁平嘴唇，“思”的韵母)",
    englishAnchor: "Flat-lip 'uh' (smile wide with teeth nearly closed)",
    roman: "eu",
    noteZh: "1 笔平横线，口型也像这条横线一样扁平！把嘴角向两边拉平、上下牙轻合，发汉语“资/思(zi/si)”后面拖长的韵母声，千万别圆唇。后面的 ㅗ ㅛ ㅜ ㅠ 都是在这条横线上加短竖演变来的。",
    noteEn: "Simplest 1-stroke horizontal line (flat earth). Pull lips flat like the horizontal bar with teeth nearly closed. All rounded vowels (ㅗ ㅛ ㅜ ㅠ) build on this base line.",
    word: {
      ko: "음악",
      pinyin: "eum-ak",
      roman: "eum-ak",
      meaningZh: "音乐",
      meaningEn: "music"
    },
    starterSentence: {
      ko: "신나는 음악 들어요.",
      pinyin: "xin-na-neun eum-ak deul-eo-yo",
      roman: "sinnaneun eumak deureoyo",
      meaningZh: "听欢快的音乐。",
      meaningEn: "Listening to upbeat music.",
      gloss: [
        { w: "신나는", zh: "欢快的" },
        { w: "음악", zh: "音乐", target: true },
        { w: "들어요.", zh: "听" }
      ]
    },
    dailySentence: {
      ko: "지하철 탈 때 이어폰으로 좋아하는 음악 들으면 기분이 좋아져요.",
      pinyin: "ji-ha-cheol tal ttae i-eo-pon-eu-lo jo-a-ha-neun eum-ak deul-eu-myeon gi-bun-i jo-a-jyeo-yo",
      roman: "jihacheol tal ttae ieoponeuro joahaneun eumak deureumyeon gibuni joajyeoyo",
      meaningZh: "坐地铁时戴上耳机听喜欢的音乐，心情就会变好。",
      meaningEn: "Listening to my favorite music with earbuds on the subway always lifts my mood.",
      gloss: [
        { w: "지하철", zh: "地铁" },
        { w: "탈", zh: "乘坐" },
        { w: "때", zh: "的时候" },
        { w: "이어폰으로", zh: "用耳机" },
        { w: "좋아하는", zh: "喜欢的" },
        { w: "음악", zh: "音乐", target: true },
        { w: "들으면", zh: "一听的话" },
        { w: "기분이", zh: "心情" },
        { w: "좋아져요.", zh: "会变好" }
      ]
    }
  },
  {
    id: "a",
    jamo: "ㅏ",
    type: "vowel",
    nameKo: "아",
    nameZh: "元音 ㅏ (a)",
    nameEn: "Vowel ㅏ (a)",
    ttsLetter: "아",
    pinyin: "a (“啊”)",
    englishAnchor: "'a' in 'father' (open jaw)",
    roman: "a",
    noteZh: "嘴巴自然张大，舌头放平放低，和中文“啊”几乎一样。竖线朝右，记住“向右看是开朗的 a”。",
    noteEn: "Open your mouth wide with the tongue low and relaxed, just like 'a' in 'father'. Vertical line pointing right = bright 'a'.",
    word: {
      ko: "아침",
      pinyin: "a-chim",
      roman: "a-chim",
      meaningZh: "早上 / 早餐",
      meaningEn: "morning / breakfast"
    },
    starterSentence: {
      ko: "좋은 아침이에요!",
      pinyin: "jo-eun a-chim-i-e-yo",
      roman: "joeun achimieyo",
      meaningZh: "早上好！",
      meaningEn: "Good morning!",
      gloss: [
        { w: "좋은", zh: "美好的" },
        { w: "아침이에요!", zh: "是早上(早安)！", target: true }
      ]
    },
    dailySentence: {
      ko: "오늘은 알람보다 일찍 일어나서 아침을 천천히 먹었어요.",
      pinyin: "o-neul-eun al-lam-bo-da il-jjik il-eo-na-seo a-chim-eul cheon-cheon-hi meok-eo-sseo-yo",
      roman: "oneureun allamboda iljjik ireonaseo achimeul cheoncheonhi meogeosseoyo",
      meaningZh: "今天比闹钟还早起，慢慢地吃了早餐。",
      meaningEn: "I woke up earlier than my alarm today and had a slow breakfast.",
      gloss: [
        { w: "오늘은", zh: "今天" },
        { w: "알람보다", zh: "比闹钟" },
        { w: "일찍", zh: "早" },
        { w: "일어나서", zh: "起来然后" },
        { w: "아침을", zh: "早餐", target: true },
        { w: "천천히", zh: "慢慢地" },
        { w: "먹었어요.", zh: "吃了" }
      ]
    }
  },
  {
    id: "ya",
    jamo: "ㅑ",
    type: "vowel",
    nameKo: "야",
    nameZh: "元音 ㅑ (ya)",
    nameEn: "Vowel ㅑ (ya)",
    ttsLetter: "야",
    pinyin: "ya (“呀”)",
    englishAnchor: "'ya' in 'yard'",
    roman: "ya",
    noteZh: "在 ㅏ 上多加一横，等于在前面加上滑音 y-，读作快速连贯的“y + a”（就像汉语“呀”）。",
    noteEn: "ㅏ with a second horizontal stroke adds a 'y-' glide before 'a', sounding like 'ya' in 'yard'.",
    word: {
      ko: "야채",
      pinyin: "ya-chae",
      roman: "ya-chae",
      meaningZh: "蔬菜",
      meaningEn: "vegetables"
    },
    starterSentence: {
      ko: "야채가 신선해요.",
      pinyin: "ya-chae-ga xin-seon-hae-yo",
      roman: "yachaega sinseonhaeyo",
      meaningZh: "蔬菜很新鲜。",
      meaningEn: "The vegetables are fresh.",
      gloss: [
        { w: "야채가", zh: "蔬菜", target: true },
        { w: "신선해요.", zh: "很新鲜" }
      ]
    },
    dailySentence: {
      ko: "요즘 건강 생각해서 매일 야채 샐러드를 챙겨 먹어요.",
      pinyin: "yo-jeum geon-gang saeng-gak-hae-seo mae-il ya-chae sael-leo-deu-leul chaeng-gyeo meok-eo-yo",
      roman: "yojeum geongang saenggakhaeseo maeil yachae saelleodeureul chaenggyeo meogeoyo",
      meaningZh: "最近为了健康，每天都会坚持吃蔬菜沙拉。",
      meaningEn: "Lately I've been watching my health and eating a veggie salad every day.",
      gloss: [
        { w: "요즘", zh: "最近" },
        { w: "건강", zh: "健康" },
        { w: "생각해서", zh: "因为考虑" },
        { w: "매일", zh: "每天" },
        { w: "야채", zh: "蔬菜", target: true },
        { w: "샐러드를", zh: "沙拉" },
        { w: "챙겨", zh: "坚持/特意" },
        { w: "먹어요.", zh: "吃" }
      ]
    }
  },
  {
    id: "eo",
    jamo: "ㅓ",
    type: "vowel",
    nameKo: "어",
    nameZh: "元音 ㅓ (eo)",
    nameEn: "Vowel ㅓ (eo)",
    ttsLetter: "어",
    pinyin: "e / o (不圆唇的“哦”)",
    englishAnchor: "'u' in 'cup' / 'aw' in 'law' (relaxed, unrounded)",
    roman: "eo",
    noteZh: "中文里容易和 ㅗ 混淆的重点音！口型比 ㅏ 略收拢、但嘴唇【千万不要撮圆】，下巴微垂发出介于“哦”和“额”之间的音。",
    noteEn: "Key contrast with ㅗ: keep lips relaxed and UNROUNDED (don't pucker!), drop the jaw slightly, like 'uh/aw' in 'cup' or 'saw'.",
    word: {
      ko: "어제",
      pinyin: "eo-je",
      roman: "eo-je",
      meaningZh: "昨天",
      meaningEn: "yesterday"
    },
    starterSentence: {
      ko: "어제 비가 왔어요.",
      pinyin: "eo-je bi-ga wa-sseo-yo",
      roman: "eoje biga wasseoyo",
      meaningZh: "昨天下雨了。",
      meaningEn: "It rained yesterday.",
      gloss: [
        { w: "어제", zh: "昨天", target: true },
        { w: "비가", zh: "雨" },
        { w: "왔어요.", zh: "来了/下了" }
      ]
    },
    dailySentence: {
      ko: "어제 새로 나온 드라마 보느라 새벽 두 시에 잤어요.",
      pinyin: "eo-je sae-lo na-on deu-la-ma bo-neu-la sae-byeok du xi-e ja-sseo-yo",
      roman: "eoje saero naon deurama boneura saebyeok du sie jasseoyo",
      meaningZh: "昨天追新出的韩剧，结果凌晨两点才睡。",
      meaningEn: "I stayed up until 2 a.m. yesterday bingeing a brand-new K-drama.",
      gloss: [
        { w: "어제", zh: "昨天", target: true },
        { w: "새로", zh: "新" },
        { w: "나온", zh: "出来的" },
        { w: "드라마", zh: "电视剧" },
        { w: "보느라", zh: "因为看" },
        { w: "새벽", zh: "凌晨" },
        { w: "두", zh: "两" },
        { w: "시에", zh: "点" },
        { w: "잤어요.", zh: "睡了" }
      ]
    }
  },
  {
    id: "yeo",
    jamo: "ㅕ",
    type: "vowel",
    nameKo: "여",
    nameZh: "元音 ㅕ (yeo)",
    nameEn: "Vowel ㅕ (yeo)",
    ttsLetter: "여",
    pinyin: "yo / ye (y + ㅓ)",
    englishAnchor: "'yo' in 'yawn' / 'yuh' (unrounded)",
    roman: "yeo",
    noteZh: "ㅓ 加一横变成带 y- 滑音的 ㅕ。先摆出“衣(y)”的舌位，迅速滑向不圆唇的 ㅓ；不要读成圆唇的“优(ㅛ)”。",
    noteEn: "Add a 'y-' glide before unrounded ㅓ. Start near 'y' and open straight into a relaxed 'uh', keeping lips flat rather than rounded like ㅛ.",
    word: {
      ko: "여행",
      pinyin: "yeo-haeng",
      roman: "yeo-haeng",
      meaningZh: "旅行",
      meaningEn: "travel / trip"
    },
    starterSentence: {
      ko: "서울 여행 어때요?",
      pinyin: "seo-ul yeo-haeng eo-ttae-yo",
      roman: "seoul yeohaeng eottaeyo",
      meaningZh: "首尔旅行怎么样？",
      meaningEn: "How is the trip to Seoul?",
      gloss: [
        { w: "서울", zh: "首尔" },
        { w: "여행", zh: "旅行", target: true },
        { w: "어때요?", zh: "怎么样？" }
      ]
    },
    dailySentence: {
      ko: "다음 달에 휴가 내고 제주도로 혼자 여행 갈 계획이에요.",
      pinyin: "da-eum dal-e hyu-ga nae-go je-ju-do-lo hon-ja yeo-haeng gal gye-hoek-i-e-yo",
      roman: "daeum dare hyuga naego jejudoro honja yeohaeng gal gyehoegieyo",
      meaningZh: "我计划下个月请年假一个人去济州岛旅行。",
      meaningEn: "I'm planning to take leave next month and go on a solo trip to Jeju.",
      gloss: [
        { w: "다음", zh: "下个" },
        { w: "달에", zh: "月" },
        { w: "휴가", zh: "休假" },
        { w: "내고", zh: "请了然后" },
        { w: "제주도로", zh: "去济州岛" },
        { w: "혼자", zh: "独自" },
        { w: "여행", zh: "旅行", target: true },
        { w: "갈", zh: "去的" },
        { w: "계획이에요.", zh: "是计划" }
      ]
    }
  },
  {
    id: "o",
    jamo: "ㅗ",
    type: "vowel",
    nameKo: "오",
    nameZh: "元音 ㅗ (o)",
    nameEn: "Vowel ㅗ (o)",
    ttsLetter: "오",
    pinyin: "o / ou (圆唇“喔”)",
    englishAnchor: "Pure rounded 'o' (hold lips in a tight circle)",
    roman: "o",
    noteZh: "重点是【嘴唇撮成小圆圈】并保持不动，不要像英语“go”那样滑向 u！比拼音“喔”嘴唇更圆、更集中。",
    noteEn: "Round your lips into a steady, tight 'o' circle and DON'T glide into 'w/u' at the end (unlike English 'go').",
    word: {
      ko: "오늘",
      pinyin: "o-neul",
      roman: "o-neul",
      meaningZh: "今天",
      meaningEn: "today"
    },
    starterSentence: {
      ko: "오늘 날씨 진짜 좋다!",
      pinyin: "o-neul nal-ssi jin-jja jo-ta",
      roman: "oneul nalssi jinjja jota",
      meaningZh: "今天天气真好！",
      meaningEn: "The weather is so nice today!",
      gloss: [
        { w: "오늘", zh: "今天", target: true },
        { w: "날씨", zh: "天气" },
        { w: "진짜", zh: "真的" },
        { w: "좋다!", zh: "真好！" }
      ]
    },
    dailySentence: {
      ko: "오늘 퇴근길에 편의점 들러서 간식 좀 사 갈게요.",
      pinyin: "o-neul toe-geun-gil-e pyeon-ui-jeom deul-leo-seo gan-sik jom sa gal-ge-yo",
      roman: "oneul toegeungire pyeonuijeom deulleoseo gansik jom sa galgeyo",
      meaningZh: "今天下班路上我顺便去趟便利店买点零食回去。",
      meaningEn: "I'll stop by the convenience store on my way home from work today and grab some snacks.",
      gloss: [
        { w: "오늘", zh: "今天", target: true },
        { w: "퇴근길에", zh: "下班路上" },
        { w: "편의점", zh: "便利店" },
        { w: "들러서", zh: "顺路去" },
        { w: "간식", zh: "零食" },
        { w: "좀", zh: "一点" },
        { w: "사", zh: "买" },
        { w: "갈게요.", zh: "回去哦" }
      ]
    }
  },
  {
    id: "yo",
    jamo: "ㅛ",
    type: "vowel",
    nameKo: "요",
    nameZh: "元音 ㅛ (yo)",
    nameEn: "Vowel ㅛ (yo)",
    ttsLetter: "요",
    pinyin: "yo (“哟”，圆唇)",
    englishAnchor: "'yo' in 'yoga' (keep lips rounded)",
    roman: "yo",
    noteZh: "ㅗ 上面多一竖变成带 y- 的圆唇音“哟”。韩语敬语词尾 -요 (-yo) 天天用到，嘴唇记得保持圆润！",
    noteEn: "ㅗ with an extra tick = 'y-' + pure rounded 'o' (as in 'yoga'). You'll hear this constantly at the end of polite sentences (-요).",
    word: {
      ko: "요리",
      pinyin: "yo-li",
      roman: "yo-ri",
      meaningZh: "料理 / 做饭",
      meaningEn: "cooking / dish"
    },
    starterSentence: {
      ko: "한국 요리 배우고 있어요.",
      pinyin: "han-guk yo-li bae-u-go i-sseo-yo",
      roman: "hanguk yori baeugo isseoyo",
      meaningZh: "我正在学做韩国料理。",
      meaningEn: "I'm learning Korean cooking.",
      gloss: [
        { w: "한국", zh: "韩国" },
        { w: "요리", zh: "料理/做菜", target: true },
        { w: "배우고", zh: "正在学" },
        { w: "있어요.", zh: "着呢" }
      ]
    },
    dailySentence: {
      ko: "주말마다 유튜브 레시피 보면서 집에서 직접 요리해 먹어요.",
      pinyin: "ju-mal-ma-da yu-tyu-beu le-si-pi bo-myeon-seo jib-e-seo jik-jeop yo-li-hae meok-eo-yo",
      roman: "jumalmada yutyubeu resipi bomyeonseo jibeseo jikjeop yorihae meogeoyo",
      meaningZh: "每个周末我都会看着 YouTube 食谱自己在家做饭吃。",
      meaningEn: "Every weekend I watch YouTube recipes and cook my own meals at home.",
      gloss: [
        { w: "주말마다", zh: "每到周末" },
        { w: "유튜브", zh: "YouTube" },
        { w: "레시피", zh: "食谱" },
        { w: "보면서", zh: "一边看" },
        { w: "집에서", zh: "在家里" },
        { w: "직접", zh: "亲自" },
        { w: "요리해", zh: "做饭", target: true },
        { w: "먹어요.", zh: "吃" }
      ]
    }
  },
  {
    id: "u",
    jamo: "ㅜ",
    type: "vowel",
    nameKo: "우",
    nameZh: "元音 ㅜ (u)",
    nameEn: "Vowel ㅜ (u)",
    ttsLetter: "우",
    pinyin: "u (“乌”，双唇前突)",
    englishAnchor: "'oo' in 'moon' (tightly rounded)",
    roman: "u",
    noteZh: "和汉语拼音 u（“乌”）基本一样，双唇向前突出成小圆孔。朝下的短竖线帮助你记住“嘴唇向下向内聚拢的 u”。",
    noteEn: "Like 'oo' in 'moon' or Mandarin 'u'. Push your rounded lips slightly forward.",
    word: {
      ko: "우유",
      pinyin: "u-yu",
      roman: "u-yu",
      meaningZh: "牛奶",
      meaningEn: "milk"
    },
    starterSentence: {
      ko: "차가운 우유 주세요.",
      pinyin: "cha-ga-un u-yu ju-se-yo",
      roman: "chagaun uyu juseyo",
      meaningZh: "请给我冰牛奶。",
      meaningEn: "Cold milk, please.",
      gloss: [
        { w: "차가운", zh: "冰凉的" },
        { w: "우유", zh: "牛奶", target: true },
        { w: "주세요.", zh: "请给我" }
      ]
    },
    dailySentence: {
      ko: "자기 전에 따뜻한 우유 한 잔 마시면 잠이 잘 와요.",
      pinyin: "ja-gi jeon-e tta-tteut-han u-yu han jan ma-si-myeon jam-i jal wa-yo",
      roman: "jagi jeone ttatteuthan uyu han jan masimyeon jami jal wayo",
      meaningZh: "睡前喝一杯热牛奶会睡得很香。",
      meaningEn: "Drinking a warm glass of milk before bed helps me fall asleep easily.",
      gloss: [
        { w: "자기", zh: "睡觉" },
        { w: "전에", zh: "之前" },
        { w: "따뜻한", zh: "温暖的" },
        { w: "우유", zh: "牛奶", target: true },
        { w: "한", zh: "一" },
        { w: "잔", zh: "杯" },
        { w: "마시면", zh: "如果喝" },
        { w: "잠이", zh: "睡意" },
        { w: "잘", zh: "很好地" },
        { w: "와요.", zh: "来(易入睡)" }
      ]
    }
  },
  {
    id: "yu",
    jamo: "ㅠ",
    type: "vowel",
    nameKo: "유",
    nameZh: "元音 ㅠ (yu)",
    nameEn: "Vowel ㅠ (yu)",
    ttsLetter: "유",
    pinyin: "you / yu (英语 'you')",
    englishAnchor: "'you' (exact match for English 'you')",
    roman: "yu",
    noteZh: "注意！它【不是】汉语拼音的“鱼(ü)”，而是英语单词“you”的读音（y + u，接近拼音 you 但收尾更圆）。",
    noteEn: "Pronounced exactly like English 'you' (y + oo). Do not confuse with Mandarin 'ü'!",
    word: {
      ko: "유명",
      pinyin: "yu-myeong",
      roman: "yu-myeong",
      meaningZh: "有名 / 热门",
      meaningEn: "famous / popular"
    },
    starterSentence: {
      ko: "이 식당 진짜 유명해요.",
      pinyin: "i sik-dang jin-jja yu-myeong-hae-yo",
      roman: "i sikdang jinjja yumyeonghaeyo",
      meaningZh: "这家餐厅真的很有名。",
      meaningEn: "This restaurant is really famous.",
      gloss: [
        { w: "이", zh: "这家" },
        { w: "식당", zh: "餐厅" },
        { w: "진짜", zh: "真的" },
        { w: "유명해요.", zh: "很有名", target: true }
      ]
    },
    dailySentence: {
      ko: "여기가 요즘 인스타에서 제일 유명한 베이커리 카페래요.",
      pinyin: "yeo-gi-ga yo-jeum in-seu-ta-e-seo je-il yu-myeong-han be-i-keo-li ka-pe-lae-yo",
      roman: "yeogiga yojeum inseutaeseo jeil yumyeonghan beikeori kaperaeyo",
      meaningZh: "听说这里就是最近在 Ins 上最火的面包咖啡店。",
      meaningEn: "They say this is the most viral bakery café on Instagram right now.",
      gloss: [
        { w: "여기가", zh: "这里" },
        { w: "요즘", zh: "最近" },
        { w: "인스타에서", zh: "在Ins上" },
        { w: "제일", zh: "最" },
        { w: "유명한", zh: "有名的", target: true },
        { w: "베이커리", zh: "烘焙" },
        { w: "카페래요.", zh: "说是咖啡馆" }
      ]
    }
  }
];

// Syllable Lab composition tables (standard Unicode Hangul Hangul Syllables block: 0xAC00 + (L * 21 + V) * 28)
// Indices in Unicode Hangul Jamo Lead (Choseong) & Vowel (Jungseong)
window.SYLLABLE_CONSONANTS = [
  { jamo: "ㄱ", lIdx: 0, pinyin: "g", roman: "g" },
  { jamo: "ㄴ", lIdx: 2, pinyin: "n", roman: "n" },
  { jamo: "ㄷ", lIdx: 3, pinyin: "d", roman: "d" },
  { jamo: "ㄹ", lIdx: 5, pinyin: "l/r", roman: "r" },
  { jamo: "ㅁ", lIdx: 6, pinyin: "m", roman: "m" },
  { jamo: "ㅂ", lIdx: 7, pinyin: "b", roman: "b" },
  { jamo: "ㅅ", lIdx: 9, pinyin: "s", roman: "s" },
  { jamo: "ㅇ", lIdx: 11, pinyin: "", roman: "" },
  { jamo: "ㅈ", lIdx: 12, pinyin: "j", roman: "j" },
  { jamo: "ㅊ", lIdx: 14, pinyin: "ch", roman: "ch" },
  { jamo: "ㅋ", lIdx: 15, pinyin: "k", roman: "k" },
  { jamo: "ㅌ", lIdx: 16, pinyin: "t", roman: "t" },
  { jamo: "ㅍ", lIdx: 17, pinyin: "p", roman: "p" },
  { jamo: "ㅎ", lIdx: 18, pinyin: "h", roman: "h" }
];

window.SYLLABLE_VOWELS = [
  { jamo: "ㅣ", vIdx: 20, pinyin: "i", roman: "i" },
  { jamo: "ㅡ", vIdx: 18, pinyin: "eu (扁平)", roman: "eu" },
  { jamo: "ㅏ", vIdx: 0, pinyin: "a", roman: "a" },
  { jamo: "ㅑ", vIdx: 2, pinyin: "ya", roman: "ya" },
  { jamo: "ㅓ", vIdx: 4, pinyin: "eo (不圆唇o)", roman: "eo" },
  { jamo: "ㅕ", vIdx: 6, pinyin: "yeo", roman: "yeo" },
  { jamo: "ㅗ", vIdx: 8, pinyin: "o (圆唇)", roman: "o" },
  { jamo: "ㅛ", vIdx: 12, pinyin: "yo", roman: "yo" },
  { jamo: "ㅜ", vIdx: 13, pinyin: "u", roman: "u" },
  { jamo: "ㅠ", vIdx: 17, pinyin: "yu", roman: "yu" }
];
