// Traveler Ranks (XP leveling) & Omiyage Shop (collectibles + perks + power-ups)

export const RANKS = [
  { level: 1, minXp: 0, jp: "見習い旅人", en: "First-Time Visitor", th: "นักท่องเที่ยวมือใหม่", icon: "🎒" },
  { level: 2, minXp: 250, jp: "散歩好き", en: "Alley Stroller", th: "นักเดินซอยโตเกียว", icon: "🚶" },
  { level: 3, minXp: 600, jp: "横丁常連", en: "Yokocho Regular", th: "ขาประจำซอยโคมแดง", icon: "🏮" },
  { level: 4, minXp: 1100, jp: "駅スタンプ職人", en: "Stamp Collector", th: "นักสะสมตราประทับ", icon: "💮" },
  { level: 5, minXp: 1750, jp: "東京案内人", en: "Tokyo Guide", th: "ไกด์โตเกียวตัวจริง", icon: "🗾" },
  { level: 6, minXp: 2600, jp: "言葉の達人", en: "Nihongo Master", th: "ปรมาจารย์ภาษาญี่ปุ่น", icon: "👑" }
];

export function getRankInfo(xp = 0) {
  let current = RANKS[0];
  let next = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  const span = next ? next.minXp - current.minXp : 1;
  const pct = next ? Math.min(100, Math.round(((xp - current.minXp) / span) * 100)) : 100;
  return { current, next, pct };
}

export const POWERUPS = [
  {
    id: "hint",
    emoji: "💡",
    jp: "ヒントお守り",
    name: { en: "50/50 Hint Charm", th: "เครื่องรางใบ้คำ (50/50)" },
    desc: {
      en: "Eliminates 2 wrong answers or places the first tile in Sentence Builder.",
      th: "ตัดตัวเลือกผิดออก 2 ข้อ หรือช่วยวางคำแรกในโหมดเรียงประโยค"
    },
    price: 150
  },
  {
    id: "onigiri",
    emoji: "🍙",
    jp: "元気おにぎり",
    name: { en: "Energy Onigiri", th: "ข้าวปั้นเติมพลัง" },
    desc: {
      en: "Eat during a stop visit to restore +1 Heart immediately.",
      th: "กินระหว่างด่านเพื่อฟื้นฟูหัวใจ +1 ดวงทันที"
    },
    price: 200
  }
];

export const SOUVENIRS = [
  {
    id: "dango",
    emoji: "🍡",
    jp: "三色団子",
    name: { en: "Sanshoku Dango", th: "ดังโงะสามสี" },
    perk: { en: "+10% Bonus XP on every answer", th: "รับ XP เพิ่ม +10% ทุกข้อที่ตอบถูก" },
    price: 300
  },
  {
    id: "maneki",
    emoji: "🐱",
    jp: "招き猫",
    name: { en: "Maneki-Neko Cat", th: "แมวกวักนำโชค" },
    perk: { en: "+20% Extra ¥ Yen earned", th: "รับเงิน ¥ เยนเพิ่ม +20%" },
    price: 600
  },
  {
    id: "matcha",
    emoji: "🍵",
    jp: "宇治抹茶",
    name: { en: "Uji Matcha Set", th: "ชุดมัทฉะอุจิ" },
    perk: { en: "+4s longer Speed Bonus bar", th: "ขยายเวลาโบนัสความเร็ว +4 วินาที" },
    price: 800
  },
  {
    id: "kitsune",
    emoji: "🦊",
    jp: "稲荷お面",
    name: { en: "Kitsune Mask", th: "หน้ากากจิ้งจอกอินาริ" },
    perk: { en: "+1 Max Heart (4 ❤️ per stop!)", th: "เพิ่มหัวใจสูงสุดเป็น 4 ดวง (4 ❤️)" },
    price: 1400
  },
  {
    id: "daruma",
    emoji: "🏮",
    jp: "黄金ダルマ",
    name: { en: "Golden Daruma", th: "ตุ๊กตาดารุมะทองคำ" },
    perk: { en: "+30% Bonus XP & Golden Aura", th: "รับ XP เพิ่ม +30% พร้อมออร่าสีทอง" },
    price: 2200
  }
];

export function computePerks(ownedSouvenirs = []) {
  const set = new Set(ownedSouvenirs || []);
  return {
    maxHearts: set.has("kitsune") ? 4 : 3,
    yenMult: set.has("maneki") ? 1.2 : 1.0,
    xpMult: 1.0 + (set.has("dango") ? 0.1 : 0) + (set.has("daruma") ? 0.3 : 0),
    speedDurationSec: set.has("matcha") ? 16 : 12
  };
}
