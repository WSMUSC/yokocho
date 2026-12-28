// Inline furigana format: 漢字[かんじ]
// Stops 1-3: JLPT N5 | Stops 4-6: JLPT N4

export const STOPS = [
  {
    id: "konbini",
    order: 1,
    level: "N5",
    jpName: "コンビニ",
    kanjiMark: "便",
    color: "#38B6A8",
    accent: "#5CE1D3",
    icon: "🏪",
    npc: {
      emoji: "🧑‍🍳",
      jp: "店員",
      en: "Konbini Clerk",
      th: "พนักงานร้านสะดวกซื้อ"
    },
    name: { en: "Konbini Counter", th: "ร้านสะดวกซื้อ (คอนบินิ)" },
    tagline: {
      en: "Polite requests, prices & basic particles (は・を・の)",
      th: "การขอร้องอย่างสุภาพ ราคา และคำช่วยพื้นฐาน (は・を・の)"
    },
    stampText: "コンビニ"
  },
  {
    id: "station",
    order: 2,
    level: "N5",
    jpName: "えき",
    kanjiMark: "駅",
    color: "#4F8EF7",
    accent: "#8AB6FF",
    icon: "🚃",
    npc: {
      emoji: "👮‍♂️",
      jp: "駅員",
      en: "Station Staff",
      th: "เจ้าหน้าที่สถานีรถไฟ"
    },
    name: { en: "Shinjuku Station", th: "สถานีรถไฟชินจูกุ" },
    tagline: {
      en: "Directions, time & transport (に・で・から〜まで)",
      th: "ทิศทาง เวลา และการเดินทาง (に・で・から〜まで)"
    },
    stampText: "新宿駅"
  },
  {
    id: "cafe",
    order: 3,
    level: "N5",
    jpName: "カフェ",
    kanjiMark: "茶",
    color: "#D48A5C",
    accent: "#F2B68A",
    icon: "☕",
    npc: {
      emoji: "🧑‍🎨",
      jp: "バリスタ",
      en: "Café Barista",
      th: "บาริสต้าคาเฟ่"
    },
    name: { en: "Harajuku Café", th: "คาเฟ่ฮาราจูกุ" },
    tagline: {
      en: "Past tense, existence & frequency (ました・あります・います)",
      th: "อดีตกาล การมีอยู่ และความถี่ (ました・あります・います)"
    },
    stampText: "原宿茶"
  },
  {
    id: "izakaya",
    order: 4,
    level: "N5",
    jpName: "いざかや",
    kanjiMark: "酒",
    color: "#E85D4A",
    accent: "#FF927F",
    icon: "🏮",
    npc: {
      emoji: "👨‍🍳",
      jp: "大将",
      en: "Izakaya Master",
      th: "เจ้าของร้านอิซากายะ"
    },
    name: { en: "Lantern Izakaya", th: "ร้านอิซากายะโคมแดง" },
    tagline: {
      en: "Ordering food, adjectives & desires (〜たい・〜ましょう・が)",
      th: "การสั่งอาหาร คำคุณศัพท์ และความอยาก (〜たい・〜ましょう・が)"
    },
    stampText: "居酒屋"
  },
  {
    id: "asakusa",
    order: 5,
    level: "N5",
    jpName: "あさくさ",
    kanjiMark: "雷",
    color: "#E0533C",
    accent: "#FF8773",
    icon: "🏯",
    npc: {
      emoji: "🧓",
      jp: "お店の人",
      en: "Asakusa Shopkeeper",
      th: "เจ้าของร้านของฝากอาซากุสะ"
    },
    name: { en: "Asakusa Gate", th: "วัดอาซากุสะ (คามินาริมง)" },
    tagline: {
      en: "Demonstratives, offers & gifts (この・その・ましょうか・あげる)",
      th: "คำชี้เฉพาะ การเสนอตัวช่วย และการให้ของฝาก (この・ましょうか・あげる)"
    },
    stampText: "浅草寺"
  },
  {
    id: "shrine",
    order: 6,
    level: "N4",
    jpName: "じんじゃ",
    kanjiMark: "社",
    color: "#D94E5A",
    accent: "#FF8590",
    icon: "⛩️",
    npc: {
      emoji: "👘",
      jp: "巫女",
      en: "Shrine Guide",
      th: "ผู้ดูแลศาลเจ้า"
    },
    name: { en: "Meiji Shrine", th: "ศาลเจ้าเมจิ" },
    tagline: {
      en: "Te-form requests, permission & rules (〜てください・てもいい)",
      th: "รูป て การขอร้อง การขออนุญาต และข้อห้าม (〜てください・てもいい)"
    },
    stampText: "明治社"
  },
  {
    id: "akihabara",
    order: 7,
    level: "N4",
    jpName: "あきはばら",
    kanjiMark: "電",
    color: "#38A3E8",
    accent: "#7CCBFF",
    icon: "🎮",
    npc: {
      emoji: "🧑‍💻",
      jp: "店員",
      en: "Akiba Tech Clerk",
      th: "พนักงานร้านไอทีอากิฮาบาระ"
    },
    name: { en: "Akihabara Arcade", th: "ย่านอากิฮาบาระ" },
    tagline: {
      en: "Obligation, ease & excess (なければなりません・やすい・すぎる)",
      th: "ความจำเป็น ความง่าย/ยาก และความเกินพอดี (なければなりません・やすい・すぎる)"
    },
    stampText: "秋葉原"
  },
  {
    id: "shibuya",
    order: 8,
    level: "N4",
    jpName: "しぶや",
    kanjiMark: "街",
    color: "#9B6BFF",
    accent: "#C5A8FF",
    icon: "🌆",
    npc: {
      emoji: "🧑‍🎤",
      jp: "友達",
      en: "Tokyo Friend",
      th: "เพื่อนชาวโตเกียว"
    },
    name: { en: "Shibuya Crossing", th: "ห้าแยกชิบูย่า" },
    tagline: {
      en: "Reasons, comparisons, plans & ability (〜ので・より・つもり)",
      th: "เหตุผล การเปรียบเทียบ แผนการ และความสามารถ (〜ので・より・つもり)"
    },
    stampText: "渋谷街"
  },
  {
    id: "tower",
    order: 9,
    level: "N4",
    jpName: "タワー",
    kanjiMark: "塔",
    color: "#FF6B4A",
    accent: "#FFA18A",
    icon: "🗼",
    npc: {
      emoji: "📸",
      jp: "ガイド",
      en: "Tower Guide",
      th: "ไกด์โตเกียวทาวเวอร์"
    },
    name: { en: "Tokyo Tower", th: "โตเกียวทาวเวอร์" },
    tagline: {
      en: "Opinions, quotes & appearances (〜と思う・と言う・のに・そう)",
      th: "ความคิดเห็น คำพูดอ้างอิง และลักษณะที่ดูเหมือน (〜と思う・のに・そう)"
    },
    stampText: "東京塔"
  },
  {
    id: "onsen",
    order: 10,
    level: "N4",
    jpName: "おんせん",
    kanjiMark: "湯",
    color: "#E5A13E",
    accent: "#FFD07B",
    icon: "♨️",
    npc: {
      emoji: "👵",
      jp: "女将",
      en: "Ryokan Host",
      th: "คุณป้าเจ้าของเรียวกัง"
    },
    name: { en: "Evening Onsen", th: "ออนเซ็นยามค่ำ" },
    tagline: {
      en: "Experience, advice & possibilities (〜たことがある・ほうがいい)",
      th: "ประสบการณ์ คำแนะนำ และการคาดเดา (〜たことがある・ほうがいい)"
    },
    stampText: "温泉湯"
  }
];

export const ITEMS = [
  // ==========================================
  // STOP 1: KONBINI (N5)
  // ==========================================
  {
    id: "k1",
    stopId: "konbini",
    level: "N5",
    type: "vocab",
    scene: {
      en: "The clerk smiles as you walk up to the register.",
      th: "พนักงานยิ้มต้อนรับเมื่อคุณเดินมาที่เคาน์เตอร์คิดเงิน"
    },
    jp: "いらっしゃいませ",
    romaji: "irasshaimase",
    meaning: { en: "Welcome (to a shop/restaurant)", th: "ยินดีต้อนรับ (คำทักทายลูกค้าในร้าน)" },
    options: {
      en: [
        "Welcome (to a shop/restaurant)",
        "Thank you for the meal",
        "Excuse me, where is it?",
        "Please wait a moment"
      ],
      th: [
        "ยินดีต้อนรับ (คำทักทายลูกค้าในร้าน)",
        "ขอบคุณสำหรับอาหาร",
        "ขอโทษครับ อยู่ที่ไหนครับ",
        "กรุณารอสักครู่"
      ]
    },
    note: {
      en: "Shop staff always greet customers with いらっしゃいませ. You don't need to reply—just a small nod is natural!",
      th: "พนักงานร้านในญี่ปุ่นจะพูด いらっしゃいませ เสมอเมื่อลูกค้าเข้าร้าน เราไม่ต้องตอบกลับ แค่พยักหน้าเบา ๆ ก็เป็นธรรมชาติแล้ว"
    }
  },
  {
    id: "k2",
    stopId: "konbini",
    level: "N5",
    type: "grammar",
    scene: {
      en: "You want to buy a bottle of green tea.",
      th: "คุณต้องการซื้อชาเขียวหนึ่งขวด"
    },
    sentenceBefore: "おちゃ",
    sentenceAfter: "ください。",
    answer: "を",
    choices: ["を", "は", "に", "で"],
    fullJp: "おちゃをください。",
    romaji: "ocha o kudasai.",
    meaning: { en: "Green tea, please.", th: "ขอชาเขียวหน่อยครับ/ค่ะ" },
    note: {
      en: "を (o) marks the direct object of an action. Noun + をください means 'Please give me [noun]'.",
      th: "คำช่วย を (โอะ) ใช้ชี้กรรมตรงของประโยค โครงสร้าง คำนาม + をください แปลว่า 'ขอ...หน่อยครับ/ค่ะ'"
    }
  },
  {
    id: "k3",
    stopId: "konbini",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You pick up an onigiri without a price tag.",
      th: "คุณหยิบข้าวปั้นโอนิกิริที่ไม่มีป้ายราคาขึ้นมาถาม"
    },
    jp: "これはいくらですか。",
    romaji: "kore wa ikura desu ka.",
    meaning: { en: "How much is this?", th: "อันนี้ราคาเท่าไหร่ครับ/ค่ะ?" },
    options: {
      en: [
        "How much is this?",
        "What time is it now?",
        "Where is this from?",
        "Is this spicy?"
      ],
      th: [
        "อันนี้ราคาเท่าไหร่ครับ/ค่ะ?",
        "ตอนนี้กี่โมงแล้วครับ/ค่ะ?",
        "อันนี้มาจากที่ไหนครับ/ค่ะ?",
        "อันนี้เผ็ดไหมครับ/ค่ะ?"
      ]
    },
    note: {
      en: "これ (this, near speaker) + は (topic) + いくら (how much) + ですか (question).",
      th: "これ (อันนี้) + は (ชี้หัวเรื่อง) + いくら (ราคาเท่าไหร่) + ですか (ประโยคคำถามสุภาพ)"
    }
  },
  {
    id: "k4",
    stopId: "konbini",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Pointing to a bento box next to the clerk.",
      th: "คุณชี้ไปที่ข้าวกล่องที่อยู่ใกล้พนักงานและถามว่าเป็นเบนโตะญี่ปุ่นใช่ไหม"
    },
    sentenceBefore: "それは日本[にほん]",
    sentenceAfter: "おべんとうですか。",
    answer: "の",
    choices: ["の", "を", "へ", "と"],
    fullJp: "それは日本[にほん]のおべんとうですか。",
    romaji: "sore wa Nihon no obentou desu ka.",
    meaning: { en: "Is that a Japanese bento box?", th: "อันนั้นเป็นข้าวกล่องญี่ปุ่นใช่ไหมครับ/ค่ะ?" },
    note: {
      en: "の connects two nouns (Noun A の Noun B), showing possession, origin, or category—like 'of' in English.",
      th: "คำช่วย の ใช้เชื่อมคำนามสองตัว (คำนาม A の คำนาม B) แสดงความเป็นเจ้าของหรือประเภท เช่น 'ข้าวกล่องของญี่ปุ่น'"
    }
  },
  {
    id: "k5",
    stopId: "konbini",
    level: "N5",
    type: "vocab",
    scene: {
      en: "The clerk asks if you need a plastic bag.",
      th: "พนักงานถามว่าคุณต้องการถุงพลาสติกไหม"
    },
    jp: "ふくろはいりますか。",
    romaji: "fukuro wa irimasu ka.",
    meaning: { en: "Do you need a bag?", th: "รับถุงไหมครับ/คะ?" },
    options: {
      en: [
        "Do you need a bag?",
        "Would you like it heated?",
        "Do you have a point card?",
        "Would you like chopsticks?"
      ],
      th: [
        "รับถุงไหมครับ/คะ?",
        "อุ่นร้อนไหมครับ/คะ?",
        "มีบัตรสะสมแต้มไหมครับ/คะ?",
        "รับตะเกียบไหมครับ/คะ?"
      ]
    },
    note: {
      en: "ふくろ (bag) + いる (to need, polite: いります). Reply だいじょうぶです (I'm fine) if you don't need one!",
      th: "ふくろ (ถุง) + いります (ต้องการ/จำเป็น) ถ้าไม่รับถุงสามารถตอบสุภาพได้ว่า だいじょうぶです (ไม่เป็นไรครับ/ค่ะ)"
    }
  },
  {
    id: "k6",
    stopId: "konbini",
    level: "N5",
    type: "builder",
    scene: {
      en: "Ask politely for two coffees at the counter.",
      th: "สั่งกาแฟสองแก้วอย่างสุภาพที่เคาน์เตอร์"
    },
    meaning: { en: "Excuse me, two coffees please.", th: "ขอโทษครับ/ค่ะ ขอกาแฟสองแก้วหน่อยครับ/ค่ะ" },
    tiles: ["すみません、", "コーヒーを", "ふたつ", "ください。"],
    distractors: ["います。"],
    fullJp: "すみません、コーヒーをふたつください。",
    romaji: "sumimasen, koohii o futatsu kudasai.",
    note: {
      en: "Japanese native counters (ひとつ, ふたつ, みっつ...) work for almost any small item! Place the number right before ください.",
      th: "ตัวนับแบบญี่ปุ่นแท้ (ひとつ 1, ふたつ 2, みっつ 3...) ใช้สั่งของทั่วไปได้เกือบทุกอย่าง โดยวางจำนวนไว้หน้า ください"
    }
  },
  {
    id: "k7",
    stopId: "konbini",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Confirming what this snack is.",
      th: "ถามให้แน่ใจว่าขนมชิ้นนี้คือขนมปังใช่ไหม"
    },
    sentenceBefore: "これ",
    sentenceAfter: "パンですか。",
    answer: "は",
    choices: ["は", "を", "に", "で"],
    fullJp: "これはパンですか。",
    romaji: "kore wa pan desu ka.",
    meaning: { en: "Is this bread?", th: "อันนี้คือขนมปังใช่ไหมครับ/ค่ะ?" },
    note: {
      en: "は (pronounced 'wa' as a particle) marks the topic of the sentence: 'As for this, is it bread?'",
      th: "คำช่วย は (ออกเสียงว่า วะ) ใช้ชี้หัวเรื่องของประโยค โครงสร้าง A は B ですか แปลว่า 'A คือ B ใช่ไหม'"
    }
  },
  {
    id: "k8",
    stopId: "konbini",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You hand over a 1,000-yen bill and get coins back.",
      th: "คุณจ่ายธนบัตร 1,000 เยนแล้วพนักงานทอนเงินให้"
    },
    jp: "おつり",
    romaji: "otsuri",
    meaning: { en: "Change (money back)", th: "เงินทอน" },
    options: {
      en: ["Change (money back)", "Receipt", "Discount", "Cash register"],
      th: ["เงินทอน", "ใบเสร็จ", "ส่วนลด", "เครื่องคิดเงิน"]
    },
    note: {
      en: "おつり is change, and レシート (reshiito) is receipt. The polite prefix お often softens everyday nouns.",
      th: "おつり แปลว่าเงินทอน ส่วนใบเสร็จคือ レシート คำว่า お ด้านหน้าช่วยทำให้คำนามดูสุภาพขึ้น"
    }
  },

  // ==========================================
  // STOP 2: SHINJUKU STATION (N5)
  // ==========================================
  {
    id: "s1",
    stopId: "station",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Tell the staff how you came to the station.",
      th: "บอกเจ้าหน้าที่ว่าคุณมาที่สถานีด้วยรถไฟ"
    },
    sentenceBefore: "電車[でんしゃ]",
    sentenceAfter: "駅[えき]へ来[き]ました。",
    answer: "で",
    choices: ["で", "を", "は", "の"],
    fullJp: "電車[でんしゃ]で駅[えき]へ来[き]ました。",
    romaji: "densha de eki e kimashita.",
    meaning: { en: "I came to the station by train.", th: "ฉันมาที่สถานีโดยรถไฟ" },
    note: {
      en: "で marks the means or method of transport (by train, by bus, by taxi). Exception: on foot is あるいて (no で).",
      th: "คำช่วย で ใช้บอกยานพาหนะหรือวิธีการเดินทาง เช่น 電車で (โดยรถไฟ) ยกเว้นการเดินเท้าจะใช้ あるいて โดยไม่ต้องมี で"
    }
  },
  {
    id: "s2",
    stopId: "station",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You're looking for the ticket gate.",
      th: "คุณกำลังมองหาทางออกของสถานี"
    },
    jp: "出口[でぐち]はどこですか。",
    romaji: "deguchi wa doko desu ka.",
    meaning: { en: "Where is the exit?", th: "ทางออกอยู่ที่ไหนครับ/ค่ะ?" },
    options: {
      en: [
        "Where is the exit?",
        "Where is the entrance?",
        "When is the last train?",
        "Which platform is it?"
      ],
      th: [
        "ทางออกอยู่ที่ไหนครับ/ค่ะ?",
        "ทางเข้าอยู่ที่ไหนครับ/ค่ะ?",
        "รถไฟขบวนสุดท้ายกี่โมงครับ/ค่ะ?",
        "ชานชาลาไหนครับ/ค่ะ?"
      ]
    },
    note: {
      en: "出口 (でぐち) = exit (出 go out + 口 mouth/opening). 入口 (いりぐち) = entrance!",
      th: "出口 (เดะงุจิ) = ทางออก (出 ออก + 口 ปากทาง) ส่วน 入口 (อิริงุจิ) = ทางเข้า"
    }
  },
  {
    id: "s3",
    stopId: "station",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Say what time the train departs.",
      th: "บอกเวลาที่รถไฟจะออกเดินทาง"
    },
    sentenceBefore: "電車[でんしゃ]は七時[しちじ]",
    sentenceAfter: "出[で]ます。",
    answer: "に",
    choices: ["に", "で", "を", "と"],
    fullJp: "電車[でんしゃ]は七時[しちじ]に出[で]ます。",
    romaji: "densha wa shichiji ni demasu.",
    meaning: { en: "The train leaves at 7 o'clock.", th: "รถไฟออกตอน 7 โมง" },
    note: {
      en: "Use に after specific clock times, days of the week, or dates (七時に = at 7:00). Don't use に with 今日 (today) or 毎日 (every day).",
      th: "ใช้คำช่วย に หลังเวลาที่ระบุชัดเจน เช่น 七時に (ตอน 7 โมง) แต่ไม่ใช้ に กับคำอย่าง 今日 (วันนี้) หรือ 毎日 (ทุกวัน)"
    }
  },
  {
    id: "s4",
    stopId: "station",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You need to buy a paper train ticket.",
      th: "คุณต้องการซื้อตั๋วรถไฟที่ตู้ขายตั๋ว"
    },
    jp: "切符[きっぷ]",
    romaji: "kippu",
    meaning: { en: "Ticket", th: "ตั๋ว (รถไฟ/เข้าชม)" },
    options: {
      en: ["Ticket", "Map", "Subway", "Transfer"],
      th: ["ตั๋ว (รถไฟ/เข้าชม)", "แผนที่", "รถไฟใต้ดิน", "การเปลี่ยนขบวน"]
    },
    note: {
      en: "切符 (きっぷ) is a ticket. Notice the small っ creates a brief pause before 'pu'!",
      th: "切符 (คิปปุ) แปลว่าตั๋ว ตัว っ เล็กทำให้เสียงพยัญชนะถัดไปซ้อนและหยุดจังหวะสั้น ๆ"
    }
  },
  {
    id: "s5",
    stopId: "station",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Ask how long it takes from Shinjuku to Shibuya.",
      th: "ถามว่าจากชินจูกุไปถึงชิบูย่าใช้เวลากี่นาที"
    },
    sentenceBefore: "新宿[しんじゅく]から渋谷[しぶや]",
    sentenceAfter: "何分[なんぷん]ですか。",
    answer: "まで",
    choices: ["まで", "から", "より", "ほど"],
    fullJp: "新宿[しんじゅく]から渋谷[しぶや]まで何分[なんぷん]ですか。",
    romaji: "Shinjuku kara Shibuya made nanpun desu ka.",
    meaning: { en: "How many minutes from Shinjuku to Shibuya?", th: "จากชินจูกุถึงชิบูย่าใช้เวลากี่นาทีครับ/ค่ะ?" },
    note: {
      en: "A から B まで means 'from A to/until B' — works for both places and times!",
      th: "A から B まで แปลว่า 'จาก A ถึง B' ใช้ได้ทั้งกับสถานที่และช่วงเวลาเลย"
    }
  },
  {
    id: "s6",
    stopId: "station",
    level: "N5",
    type: "builder",
    scene: {
      en: "Tell the staff you're going to Tokyo Station.",
      th: "บอกเจ้าหน้าที่ว่าคุณจะไปสถานีโตเกียว"
    },
    meaning: { en: "I am going to Tokyo Station.", th: "ฉันจะไปที่สถานีโตเกียว" },
    tiles: ["わたしは", "東京駅[とうきょうえき]へ", "行[い]きます。"],
    distractors: ["を", "食[た]べます。"],
    fullJp: "わたしは東京駅[とうきょうえき]へ行[い]きます。",
    romaji: "watashi wa Toukyou-eki e ikimasu.",
    note: {
      en: "Both へ (pronounced 'e') and に mark destination with verbs of motion like 行きます (go), 来ます (come), and 帰ります (return).",
      th: "ทั้ง へ (ออกเสียง เอะ) และ に ใช้ชี้จุดหมายปลายทางคู่กับกริยาเคลื่อนที่อย่าง 行きます (ไป), 来ます (มา), 帰ります (กลับ)"
    }
  },
  {
    id: "s7",
    stopId: "station",
    level: "N5",
    type: "vocab",
    scene: {
      en: "The staff points you in the right direction.",
      th: "เจ้าหน้าที่บอกทางให้คุณเดินตรงไปแล้วเลี้ยวขวา"
    },
    jp: "まっすぐ行[い]って、右[みぎ]です。",
    romaji: "massugu itte, migi desu.",
    meaning: { en: "Go straight, and it's on the right.", th: "เดินตรงไปแล้วอยู่ทางขวาครับ" },
    options: {
      en: [
        "Go straight, and it's on the right.",
        "Turn left at the corner.",
        "Go back to the first floor.",
        "Wait next to the stairs."
      ],
      th: [
        "เดินตรงไปแล้วอยู่ทางขวาครับ",
        "เลี้ยวซ้ายที่หัวมุมครับ",
        "กลับไปที่ชั้นหนึ่งครับ",
        "รออยู่ข้างบันไดครับ"
      ]
    },
    note: {
      en: "まっすぐ = straight ahead, 右 (みぎ) = right, 左 (ひだり) = left.",
      th: "まっすぐ = ตรงไป, 右 (มิงิ) = ขวา, 左 (ฮิดาริ) = ซ้าย"
    }
  },
  {
    id: "s8",
    stopId: "station",
    level: "N5",
    type: "builder",
    scene: {
      en: "Ask what time the next train arrives.",
      th: "ถามว่ารถไฟขบวนถัดไปจะมากี่โมง"
    },
    meaning: { en: "What time does the next train come?", th: "รถไฟขบวนถัดไปจะมากี่โมงครับ/ค่ะ?" },
    tiles: ["次[つぎ]の", "電車[でんしゃ]は", "何時[なんじ]に", "来[き]ますか。"],
    distractors: ["で"],
    fullJp: "次[つぎ]の電車[でんしゃ]は何時[なんじ]に来[き]ますか。",
    romaji: "tsugi no densha wa nanji ni kimasu ka.",
    note: {
      en: "次の (tsugi no) = next. Notice how 何時に (at what time) goes right before the verb 来ますか (comes?).",
      th: "次の (ซึงิโนะ) แปลว่า ถัดไป โดยวางคำถามเวลา 何時に (ตอนกี่โมง) ไว้หน้ากริยา 来ますか"
    }
  },

  // ==========================================
  // STOP 3: LANTERN IZAKAYA (N5)
  // ==========================================
  {
    id: "i1",
    stopId: "izakaya",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Tell the master you want to eat ramen.",
      th: "บอกเจ้าของร้านว่าคุณอยากกินราเม็ง"
    },
    sentenceBefore: "ラーメンを食[た]べ",
    sentenceAfter: "です。",
    answer: "たい",
    choices: ["たい", "ます", "て", "ない"],
    fullJp: "ラーメンを食[た]べたいです。",
    romaji: "raamen o tabetai desu.",
    meaning: { en: "I want to eat ramen.", th: "ฉันอยากกินราเม็ง" },
    note: {
      en: "Take the ます-stem of a verb (食べます → 食べ) and add たいです to express 'I want to [verb]'.",
      th: "ตัด ます ออกจากกริยา (食べます → 食べ) แล้วเติม たいです เพื่อบอกว่า 'อยากทำ...'"
    }
  },
  {
    id: "i2",
    stopId: "izakaya",
    level: "N5",
    type: "grammar",
    scene: {
      en: "The master asks if you like sushi.",
      th: "เจ้าของร้านถามว่าคุณชอบซูชิไหม"
    },
    sentenceBefore: "おすし",
    sentenceAfter: "好[す]きですか。",
    answer: "が",
    choices: ["が", "を", "で", "へ"],
    fullJp: "おすしが好[す]きですか。",
    romaji: "osushi ga suki desu ka.",
    meaning: { en: "Do you like sushi?", th: "คุณชอบซูชิไหมครับ?" },
    note: {
      en: "好き (すき, like) and 嫌い (きらい, dislike) are na-adjectives in Japanese, so they pair with が (not を)!",
      th: "好き (ชอบ) และ 嫌い (ไม่ชอบ) เป็นคำคุณศัพท์กลุ่ม な ในภาษาญี่ปุ่น จึงต้องใช้คู่กับคำช่วย が (ไม่ใช่ を)"
    }
  },
  {
    id: "i3",
    stopId: "izakaya",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You take the first bite of sizzling yakitori.",
      th: "คุณกัดยากิโทริย่างร้อน ๆ คำแรกแล้วอร่อยมาก"
    },
    jp: "とてもおいしいです！",
    romaji: "totemo oishii desu!",
    meaning: { en: "It's very delicious!", th: "อร่อยมากเลยครับ/ค่ะ!" },
    options: {
      en: [
        "It's very delicious!",
        "It's a little too hot!",
        "It's very expensive!",
        "I'm already full!"
      ],
      th: [
        "อร่อยมากเลยครับ/ค่ะ!",
        "ร้อนไปนิดหน่อยครับ/ค่ะ!",
        "แพงมากเลยครับ/ค่ะ!",
        "อิ่มแล้วครับ/ค่ะ!"
      ]
    },
    note: {
      en: "とても (very) boosts adjectives like おいしい (delicious). Chefs love hearing おいしいです!",
      th: "とても แปลว่า 'มาก' ใช้วางหน้าคำคุณศัพท์อย่าง おいしい (อร่อย) เชฟญี่ปุ่นชอบได้ยินคำนี้มาก!"
    }
  },
  {
    id: "i4",
    stopId: "izakaya",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Your friend raises their glass and suggests drinking together.",
      th: "เพื่อนชูแก้วขึ้นแล้วชวนว่า 'มาดื่มด้วยกันเถอะ!'"
    },
    sentenceBefore: "いっしょに飲[の]",
    sentenceAfter: "！",
    answer: "みましょう",
    choices: ["みましょう", "みます", "みました", "みません"],
    fullJp: "いっしょに飲[の]みましょう！",
    romaji: "issho ni nomimashou!",
    meaning: { en: "Let's drink together!", th: "มาดื่มด้วยกันเถอะ!" },
    note: {
      en: "Change 〜ます to 〜ましょう to say 'Let's [verb]!' (飲みます → 飲みましょう).",
      th: "เปลี่ยนหางกริยา 〜ます เป็น 〜ましょう เพื่อชวนทำสิ่งต่าง ๆ แปลว่า '...กันเถอะ!'"
    }
  },
  {
    id: "i5",
    stopId: "izakaya",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You're ready to pay after a great meal.",
      th: "คุณทานเสร็จแล้วและต้องการเรียกเก็บเงิน"
    },
    jp: "お会計[かいけい]をお願[ねが]いします。",
    romaji: "okaikei o onegaishimasu.",
    meaning: { en: "Check / bill, please.", th: "เก็บเงินด้วยครับ/ค่ะ" },
    options: {
      en: [
        "Check / bill, please.",
        "Menu, please.",
        "Water, please.",
        "One more, please."
      ],
      th: [
        "เก็บเงินด้วยครับ/ค่ะ",
        "ขอเมนูหน่อยครับ/ค่ะ",
        "ขอน้ำเปล่าหน่อยครับ/ค่ะ",
        "ขออีกอันครับ/ค่ะ"
      ]
    },
    note: {
      en: "お会計 (おかいけい) = the bill/check. 〜をお願いします is the polite all-purpose way to request something.",
      th: "お会計 (โอะไคเค) แปลว่า การคิดเงิน/เช็กบิล ใช้คู่กับ 〜をお願いします เพื่อขออย่างสุภาพ"
    }
  },
  {
    id: "i6",
    stopId: "izakaya",
    level: "N5",
    type: "grammar",
    scene: {
      en: "You'd like both gyoza AND fried rice.",
      th: "คุณอยากสั่งทั้งเกี๊ยวซ่าและข้าวผัด"
    },
    sentenceBefore: "ぎょうざ",
    sentenceAfter: "チャーハンをください。",
    answer: "と",
    choices: ["と", "も", "が", "に"],
    fullJp: "ぎょうざとチャーハンをください。",
    romaji: "gyouza to chaahan o kudasai.",
    meaning: { en: "Gyoza and fried rice, please.", th: "ขอเกี๊ยวซ่ากับข้าวผัดครับ/ค่ะ" },
    note: {
      en: "Noun A と Noun B means 'A and B' (connecting a complete list of nouns).",
      th: "คำช่วย と เชื่อมคำนาม A と B แปลว่า 'A และ B' ใช้เมื่อระบุรายการครบทั้งหมด"
    }
  },
  {
    id: "i7",
    stopId: "izakaya",
    level: "N5",
    type: "builder",
    scene: {
      en: "Ask for a glass of cold water.",
      th: "ขอน้ำเย็นสักแก้วจากเจ้าของร้าน"
    },
    meaning: { en: "Cold water, please.", th: "ขอน้ำเย็นหน่อยครับ/ค่ะ" },
    tiles: ["つめたい", "お水[みず]を", "ください。"],
    distractors: ["あつい", "が"],
    fullJp: "つめたいお水[みず]をください。",
    romaji: "tsumetai omizu o kudasai.",
    note: {
      en: "i-adjectives like つめたい (cold to touch/drink) go directly before the noun they describe with no extra particle!",
      th: "คำคุณศัพท์กลุ่ม い เช่น つめたい (เย็น) วางหน้าคำนามที่ขยายได้เลยโดยไม่ต้องเติมคำช่วย"
    }
  },
  {
    id: "i8",
    stopId: "izakaya",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You finish your meal and thank the master warmly.",
      th: "ทานอิ่มแล้วกล่าวขอบคุณสำหรับมื้ออร่อยก่อนลุกจากโต๊ะ"
    },
    jp: "ごちそうさまでした。",
    romaji: "gochisousama deshita.",
    meaning: { en: "Thank you for the meal!", th: "ขอบคุณสำหรับอาหารครับ/ค่ะ!" },
    options: {
      en: [
        "Thank you for the meal!",
        "Let's eat! (before eating)",
        "Good evening!",
        "See you tomorrow!"
      ],
      th: [
        "ขอบคุณสำหรับอาหารครับ/ค่ะ!",
        "จะทานแล้วนะครับ/คะ (ก่อนทาน)",
        "สวัสดีตอนเย็นครับ/ค่ะ!",
        "แล้วเจอกันพรุ่งนี้!"
      ]
    },
    note: {
      en: "Say いただきます before eating, and ごちそうさまでした after finishing!",
      th: "ก่อนทานพูด いただきます และหลังทานเสร็จพูด ごちそうさまでした เป็นมารยาทที่น่ารักมากในญี่ปุ่น"
    }
  },

  // ==========================================
  // STOP 4: MEIJI SHRINE (N4)
  // ==========================================
  {
    id: "m1",
    stopId: "shrine",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Ask the shrine guide politely if you may take a photo here.",
      th: "ขออนุญาตผู้ดูแลศาลเจ้าว่าจะถ่ายรูปตรงนี้ได้ไหม"
    },
    sentenceBefore: "ここで写真[しゃしん]を撮[と]っ",
    sentenceAfter: "いいですか。",
    answer: "ても",
    choices: ["ても", "ては", "てから", "ながら"],
    fullJp: "ここで写真[しゃしん]を撮[と]ってもいいですか。",
    romaji: "koko de shashin o totte mo ii desu ka.",
    meaning: { en: "May I take a photo here?", th: "ถ่ายรูปตรงนี้ได้ไหมครับ/ค่ะ?" },
    note: {
      en: "Te-form + もいいですか asks permission ('May I...?'). 撮る → 撮って + もいいですか.",
      th: "กริยารูป て + もいいですか ใช้ขออนุญาต แปลว่า '...ได้ไหมครับ/ค่ะ' (撮る → 撮って)"
    }
  },
  {
    id: "m2",
    stopId: "shrine",
    level: "N4",
    type: "grammar",
    scene: {
      en: "A wooden sign warns visitors not to enter the inner hall.",
      th: "ป้ายไม้หน้าวิหารเตือนว่าห้ามเข้าไปข้างใน"
    },
    sentenceBefore: "ここに 入[はい]っ",
    sentenceAfter: "いけません。",
    answer: "ては",
    choices: ["ては", "ても", "て", "たり"],
    fullJp: "ここに入[はい]ってはいけません。",
    romaji: "koko ni haitte wa ikemasen.",
    meaning: { en: "You must not enter here.", th: "ห้ามเข้าไปตรงนี้" },
    note: {
      en: "Te-form + はいけません expresses prohibition ('must not / is not allowed'). Pair it with 〜てもいいです (allowed)!",
      th: "กริยารูป て + はいけません แปลว่า 'ห้ามทำ...' ใช้คู่ตรงข้ามกับ 〜てもいいです (ทำได้)"
    }
  },
  {
    id: "m3",
    stopId: "shrine",
    level: "N4",
    type: "vocab",
    scene: {
      en: "Soft rain begins to fall over the cedar trees.",
      th: "ฝนเริ่มตกลงมาเบา ๆ ท่ามกลางต้นไม้ในศาลเจ้า"
    },
    jp: "雨[あめ]が降[ふ]っています。",
    romaji: "ame ga futte imasu.",
    meaning: { en: "It is raining.", th: "ฝนกำลังตกอยู่" },
    options: {
      en: [
        "It is raining.",
        "The wind has stopped.",
        "It will snow tomorrow.",
        "The sky is very clear."
      ],
      th: [
        "ฝนกำลังตกอยู่",
        "ลมหยุดพัดแล้ว",
        "พรุ่งนี้หิมะจะตก",
        "ท้องฟ้าแจ่มใสมาก"
      ]
    },
    note: {
      en: "Te-form + います describes an ongoing action right now (降る → 降っています = is falling).",
      th: "กริยารูป て + います บอกเหตุการณ์ที่กำลังเกิดขึ้นอยู่ตอนนี้ (降る → 降っています = กำลังตก)"
    }
  },
  {
    id: "m4",
    stopId: "shrine",
    level: "N4",
    type: "builder",
    scene: {
      en: "Ask the guide to please speak a little more slowly.",
      th: "ขอให้ผู้ดูแลช่วยพูดช้า ๆ หน่อยอย่างสุภาพ"
    },
    meaning: { en: "Please speak slowly.", th: "กรุณาพูดช้า ๆ หน่อยครับ/ค่ะ" },
    tiles: ["ゆっくり", "話[はな]して", "ください。"],
    distractors: ["はやく", "話[はな]す"],
    fullJp: "ゆっくり話[はな]してください。",
    romaji: "yukkuri hanashite kudasai.",
    note: {
      en: "Te-form + ください makes a polite request ('Please do...'). 話す (speak) → 話して + ください.",
      th: "กริยารูป て + ください ใช้ขอร้องอย่างสุภาพ แปลว่า 'กรุณา...' (話す → 話して)"
    }
  },
  {
    id: "m5",
    stopId: "shrine",
    level: "N4",
    type: "vocab",
    scene: {
      en: "You step through the quiet forest path of the shrine.",
      th: "คุณเดินผ่านทางเดินป่าที่เงียบสงบของศาลเจ้า"
    },
    jp: "静[しず]かな場所[ばしょ]",
    romaji: "shizuka na basho",
    meaning: { en: "A quiet place", th: "สถานที่ที่เงียบสงบ" },
    options: {
      en: ["A quiet place", "A lively street", "A famous temple", "A narrow bridge"],
      th: ["สถานที่ที่เงียบสงบ", "ถนนที่คึกคัก", "วัดที่มีชื่อเสียง", "สะพานที่แคบ"]
    },
    note: {
      en: "静か (quiet) is a na-adjective, so it needs な before a noun: 静かな場所.",
      th: "静か (เงียบสงบ) เป็นคำคุณศัพท์กลุ่ม な จึงต้องเติม な ก่อนขยายคำนาม เป็น 静かな場所"
    }
  },
  {
    id: "m6",
    stopId: "shrine",
    level: "N4",
    type: "grammar",
    scene: {
      en: "First wash your hands at the water basin, then pray.",
      th: "ล้างมือก่อน แล้วค่อยเข้าไปไหว้ศาลเจ้า"
    },
    sentenceBefore: "手[て]を洗[あら]っ",
    sentenceAfter: "、お参[まい]りします。",
    answer: "てから",
    choices: ["てから", "ても", "ながら", "ので"],
    fullJp: "手[て]を洗[あら]ってから、お参[まい]りします。",
    romaji: "te o aratte kara, omairi shimasu.",
    meaning: { en: "After washing my hands, I pray.", th: "หลังจากล้างมือแล้ว ก็ไปไหว้ศาลเจ้า" },
    note: {
      en: "Te-form + から means 'after doing [A], do [B]' — emphasizing the exact sequence of actions.",
      th: "กริยารูป て + から แปลว่า 'หลังจากทำ A แล้วจึงทำ B' ใช้เน้นลำดับก่อนหลังของเหตุการณ์"
    }
  },
  {
    id: "m7",
    stopId: "shrine",
    level: "N4",
    type: "vocab",
    scene: {
      en: "You buy a small lucky charm at the shrine counter.",
      th: "คุณซื้อเครื่องรางนำโชคชิ้นเล็ก ๆ ที่ศาลเจ้า"
    },
    jp: "お守[まも]り",
    romaji: "omamori",
    meaning: { en: "Lucky charm / amulet", th: "เครื่องรางนำโชค" },
    options: {
      en: ["Lucky charm / amulet", "Paper fortune", "Shrine gate", "Festival"],
      th: ["เครื่องรางนำโชค", "เซียมซี", "เสาโทริอิ", "งานเทศกาล"]
    },
    note: {
      en: "お守り comes from 守る (まもる, to protect). Paper fortunes are called おみくじ (omikuji)!",
      th: "お守り มาจากกริยา 守る (ปกป้องคุ้มครอง) ส่วนใบเซียมซีเรียกว่า おみくじ"
    }
  },
  {
    id: "m8",
    stopId: "shrine",
    level: "N4",
    type: "builder",
    scene: {
      en: "Politely ask a visitor to take a photo for you.",
      th: "ขอร้องนักท่องเที่ยวแถวนั้นช่วยถ่ายรูปให้หน่อย"
    },
    meaning: { en: "Could you please take a photo?", th: "ช่วยถ่ายรูปให้หน่อยได้ไหมครับ/ค่ะ?" },
    tiles: ["写真[しゃしん]を", "撮[と]って", "もらえませんか。"],
    distractors: ["撮[と]る", "いけません。"],
    fullJp: "写真[しゃしん]を撮[と]ってもらえませんか。",
    romaji: "shashin o totte moraemasen ka.",
    meaningAlt: true,
    note: {
      en: "Te-form + もらえませんか is a very polite, natural N4 request ('Could I have you do... for me?').",
      th: "รูป て + もらえませんか เป็นการขอร้องที่สุภาพและเป็นธรรมชาติมากในระดับ N4 แปลว่า 'ช่วย...ให้หน่อยได้ไหมครับ/ค่ะ'"
    }
  },

  // ==========================================
  // STOP 5: SHIBUYA CROSSING (N4)
  // ==========================================
  {
    id: "b1",
    stopId: "shibuya",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Your friend explains why they took the train instead of walking.",
      th: "เพื่อนอธิบายเหตุผลว่าเพราะฝนตก เลยขึ้นรถไฟมา"
    },
    sentenceBefore: "雨[あめ]が降[ふ]っていた",
    sentenceAfter: "、電車[でんしゃ]で来[き]ました。",
    answer: "ので",
    choices: ["ので", "より", "のに", "しか"],
    fullJp: "雨[あめ]が降[ふ]っていたので、電車[でんしゃ]で来[き]ました。",
    romaji: "ame ga futte ita node, densha de kimashita.",
    meaning: { en: "Because it was raining, I came by train.", th: "เพราะว่าฝนตกอยู่ เลยมาด้วยรถไฟ" },
    note: {
      en: "〜ので means 'because / so' and sounds softer and more objective than 〜から. Plain form + ので.",
      th: "〜ので แปลว่า 'เพราะว่า/ดังนั้น' ให้ความรู้สึกสุภาพและนุ่มนวลกว่า 〜から วางหลังรูปธรรมดา (Plain form)"
    }
  },
  {
    id: "b2",
    stopId: "shibuya",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Comparing train speed vs bus speed in Tokyo.",
      th: "เปรียบเทียบว่ารถไฟเร็วกว่าบัส"
    },
    sentenceBefore: "バス",
    sentenceAfter: "電車[でんしゃ]のほうが速[はや]いです。",
    answer: "より",
    choices: ["より", "から", "まで", "ほど"],
    fullJp: "バスより電車[でんしゃ]のほうが速[はや]いです。",
    romaji: "basu yori densha no hou ga hayai desu.",
    meaning: { en: "Trains are faster than buses.", th: "รถไฟเร็วกว่าบัส" },
    note: {
      en: "A より B のほうが [adj] = 'B is more [adj] than A'. Think of より as 'compared to A'.",
      th: "โครงสร้าง A より B のほうが + คำคุณศัพท์ แปลว่า 'B ...กว่า A' (より วางหลังสิ่งที่ถูกนำมาเปรียบเทียบ)"
    }
  },
  {
    id: "b3",
    stopId: "shibuya",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Tell your friend what you plan to do this weekend.",
      th: "บอกเพื่อนว่าสุดสัปดาห์นี้ตั้งใจจะไปซื้อของ"
    },
    sentenceBefore: "週末[しゅうまつ]は買[か]い物[もの]に行[い]く",
    sentenceAfter: "です。",
    answer: "つもり",
    choices: ["つもり", "ばかり", "ながら", "ところ"],
    fullJp: "週末[しゅうまつ]は買[か]い物[もの]に行[い]くつもりです。",
    romaji: "shuumatsu wa kaimono ni iku tsumori desu.",
    meaning: { en: "I plan to go shopping this weekend.", th: "สุดสัปดาห์นี้ฉันตั้งใจว่าจะไปช้อปปิ้ง" },
    note: {
      en: "Dictionary form (or ない-form) + つもりです expresses a personal plan or intention ('I intend to...').",
      th: "กริยารูปพจนานุกรม (หรือรูป ない) + つもりです ใช้บอกความตั้งใจหรือแผนการส่วนตัวว่า 'ตั้งใจว่าจะ...'"
    }
  },
  {
    id: "b4",
    stopId: "shibuya",
    level: "N4",
    type: "vocab",
    scene: {
      en: "Your friend says they can read a little Japanese.",
      th: "เพื่อนบอกว่าสามารถอ่านภาษาญี่ปุ่นได้นิดหน่อย"
    },
    jp: "日本語[にほんご]を読[よ]むことができます。",
    romaji: "Nihongo o yomu koto ga dekimasu.",
    meaning: { en: "I can read Japanese.", th: "ฉันสามารถอ่านภาษาญี่ปุ่นได้" },
    options: {
      en: [
        "I can read Japanese.",
        "I want to study Japanese.",
        "I forgot my Japanese book.",
        "I always write in Japanese."
      ],
      th: [
        "ฉันสามารถอ่านภาษาญี่ปุ่นได้",
        "ฉันอยากเรียนภาษาญี่ปุ่น",
        "ฉันลืมหนังสือภาษาญี่ปุ่น",
        "ฉันเขียนภาษาญี่ปุ่นเป็นประจำ"
      ]
    },
    note: {
      en: "Dictionary form + ことができます means 'can [verb]' (ability or possibility).",
      th: "กริยารูปพจนานุกรม + ことができます แปลว่า 'สามารถ...ได้' ใช้บอกความสามารถหรือความเป็นไปได้"
    }
  },
  {
    id: "b5",
    stopId: "shibuya",
    level: "N4",
    type: "builder",
    scene: {
      en: "Tell your friend: 'Before eating, let's wash our hands.'",
      th: "บอกเพื่อนว่า 'ก่อนกินข้าว มาล้างมือกันเถอะ'"
    },
    meaning: { en: "Before eating, let's wash our hands.", th: "ก่อนกินข้าว มาล้างมือกันเถอะ" },
    tiles: ["食[た]べる", "前[まえ]に、", "手[て]を", "洗[あら]いましょう。"],
    distractors: ["食[た]べた"],
    fullJp: "食[た]べる前[まえ]に、手[て]を洗[あら]いましょう。",
    romaji: "taberu mae ni, te o araimashou.",
    note: {
      en: "Always use the Dictionary Form before 前に (before doing...), even if the whole sentence is in the past tense!",
      th: "หน้า 前に (ก่อนทำ...) ต้องใช้กริยารูปพจนานุกรมเสมอ (เช่น 食べる前に) แม้ประโยคจะเป็นอดีตก็ตาม"
    }
  },
  {
    id: "b6",
    stopId: "shibuya",
    level: "N4",
    type: "vocab",
    scene: {
      en: "You have an appointment with your friend at Hachiko.",
      th: "คุณมีนัดกับเพื่อนที่หน้ารูปปั้นฮาจิโกะ"
    },
    jp: "約束[やくそく]",
    romaji: "yakusoku",
    meaning: { en: "Promise / appointment", th: "สัญญา / นัดหมาย" },
    options: {
      en: ["Promise / appointment", "Preparation", "Memory", "Schedule"],
      th: ["สัญญา / นัดหมาย", "การเตรียมตัว", "ความทรงจำ", "ตารางเวลา"]
    },
    note: {
      en: "約束をする means 'to make a promise / make plans with someone'.",
      th: "約束 (ยะคุโซคุ) แปลว่า คำสัญญา หรือ การนัดหมาย ใช้คู่กับ をする เป็น 約束をする (นัดหมาย/สัญญา)"
    }
  },
  {
    id: "b7",
    stopId: "shibuya",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Your friend says they listen to music while walking.",
      th: "เพื่อนบอกว่าชอบฟังเพลงไปพร้อมกับเดินไปด้วย"
    },
    sentenceBefore: "音楽[おんがく]を聞[き]き",
    sentenceAfter: "歩[ある]きます。",
    answer: "ながら",
    choices: ["ながら", "まえに", "あとで", "つもり"],
    fullJp: "音楽[おんがく]を聞[き]きながら歩[ある]きます。",
    romaji: "ongaku o kikinagara arukimasu.",
    meaning: { en: "I walk while listening to music.", th: "ฉันเดินไปฟังเพลงไป" },
    note: {
      en: "Verb ます-stem + ながら + Verb B = 'do B while doing A' (two simultaneous actions; Verb B is the main action).",
      th: "กริยาตัด ます + ながら + กริยา B แปลว่า 'ทำ B ไปพร้อมกับทำ A ไปด้วย' โดยกริยาตัวหลังคือการกระทำหลัก"
    }
  },
  {
    id: "b8",
    stopId: "shibuya",
    level: "N4",
    type: "vocab",
    scene: {
      en: "Shibuya is packed with people tonight.",
      th: "คืนนี้ที่ชิบูย่าคนแน่นและคึกคักมาก"
    },
    jp: "にぎやかな街[まち]",
    romaji: "nigiyaka na machi",
    meaning: { en: "A lively / bustling town", th: "เมืองที่คึกคักมีชีวิตชีวา" },
    options: {
      en: ["A lively / bustling town", "A lonely village", "A convenient hotel", "A dangerous road"],
      th: ["เมืองที่คึกคักมีชีวิตชีวา", "หมู่บ้านที่เงียบเหงา", "โรงแรมที่สะดวกสบาย", "ถนนที่อันตราย"]
    },
    note: {
      en: "にぎやか (lively, bustling) is the opposite of 静か (quiet). Both are na-adjectives!",
      th: "にぎやか (คึกคัก) เป็นคำตรงข้ามกับ 静か (เงียบสงบ) และเป็นคำคุณศัพท์กลุ่ม な ทั้งคู่"
    }
  },

  // ==========================================
  // STOP 6: EVENING ONSEN (N4)
  // ==========================================
  {
    id: "o1",
    stopId: "onsen",
    level: "N4",
    type: "grammar",
    scene: {
      en: "The ryokan host asks if you have ever been to an onsen before.",
      th: "คุณป้าเจ้าของเรียวกังถามว่าคุณเคยแช่ออนเซ็นมาก่อนไหม"
    },
    sentenceBefore: "温泉[おんせん]に入[はい]った",
    sentenceAfter: "がありますか。",
    answer: "こと",
    choices: ["こと", "もの", "とき", "ほう"],
    fullJp: "温泉[おんせん]に入[はい]ったことがありますか。",
    romaji: "onsen ni haitta koto ga arimasu ka.",
    meaning: { en: "Have you ever been in a hot spring?", th: "คุณเคยแช่ออนเซ็นมาก่อนไหมคะ?" },
    note: {
      en: "Ta-form (past plain) + ことがあります expresses life experience ('have done... before').",
      th: "กริยารูป た + ことがあります ใช้บอกประสบการณ์ในชีวิต แปลว่า 'เคยทำ...มาก่อน'"
    }
  },
  {
    id: "o2",
    stopId: "onsen",
    level: "N4",
    type: "grammar",
    scene: {
      en: "The host gives warm advice when you look tired.",
      th: "คุณป้าเห็นคุณดูเหนื่อย เลยแนะนำว่าควรรีบนอนพักจะดีกว่า"
    },
    sentenceBefore: "早[はや]く寝[ね]た",
    sentenceAfter: "がいいですよ。",
    answer: "ほう",
    choices: ["ほう", "こと", "つもり", "よう"],
    fullJp: "早[はや]く寝[ね]たほうがいいですよ。",
    romaji: "hayaku neta hou ga ii desu yo.",
    meaning: { en: "You had better go to sleep early.", th: "รีบนอนพักแต่หัวค่ำจะดีกว่านะคะ" },
    note: {
      en: "Ta-form + ほうがいいです gives strong advice ('You should / had better...'). For 'should not', use ない-form + ほうがいいです.",
      th: "กริยารูป た + ほうがいいです ใช้ให้คำแนะนำว่า 'ทำ...จะดีกว่า' (ถ้าแนะนำว่าไม่ควรทำ ใช้รูป ない + ほうがいいです)"
    }
  },
  {
    id: "o3",
    stopId: "onsen",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Looking at the chilly night clouds, the host predicts snow.",
      th: "มองดูเมฆกลางคืนที่หนาวจัด คุณป้าคาดว่าพรุ่งนี้หิมะอาจจะตก"
    },
    sentenceBefore: "明日[あした]は雪[ゆき]が降[ふ]る",
    sentenceAfter: "。",
    answer: "かもしれません",
    choices: ["かもしれません", "ことがあります", "てはいけません", "つもりです"],
    fullJp: "明日[あした]は雪[ゆき]が降[ふ]るかもしれません。",
    romaji: "ashita wa yuki ga furu kamo shiremasen.",
    meaning: { en: "It might snow tomorrow.", th: "พรุ่งนี้หิมะอาจจะตกก็ได้นะ" },
    note: {
      en: "Plain form + かもしれません means 'might / maybe' (roughly 50% possibility).",
      th: "รูปธรรมดา + かもしれません แปลว่า 'อาจจะ...ก็ได้' ใช้แสดงการคาดเดาที่มีความเป็นไปได้"
    }
  },
  {
    id: "o4",
    stopId: "onsen",
    level: "N4",
    type: "vocab",
    scene: {
      en: "The host encourages you to try local matcha sweets.",
      th: "คุณป้าชวนให้คุณลองชิมขนมมัทฉะท้องถิ่นดู"
    },
    jp: "食[た]べてみてください。",
    romaji: "tabete mite kudasai.",
    meaning: { en: "Please try eating it.", th: "ลองชิมดูสิคะ" },
    options: {
      en: [
        "Please try eating it.",
        "Please finish eating it.",
        "Please don't eat it yet.",
        "Please eat it quickly."
      ],
      th: [
        "ลองชิมดูสิคะ",
        "กรุณากินให้หมดนะคะ",
        "อย่าเพิ่งกินนะคะ",
        "กรุณารีบกินนะคะ"
      ]
    },
    note: {
      en: "Te-form + みる means 'to try doing [verb] to see how it is'. 食べてみる = try eating!",
      th: "กริยารูป て + みる แปลว่า 'ลองทำ...ดู' เช่น 食べてみてください (ลองกินดูสิ)"
    }
  },
  {
    id: "o5",
    stopId: "onsen",
    level: "N4",
    type: "builder",
    scene: {
      en: "Tell the host you have been to Kyoto before.",
      th: "บอกคุณป้าว่าคุณเคยไปเกียวโตมาก่อน"
    },
    meaning: { en: "I have been to Kyoto before.", th: "ฉันเคยไปเกียวโตมาก่อนครับ/ค่ะ" },
    tiles: ["京都[きょうと]へ", "行[い]った", "ことが", "あります。"],
    distractors: ["行[い]く", "ほうが"],
    fullJp: "京都[きょうと]へ行[い]ったことがあります。",
    romaji: "Kyouto e itta koto ga arimasu.",
    note: {
      en: "Remember: 行く → 行った (ta-form) + ことがあります = 'have gone / have been to'.",
      th: "จำไว้ว่า 行く ผันเป็นรูป た คือ 行った แล้วตามด้วย ことがあります แปลว่า 'เคยไปมาก่อน'"
    }
  },
  {
    id: "o6",
    stopId: "onsen",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Praise the ryokan for being both quiet AND delicious.",
      th: "ชมว่าเรียวกังนี้ทั้งเงียบสงบ แถมอาหารก็อร่อยด้วย"
    },
    sentenceBefore: "この旅館[りょかん]は静[しず]かだ",
    sentenceAfter: "、料理[りょうり]もおいしいです。",
    answer: "し",
    choices: ["し", "のに", "より", "まで"],
    fullJp: "この旅館[りょかん]は静[しず]かだし、料理[りょうり]もおいしいです。",
    romaji: "kono ryokan wa shizuka da shi, ryouri mo oishii desu.",
    meaning: { en: "This ryokan is quiet, and the food is delicious too.", th: "เรียวกังนี้ทั้งเงียบสงบ แถมอาหารก็อร่อยด้วย" },
    note: {
      en: "〜し、〜し (or 〜し、〜も) lists multiple reasons or qualities ('not only A, and also B').",
      th: "〜し ใช้เรียงเหตุผลหรือจุดเด่นหลาย ๆ ข้อเข้าด้วยกัน แปลว่า 'ทั้ง... แถมยัง...ด้วย'"
    }
  },
  {
    id: "o7",
    stopId: "onsen",
    level: "N4",
    type: "vocab",
    scene: {
      en: "After soaking in the hot spring, your body feels warm.",
      th: "หลังจากแช่ออนเซ็นเสร็จ ร่างกายรู้สึกอุ่นสบายมาก"
    },
    jp: "とても気持[きも]ちがいいです。",
    romaji: "totemo kimochi ga ii desu.",
    meaning: { en: "It feels so good / refreshing!", th: "รู้สึกสบายตัวมากเลย!" },
    options: {
      en: [
        "It feels so good / refreshing!",
        "It is too crowded!",
        "I am getting sleepy!",
        "I forgot my towel!"
      ],
      th: [
        "รู้สึกสบายตัวมากเลย!",
        "คนเยอะเกินไป!",
        "เริ่มง่วงนอนแล้ว!",
        "ลืมผ้าเช็ดตัว!"
      ]
    },
    note: {
      en: "気持ちがいい (きもちがいい) is the classic Japanese expression for a refreshing breeze, a warm bath, or a relaxing mood.",
      th: "気持ちがいい (คิโมจิงะอี) เป็นคำฮิตมากในญี่ปุ่น ใช้บอกความรู้สึกสบายกายสบายใจ เช่น แช่ออนเซ็นหรือรับลมเย็น"
    }
  },
  {
    id: "o8",
    stopId: "onsen",
    level: "N4",
    type: "builder",
    scene: {
      en: "Thank the host for taking care of you during your stay.",
      th: "ขอบคุณคุณป้าที่ดูแลอย่างดีตลอดการเข้าพัก"
    },
    meaning: { en: "Thank you for everything (for taking care of me).", th: "ขอบคุณที่ดูแลเป็นอย่างดีครับ/ค่ะ" },
    tiles: ["いろいろ", "お世話[せわ]に", "なりました。"],
    distractors: ["しました。", "から"],
    fullJp: "いろいろお世話[せわ]になりました。",
    romaji: "iroiro osewa ni narimashita.",
    note: {
      en: "お世話になりました is a heartfelt Japanese phrase used when checking out of a ryokan, leaving a host family, or thanking someone who helped you.",
      th: "お世話になりました เป็นคำขอบคุณที่ลึกซึ้งมากในวัฒนธรรมญี่ปุ่น ใช้ตอนเช็กเอาต์จากเรียวกัง หรือขอบคุณคนที่คอยดูแลช่วยเหลือเรา"
    }
  },

  // ==========================================
  // STOP 3: HARAJUKU CAFÉ (N5)
  // ==========================================
  {
    id: "c1",
    stopId: "cafe",
    level: "N5",
    type: "grammar",
    scene: {
      en: "You spot a cute calico cat sleeping near the café window.",
      th: "คุณเห็นแมวสามสีน่ารักกำลังนอนหลับอยู่ริมหน้าต่างคาเฟ่"
    },
    sentenceBefore: "窓[まど]のそばに猫[ねこ]が",
    sentenceAfter: "。",
    answer: "います",
    choices: ["います", "あります", "します", "きます"],
    fullJp: "窓[まど]のそばに猫[ねこ]がいます。",
    romaji: "mado no soba ni neko ga imasu.",
    meaning: { en: "There is a cat by the window.", th: "มีแมวอยู่ข้างหน้าต่าง" },
    note: {
      en: "Use います for living things (people, animals) and あります for non-living objects and places!",
      th: "ใช้ います สำหรับสิ่งมีชีวิต (คน/สัตว์) และใช้ あります สำหรับสิ่งของหรือสถานที่ที่ไม่มีชีวิต"
    }
  },
  {
    id: "c2",
    stopId: "cafe",
    level: "N5",
    type: "grammar",
    scene: {
      en: "You point out that there is a menu on the wooden table.",
      th: "คุณบอกว่ามีเมนูกาแฟวางอยู่บนโต๊ะไม้"
    },
    sentenceBefore: "テーブルの上[うえ]にメニューが",
    sentenceAfter: "。",
    answer: "あります",
    choices: ["あります", "います", "です", "なります"],
    fullJp: "テーブルの上[うえ]にメニューがあります。",
    romaji: "teeburu no ue ni menyuu ga arimasu.",
    meaning: { en: "There is a menu on the table.", th: "มีเมนูอยู่บนโต๊ะ" },
    note: {
      en: "[Place] に [Object] があります says where a non-living thing is located.",
      th: "โครงสร้าง [สถานที่] に [สิ่งของ] があります ใช้บอกว่ามีสิ่งของอะไรตั้งอยู่ที่ไหน"
    }
  },
  {
    id: "c3",
    stopId: "cafe",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Tell the barista you drank matcha latte yesterday.",
      th: "เล่าให้บาริสต้าฟังว่าเมื่อวานคุณดื่มมัทฉะลาเต้มา"
    },
    sentenceBefore: "きのう抹茶[まっちゃ]ラテを飲[の]",
    sentenceAfter: "。",
    answer: "みました",
    choices: ["みました", "みます", "みましょう", "みません"],
    fullJp: "きのう抹茶[まっちゃ]ラテを飲[の]みました。",
    romaji: "kinou matcha rate o nomimashita.",
    meaning: { en: "I drank a matcha latte yesterday.", th: "เมื่อวานฉันดื่มมัทฉะลาเต้" },
    note: {
      en: "Change 〜ます to 〜ました for polite past tense (飲みます → 飲みました = drank).",
      th: "เปลี่ยน 〜ます เป็น 〜ました เพื่อทำเป็นอดีตกาลสุภาพ (飲みます → 飲みました = ดื่มแล้ว)"
    }
  },
  {
    id: "c4",
    stopId: "cafe",
    level: "N5",
    type: "vocab",
    scene: {
      en: "The barista recommends a sweet strawberry cake.",
      th: "บาริสต้าแนะนำเค้กสตรอว์เบอร์รีรสหวานอร่อย"
    },
    jp: "甘[あま]いケーキ",
    romaji: "amai keeki",
    meaning: { en: "Sweet cake", th: "เค้กรสหวาน" },
    options: {
      en: ["Sweet cake", "Bitter coffee", "Spicy curry", "Salty soup"],
      th: ["เค้กรสหวาน", "กาแฟรสขม", "แกงกะหรี่รสเผ็ด", "ซุปรสเค็ม"]
    },
    note: {
      en: "甘い (あまい) = sweet, 苦い (にがい) = bitter, 辛い (からい) = spicy, しょっぱい = salty.",
      th: "甘い (หวาน), 苦い (ขม), 辛い (เผ็ด), しょっぱい (เค็ม) — จำคู่กันไว้สั่งอาหารได้คล่องเลย!"
    }
  },
  {
    id: "c5",
    stopId: "cafe",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You ask if you can have your coffee to go.",
      th: "คุณบอกบาริสต้าว่าต้องการสั่งกลับบ้าน"
    },
    jp: "持[も]ち帰[かえ]りでお願[ねが]いします。",
    romaji: "mochikaeri de onegaishimasu.",
    meaning: { en: "To go / takeout, please.", th: "สั่งกลับบ้านครับ/ค่ะ" },
    options: {
      en: [
        "To go / takeout, please.",
        "I will eat here, please.",
        "No sugar, please.",
        "Large size, please."
      ],
      th: [
        "สั่งกลับบ้านครับ/ค่ะ",
        "ทานที่ร้านครับ/ค่ะ",
        "ไม่ใส่น้ำตาลครับ/ค่ะ",
        "ขอแก้วใหญ่ครับ/ค่ะ"
      ]
    },
    note: {
      en: "持ち帰り (もちかえり) or テイクアウト = takeout. To dine in, say 店内 (てんない) でお願いします!",
      th: "持ち帰り (โมจิคาเอริ) หรือ テイクアウト = กลับบ้าน ส่วนถ้าทานที่ร้านพูดว่า 店内 (เท็นไน) でお願いします"
    }
  },
  {
    id: "c6",
    stopId: "cafe",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Tell the barista you didn't eat breakfast this morning.",
      th: "บอกว่าเช้านี้คุณยังไม่ได้กินข้าวเช้าเลย"
    },
    sentenceBefore: "今朝[けさ]は朝[あさ]ごはんを食[た]べ",
    sentenceAfter: "。",
    answer: "ませんでした",
    choices: ["ませんでした", "ました", "ません", "ましょう"],
    fullJp: "今朝[けさ]は朝[あさ]ごはんを食[た]べませんでした。",
    romaji: "kesa wa asagohan o tabemasen deshita.",
    meaning: { en: "I didn't eat breakfast this morning.", th: "เช้านี้ฉันไม่ได้กินข้าวเช้า" },
    note: {
      en: "Polite past negative is 〜ませんでした (食べます → 食べませんでした = did not eat).",
      th: "อดีตกาลปฏิเสธแบบสุภาพคือ 〜ませんでした (食べます → 食べませんでした = ไม่ได้กิน)"
    }
  },
  {
    id: "c7",
    stopId: "cafe",
    level: "N5",
    type: "builder",
    scene: {
      en: "Say that you sometimes come to this café.",
      th: "บอกว่าคุณแวะมาที่คาเฟ่นี้เป็นบางครั้ง"
    },
    meaning: { en: "I sometimes come to this café.", th: "ฉันมาที่คาเฟ่นี้เป็นบางครั้ง" },
    tiles: ["ときどき", "このカフェに", "来[き]ます。"],
    distractors: ["ぜんぜん", "行[い]きました。"],
    fullJp: "ときどきこのカフェに来[き]ます。",
    romaji: "tokidoki kono kafe ni kimasu.",
    note: {
      en: "Frequency adverbs: いつも (always), よく (often), ときどき (sometimes), ぜんぜん + negative (never).",
      th: "คำบอกความถี่: いつも (เสมอ), よく (บ่อย ๆ), ときどき (บางครั้ง), ぜんぜん + ปฏิเสธ (ไม่เลย)"
    }
  },
  {
    id: "c8",
    stopId: "cafe",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You ask the barista where the restroom is.",
      th: "คุณถามบาริสต้าอย่างสุภาพว่าห้องน้ำอยู่ที่ไหน"
    },
    jp: "お手洗[てあら]いはどこですか。",
    romaji: "otearai wa doko desu ka.",
    meaning: { en: "Where is the restroom?", th: "ห้องน้ำอยู่ที่ไหนครับ/ค่ะ?" },
    options: {
      en: [
        "Where is the restroom?",
        "Where is the Wi-Fi password?",
        "What time do you close?",
        "May I sit here?"
      ],
      th: [
        "ห้องน้ำอยู่ที่ไหนครับ/ค่ะ?",
        "รหัส Wi-Fi อยู่ตรงไหนครับ/ค่ะ?",
        "ร้านปิดกี่โมงครับ/ค่ะ?",
        "นั่งตรงนี้ได้ไหมครับ/ค่ะ?"
      ]
    },
    note: {
      en: "お手洗い (おてあらい) is a polite way to say restroom (literally 'hand-washing place'). トイレ is also widely understood!",
      th: "お手洗い (โอะเทะอะไร) เป็นคำสุภาพสำหรับห้องน้ำ (แปลตรงตัวว่าที่ล้างมือ) หรือใช้ トイレ ก็ได้เช่นกัน"
    }
  },

  // ==========================================
  // STOP 5: ASAKUSA GATE (N5)
  // ==========================================
  {
    id: "a1",
    stopId: "asakusa",
    level: "N5",
    type: "grammar",
    scene: {
      en: "You hold up a folding fan and ask about this one.",
      th: "คุณหยิบพัดญี่ปุ่นขึ้นมาแล้วถามว่าพัดอันนี้ราคาเท่าไหร่"
    },
    sentenceBefore: "",
    sentenceAfter: "扇子[せんす]はいくらですか。",
    answer: "この",
    choices: ["この", "これ", "ここ", "どれ"],
    fullJp: "この扇子[せんす]はいくらですか。",
    romaji: "kono sensu wa ikura desu ka.",
    meaning: { en: "How much is this folding fan?", th: "พัดอันนี้ราคาเท่าไหร่ครับ/ค่ะ?" },
    note: {
      en: "Use この / その / あの / どの directly before a noun (この扇子 = this fan). これ stands alone without a noun!",
      th: "ใช้ この / その / あの / どの วางหน้าคำนามโดยตรง (เช่น この扇子 = พัดอันนี้) ส่วน これ ใช้เดี่ยว ๆ ไม่มีคำนามตามหลัง"
    }
  },
  {
    id: "a2",
    stopId: "asakusa",
    level: "N5",
    type: "grammar",
    scene: {
      en: "The shopkeeper sees your heavy bags and offers to help.",
      th: "เจ้าของร้านเห็นคุณถือของหนัก เลยเสนอตัวว่า 'ให้ช่วยถือไหมครับ?'"
    },
    sentenceBefore: "荷物[にもつ]を持[も]ち",
    sentenceAfter: "。",
    answer: "ましょうか",
    choices: ["ましょうか", "ませんか", "ました", "たいです"],
    fullJp: "荷物[にもつ]を持[も]ちましょうか。",
    romaji: "nimotsu o mochimashou ka.",
    meaning: { en: "Shall I carry your bag?", th: "ให้ฉันช่วยถือกระเป๋าให้ไหมครับ?" },
    note: {
      en: "Verb stem + ましょうか politely offers help ('Shall I [verb] for you?').",
      th: "กริยาตัด ます + ましょうか ใช้เสนอตัวช่วยเหลืออย่างสุภาพ แปลว่า 'ให้ฉัน...ให้ไหมครับ/คะ?'"
    }
  },
  {
    id: "a3",
    stopId: "asakusa",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You're picking out small gifts to bring back for friends.",
      th: "คุณกำลังเลือกซื้อของฝากเล็ก ๆ น้อย ๆ กลับไปให้เพื่อน"
    },
    jp: "お土産[みやげ]",
    romaji: "omiyage",
    meaning: { en: "Souvenir", th: "ของฝาก" },
    options: {
      en: ["Souvenir", "Postcard", "Temple bell", "Kimono"],
      th: ["ของฝาก", "โปสการ์ด", "ระฆังวัด", "กิโมโน"]
    },
    note: {
      en: "お土産 (おみやげ) is a huge part of Japanese travel culture—local boxed sweets from each region!",
      th: "お土産 (โอะมิยะเงะ) แปลว่าของฝาก ซึ่งเป็นวัฒนธรรมสำคัญมากเวลาไปเที่ยวญี่ปุ่น โดยเฉพาะขนมกล่องประจำท้องถิ่น"
    }
  },
  {
    id: "a4",
    stopId: "asakusa",
    level: "N5",
    type: "grammar",
    scene: {
      en: "Tell the shopkeeper you'll give this matcha candy to your mother.",
      th: "บอกเจ้าของร้านว่าคุณจะให้ขนมมัทฉะนี้กับคุณแม่"
    },
    sentenceBefore: "母[はは]",
    sentenceAfter: "このお菓子[かし]をあげます。",
    answer: "に",
    choices: ["に", "で", "を", "から"],
    fullJp: "母[はは]にこのお菓子[かし]をあげます。",
    romaji: "haha ni kono okashi o agemasu.",
    meaning: { en: "I will give this sweet to my mother.", th: "ฉันจะให้ขนมนี้กับคุณแม่" },
    note: {
      en: "[Recipient] に [Item] を あげます = give [item] to [recipient]. Use に to mark the person receiving the gift!",
      th: "[ผู้รับ] に [สิ่งของ] を あげます แปลว่า ให้ของกับใคร โดยใช้ に ชี้ตัวผู้รับ"
    }
  },
  {
    id: "a5",
    stopId: "asakusa",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You admire the giant red lantern at Kaminarimon.",
      th: "คุณมองดูโคมแดงยักษ์ที่ประตูคามินาริมงแล้วร้องชมว่าใหญ่และมีชื่อเสียงมาก"
    },
    jp: "有名[ゆうめい]なお寺[てら]",
    romaji: "yuumei na otera",
    meaning: { en: "A famous temple", th: "วัดที่มีชื่อเสียง" },
    options: {
      en: ["A famous temple", "A new museum", "An old bridge", "A tall mountain"],
      th: ["วัดที่มีชื่อเสียง", "พิพิธภัณฑ์ใหม่", "สะพานเก่าแก่", "ภูเขาสูง"]
    },
    note: {
      en: "Watch out! 有名 (ゆうめい, famous) ends in 'i' in romaji, but it is a na-adjective—so it takes な before a noun (有名なお寺).",
      th: "ระวัง! 有名 (ยูเม = มีชื่อเสียง) เป็นคำคุณศัพท์กลุ่ม な ไม่ใช่กลุ่ม い จึงต้องเชื่อมคำนามด้วย な เป็น 有名なお寺"
    }
  },
  {
    id: "a6",
    stopId: "asakusa",
    level: "N5",
    type: "grammar",
    scene: {
      en: "You received a cute postcard from a friend in Asakusa.",
      th: "คุณได้รับโปสการ์ดน่ารักจากเพื่อนที่อาซากุสะ"
    },
    sentenceBefore: "友達[ともだち]から絵葉書[えはがき]を",
    sentenceAfter: "。",
    answer: "もらいました",
    choices: ["もらいました", "あげました", "いました", "なりました"],
    fullJp: "友達[ともだち]から絵葉書[えはがき]をもらいました。",
    romaji: "tomodachi kara ehagaki o moraimashita.",
    meaning: { en: "I received a postcard from my friend.", th: "ฉันได้รับโปสการ์ดจากเพื่อน" },
    note: {
      en: "[Person] から (or に) [Item] を もらいます = receive [item] from [person]. Opposite of あげます (give)!",
      th: "[ผู้ให้] から/に [สิ่งของ] を もらいます แปลว่า ได้รับของจากใคร (ตรงข้ามกับ あげます ที่แปลว่าให้)"
    }
  },
  {
    id: "a7",
    stopId: "asakusa",
    level: "N5",
    type: "builder",
    scene: {
      en: "Point to the tall red gate over there and ask what it is.",
      th: "ชี้ไปที่ประตูสีแดงใหญ่ที่อยู่ไกลออกไปแล้วถามว่าอันนั้นคืออะไร"
    },
    meaning: { en: "What is that big gate over there?", th: "ประตูใหญ่ตรงโน้นคืออะไรครับ/ค่ะ?" },
    tiles: ["あの", "大[おお]きい門[もん]は", "何[なん]ですか。"],
    distractors: ["この", "だれですか。"],
    fullJp: "あの大[おお]きい門[もん]は何[なん]ですか。",
    romaji: "ano ookii mon wa nan desu ka.",
    note: {
      en: "あの refers to something far from both speaker and listener ('that ... over there').",
      th: "あの ใช้ชี้สิ่งที่อยู่ไกลจากทั้งผู้พูดและผู้ฟัง แปลว่า '...โน้น'"
    }
  },
  {
    id: "a8",
    stopId: "asakusa",
    level: "N5",
    type: "vocab",
    scene: {
      en: "You ask if you can pay by credit card at the souvenir stall.",
      th: "คุณถามว่าสามารถจ่ายด้วยบัตรเครดิตได้ไหม"
    },
    jp: "カードは使[つか]えますか。",
    romaji: "kaado wa tsukaemasu ka.",
    meaning: { en: "Can I use a card?", th: "ใช้บัตรเครดิตได้ไหมครับ/ค่ะ?" },
    options: {
      en: [
        "Can I use a card?",
        "Is this tax-free?",
        "Can you wrap this?",
        "Do you have a smaller size?"
      ],
      th: [
        "ใช้บัตรเครดิตได้ไหมครับ/ค่ะ?",
        "อันนี้ปลอดภาษีไหมครับ/ค่ะ?",
        "ช่วยห่อของขวัญได้ไหมครับ/ค่ะ?",
        "มีไซส์เล็กกว่านี้ไหมครับ/ค่ะ?"
      ]
    },
    note: {
      en: "使う (つかう, to use) → 使える (つかえる, can use). Super handy phrase at traditional markets in Japan!",
      th: "使う (ใช้) → 使える (สามารถใช้ได้) เป็นประโยคที่เอาตัวรอดได้ตลอดเวลาเดินตลาดดั้งเดิมในญี่ปุ่น!"
    }
  },

  // ==========================================
  // STOP 7: AKIHABARA ARCADE (N4)
  // ==========================================
  {
    id: "ak1",
    stopId: "akihabara",
    level: "N4",
    type: "grammar",
    scene: {
      en: "The clerk explains that this camera is super easy to use.",
      th: "พนักงานอธิบายว่ากล้องรุ่นนี้ใช้งานง่ายมาก"
    },
    sentenceBefore: "このカメラはとても使[つか]い",
    sentenceAfter: "です。",
    answer: "やすい",
    choices: ["やすい", "すぎる", "ながら", "つもり"],
    fullJp: "このカメラはとても使[つか]いやすいです。",
    romaji: "kono kamera wa totemo tsukaiyasui desu.",
    meaning: { en: "This camera is very easy to use.", th: "กล้องตัวนี้ใช้งานง่ายมาก" },
    note: {
      en: "Verb ます-stem + やすい = 'easy to [verb]'. Opposite: ます-stem + にくい = 'hard to [verb]' (使いにくい).",
      th: "กริยาตัด ます + やすい แปลว่า '...ง่าย' ส่วนตรงข้ามคือ + にくい แปลว่า '...ยาก' (เช่น 使いやすい = ใช้ง่าย)"
    }
  },
  {
    id: "ak2",
    stopId: "akihabara",
    level: "N4",
    type: "grammar",
    scene: {
      en: "You check the price tag on a collector's figure—way too expensive!",
      th: "คุณดูป้ายราคาฟิกเกอร์รุ่นลิมิเต็ดแล้วอุทานว่าแพงเกินไป!"
    },
    sentenceBefore: "これはちょっと高[たか]",
    sentenceAfter: "ます。",
    answer: "すぎ",
    choices: ["すぎ", "やす", "にく", "たが"],
    fullJp: "これはちょっと高[たか]すぎます。",
    romaji: "kore wa chotto takasugimasu.",
    meaning: { en: "This is a bit too expensive.", th: "อันนี้แพงเกินไปหน่อย" },
    note: {
      en: "Drop い from i-adjectives (高い → 高) or use verb ます-stem + すぎる to mean 'too [adj/verb] / excessively'.",
      th: "ตัด い ออกจากคำคุณศัพท์ い (高い → 高) หรือใช้กริยาตัด ます แล้วเติม すぎる แปลว่า '...เกินไป'"
    }
  },
  {
    id: "ak3",
    stopId: "akihabara",
    level: "N4",
    type: "grammar",
    scene: {
      en: "The clerk reminds you that you must show your passport for tax-free shopping.",
      th: "พนักงานเตือนว่าสำหรับการช้อปปิ้งปลอดภาษี จำเป็นต้องแสดงพาสปอร์ต"
    },
    sentenceBefore: "パスポートを見[み]せ",
    sentenceAfter: "。",
    answer: "なければなりません",
    choices: ["なければなりません", "なくてもいいです", "たことがあります", "かもしれません"],
    fullJp: "パスポートを見[み]せなければなりません。",
    romaji: "pasupooto o misenakereba narimasen.",
    meaning: { en: "You must show your passport.", th: "คุณต้องแสดงหนังสือเดินทาง" },
    note: {
      en: "Verb ない-form (drop い) + ければなりません means 'must / have to [verb]'.",
      th: "กริยารูป ない (ตัด い) + ければなりません แปลว่า 'จำเป็นต้อง...' เป็นไวยากรณ์หลักของ N4 เลย!"
    }
  },
  {
    id: "ak4",
    stopId: "akihabara",
    level: "N4",
    type: "grammar",
    scene: {
      en: "The clerk says you don't have to buy a separate battery—it's included!",
      th: "พนักงานบอกว่าไม่จำเป็นต้องซื้อแบตเตอรี่แยก เพราะมีมาให้ในกล่องแล้ว"
    },
    sentenceBefore: "電池[でんち]を買[か]わ",
    sentenceAfter: "ですよ。",
    answer: "なくてもいい",
    choices: ["なくてもいい", "なければなりません", "てはいけません", "ほうがいい"],
    fullJp: "電池[でんち]を買[か]わなくてもいいですよ。",
    romaji: "denchi o kawanakute mo ii desu yo.",
    meaning: { en: "You don't have to buy batteries.", th: "ไม่จำเป็นต้องซื้อถ่านก็ได้นะครับ" },
    note: {
      en: "ない-form (drop い) + くてもいいです means 'don't have to / it's okay not to [verb]'.",
      th: "รูป ない (ตัด い) + くてもいいです แปลว่า 'ไม่จำเป็นต้อง...ก็ได้'"
    }
  },
  {
    id: "ak5",
    stopId: "akihabara",
    level: "N4",
    type: "vocab",
    scene: {
      en: "Your phone battery is at 5% after taking photos all day.",
      th: "แบตมือถือคุณเหลือ 5% หลังจากถ่ายรูปมาทั้งวัน"
    },
    jp: "充電[じゅうでん]する",
    romaji: "juuden suru",
    meaning: { en: "To charge (a battery/device)", th: "ชาร์จแบตเตอรี่" },
    options: {
      en: ["To charge (a battery/device)", "To repair", "To download", "To turn off"],
      th: ["ชาร์จแบตเตอรี่", "ซ่อมแซม", "ดาวน์โหลด", "ปิดเครื่อง"]
    },
    note: {
      en: "充電 (じゅうでん) = charging. A charger or power bank is 充電器 (じゅうでんき)!",
      th: "充電 (จูเด็น) แปลว่าการชาร์จไฟ ส่วนสายชาร์จหรือพาวเวอร์แบงก์เรียกว่า 充電器 (จูเด็นกิ)"
    }
  },
  {
    id: "ak6",
    stopId: "akihabara",
    level: "N4",
    type: "vocab",
    scene: {
      en: "You tell the clerk your headphones broke.",
      th: "คุณบอกพนักงานว่าหูฟังเสีย"
    },
    jp: "壊[こわ]れました。",
    romaji: "kowaremashita.",
    meaning: { en: "It broke / is broken.", th: "มันพัง / เสียไปแล้ว" },
    options: {
      en: ["It broke / is broken.", "It is sold out.", "It got lost.", "It is on sale."],
      th: ["มันพัง / เสียไปแล้ว", "สินค้าหมดแล้ว", "ทำหายไปแล้ว", "กำลังลดราคา"]
    },
    note: {
      en: "壊れる (こわれる) is intransitive ('something breaks by itself'), while 壊す (こわす) is transitive ('someone breaks something').",
      th: "壊れる เป็นอกรรมกริยา (พังเอง/เสียเอง) ส่วน 壊す เป็นสกรรมกริยา (คนทำพัง)"
    }
  },
  {
    id: "ak7",
    stopId: "akihabara",
    level: "N4",
    type: "builder",
    scene: {
      en: "Say that this Japanese game is a little hard to understand.",
      th: "บอกว่าเกมภาษาญี่ปุ่นนี้เข้าใจยากนิดหน่อย"
    },
    meaning: { en: "This game is a little hard to understand.", th: "เกมนี้เข้าใจยากนิดหน่อย" },
    tiles: ["このゲームは", "少[すこ]し", "分[わ]かりにくいです。"],
    distractors: ["分[わ]かりやすいです。", "を"],
    fullJp: "このゲームは少[すこ]し分[わ]かりにくいです。",
    romaji: "kono geemu wa sukoshi wakarinikui desu.",
    note: {
      en: "分かります → 分かりにくい (hard to understand) vs 分かりやすい (easy to understand)!",
      th: "分かります → 分かりにくい (เข้าใจยาก) ตรงข้ามกับ 分かりやすい (เข้าใจง่าย)"
    }
  },
  {
    id: "ak8",
    stopId: "akihabara",
    level: "N4",
    type: "vocab",
    scene: {
      en: "The clerk explains a useful feature of the pocket translator.",
      th: "พนักงานบอกว่าเครื่องแปลภาษาพกพานี้สะดวกมาก"
    },
    jp: "とても便利[べんり]です。",
    romaji: "totemo benri desu.",
    meaning: { en: "It is very convenient.", th: "สะดวกสบายมาก" },
    options: {
      en: ["It is very convenient.", "It is very heavy.", "It is very noisy.", "It is very dangerous."],
      th: ["สะดวกสบายมาก", "หนักมาก", "เสียงดังมาก", "อันตรายมาก"]
    },
    note: {
      en: "便利 (べんり, convenient) is a na-adjective. Its opposite is 不便 (ふべん, inconvenient).",
      th: "便利 (เบ็นริ = สะดวก) เป็นคำคุณศัพท์กลุ่ม な คำตรงข้ามคือ 不便 (ฟุเบ็น = ไม่สะดวก)"
    }
  },

  // ==========================================
  // STOP 9: TOKYO TOWER (N4)
  // ==========================================
  {
    id: "t1",
    stopId: "tower",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Looking out over the glowing skyline, you share your opinion.",
      th: "มองออกไปเห็นวิวแสงไฟโตเกียวยามค่ำ คุณเลยออกความเห็นว่าวิวสวยมาก"
    },
    sentenceBefore: "東京[とうきょう]の夜景[やけい]はきれいだ",
    sentenceAfter: "思[おも]います。",
    answer: "と",
    choices: ["と", "が", "に", "で"],
    fullJp: "東京[とうきょう]の夜景[やけい]はきれいだと思[おも]います。",
    romaji: "Toukyou no yakei wa kirei da to omoimasu.",
    meaning: { en: "I think Tokyo's night view is beautiful.", th: "ฉันคิดว่าวิวกลางคืนของโตเกียวสวยมาก" },
    note: {
      en: "Plain form + と思います expresses your opinion ('I think that...'). With na-adjectives & nouns, add だ before と!",
      th: "รูปธรรมดา + と思います ใช้บอกความคิดเห็นว่า 'ฉันคิดว่า...' (ถ้าลงท้ายด้วยคำคุณศัพท์ な หรือคำนาม ต้องเติม だ ก่อน と)"
    }
  },
  {
    id: "t2",
    stopId: "tower",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Even though it's winter, tonight feels surprisingly warm.",
      th: "ทั้ง ๆ ที่เป็นฤดูหนาว แต่คืนนี้อากาศกลับอุ่นอย่างน่าประหลาดใจ"
    },
    sentenceBefore: "冬[ふゆ]な",
    sentenceAfter: "、今夜[こんや]は暖[あたた]かいですね。",
    answer: "のに",
    choices: ["のに", "ので", "から", "より"],
    fullJp: "冬[ふゆ]なのに、今夜[こんや]は暖[あたた]かいですね。",
    romaji: "fuyu na noni, konya wa atatakai desu ne.",
    meaning: { en: "Even though it's winter, tonight is warm!", th: "ทั้ง ๆ ที่เป็นฤดูหนาว คืนนี้อากาศอุ่นจังเลยนะ" },
    note: {
      en: "〜のに means 'even though / despite' (often with surprise or mild disappointment). Noun/na-adj + なのに.",
      th: "〜のに แปลว่า 'ทั้ง ๆ ที่...' มักแฝงความประหลาดใจหรือผิดคาด (คำนาม/คุณศัพท์ な ใช้ なのに)"
    }
  },
  {
    id: "t3",
    stopId: "tower",
    level: "N4",
    type: "grammar",
    scene: {
      en: "Looking at the dark clouds rolling in, the guide says it looks like rain.",
      th: "มองดูเมฆครึ้มที่ลอยเข้ามา ไกด์บอกว่าดูท่าทางฝนกำลังจะตก"
    },
    sentenceBefore: "もうすぐ雨[あめ]が降[ふ]り",
    sentenceAfter: "です。",
    answer: "そう",
    choices: ["そう", "よう", "つもり", "はず"],
    fullJp: "もうすぐ雨[あめ]が降[ふ]りそうです。",
    romaji: "mou sugu ame ga furisou desu.",
    meaning: { en: "It looks like it's about to rain soon.", th: "ดูท่าทางอีกเดี๋ยวฝนจะตกแล้ว" },
    note: {
      en: "Verb ます-stem + そうです means 'looks like it's about to [verb]' based on visual evidence right now!",
      th: "กริยาตัด ます + そうです แปลว่า 'ดูท่าทางเหมือนกำลังจะ...' โดยคาดเดาจากสิ่งที่เห็นตรงหน้า"
    }
  },
  {
    id: "t4",
    stopId: "tower",
    level: "N4",
    type: "grammar",
    scene: {
      en: "The guide says the weather will probably be clear tomorrow.",
      th: "ไกด์บอกว่าพรุ่งนี้อากาศน่าจะแจ่มใสนะ"
    },
    sentenceBefore: "明日[あした]は晴[は]れる",
    sentenceAfter: "。",
    answer: "でしょう",
    choices: ["でしょう", "てはいけません", "ながら", "ばかり"],
    fullJp: "明日[あした]は晴[は]れるでしょう。",
    romaji: "ashita wa hareru deshou.",
    meaning: { en: "It will probably be sunny tomorrow.", th: "พรุ่งนี้อากาศน่าจะแจ่มใสนะ" },
    note: {
      en: "Plain form + でしょう means 'probably / I expect that...' (polite; casual equivalent is だろう).",
      th: "รูปธรรมดา + でしょう แปลว่า 'น่าจะ... / คงจะ...' ใช้คาดการณ์อย่างสุภาพ (รูปกันเองคือ だろう)"
    }
  },
  {
    id: "t5",
    stopId: "tower",
    level: "N4",
    type: "vocab",
    scene: {
      en: "You look out from the main observation deck.",
      th: "คุณมองวิวเมืองจากจุดชมวิวบนหอคอย"
    },
    jp: "景色[けしき]がすばらしいです。",
    romaji: "keshiki ga subarashii desu.",
    meaning: { en: "The scenery is wonderful.", th: "ทิวทัศน์ยอดเยี่ยมมาก" },
    options: {
      en: [
        "The scenery is wonderful.",
        "The elevator is very fast.",
        "The wind is too strong.",
        "The tower is very old."
      ],
      th: [
        "ทิวทัศน์ยอดเยี่ยมมาก",
        "ลิฟต์เร็วมาก",
        "ลมแรงเกินไป",
        "หอคอยเก่าแก่มาก"
      ]
    },
    note: {
      en: "景色 (けしき) = scenery/view. すばらしい = wonderful/magnificent!",
      th: "景色 (เคะชิกิ) แปลว่า ทิวทัศน์/วิว ส่วน すばらしい แปลว่า ยอดเยี่ยม/งดงามมาก"
    }
  },
  {
    id: "t6",
    stopId: "tower",
    level: "N4",
    type: "builder",
    scene: {
      en: "Report what the guide said: 'The guide said it's 333 meters tall.'",
      th: "เล่าต่อว่า 'ไกด์บอกว่าสูง 333 เมตร'"
    },
    meaning: { en: "The guide said it is 333 meters.", th: "ไกด์บอกว่าสูง 333 เมตร" },
    tiles: ["ガイドは", "333メートルだと", "言[い]いました。"],
    distractors: ["思[おも]いました。", "を"],
    fullJp: "ガイドは333メートルだと言[い]いました。",
    romaji: "gaido wa sanbyaku-sanjuu-san meetoru da to iimashita.",
    note: {
      en: "[Plain quote] + と言いました reports what someone said ('said that...').",
      th: "[ประโยครูปธรรมดา] + と言いました ใช้เล่าคำพูดของคนอื่น แปลว่า 'พูดว่า...'"
    }
  },
  {
    id: "t7",
    stopId: "tower",
    level: "N4",
    type: "vocab",
    scene: {
      en: "The guide says Mount Fuji is visible on clear mornings.",
      th: "ไกด์บอกว่าในตอนเช้าที่อากาศแจ่มใสจะสามารถมองเห็นภูเขาไฟฟูจิได้"
    },
    jp: "富士山[ふじさん]が見[み]えます。",
    romaji: "Fujisan ga miemasu.",
    meaning: { en: "Mount Fuji is visible / can be seen.", th: "มองเห็นภูเขาไฟฟูจิ" },
    options: {
      en: [
        "Mount Fuji is visible / can be seen.",
        "I climbed Mount Fuji.",
        "Mount Fuji is very far.",
        "I drew Mount Fuji."
      ],
      th: [
        "มองเห็นภูเขาไฟฟูจิ",
        "ฉันปีนภูเขาไฟฟูจิ",
        "ภูเขาไฟฟูจิอยู่ไกลมาก",
        "ฉันวาดรูปภูเขาไฟฟูจิ"
      ]
    },
    note: {
      en: "見える (みえる) means something naturally comes into view ('is visible'). Pair it with が: 富士山が見えます!",
      th: "見える แปลว่า 'มองเห็นได้เองตามธรรมชาติ' (ต่างจาก 見られる ที่แปลว่ามีโอกาสได้ดู) ใช้คู่กับคำช่วย が"
    }
  },
  {
    id: "t8",
    stopId: "tower",
    level: "N4",
    type: "builder",
    scene: {
      en: "Tell the guide: 'I think Japanese is interesting.'",
      th: "บอกไกด์ว่า 'ฉันคิดว่าภาษาญี่ปุ่นน่าสนใจมาก'"
    },
    meaning: { en: "I think Japanese is interesting.", th: "ฉันคิดว่าภาษาญี่ปุ่นน่าสนใจ" },
    tiles: ["日本語[にほんご]は", "おもしろいと", "思[おも]います。"],
    distractors: ["おもしろいだと", "言[い]います。"],
    fullJp: "日本語[にほんご]はおもしろいと思[おも]います。",
    romaji: "Nihongo wa omoshiroi to omoimasu.",
    note: {
      en: "With i-adjectives (おもしろい), connect directly to と思います—never add だ after an i-adjective!",
      th: "คำคุณศัพท์กลุ่ม い (เช่น おもしろい) เชื่อมกับ と思います ได้เลย ห้ามเติม だ หลังคำคุณศัพท์กลุ่ม い เด็ดขาด!"
    }
  }
];
