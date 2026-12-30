import { EnemyTemplate, FloorDefinition, HeroDefinition, HeroProgress, RelicDefinition } from './types';

export const HEROES: HeroDefinition[] = [
  {
    id: 'vaelor',
    name: 'VAELOR',
    titleTh: 'อัศวินโล่ดารา',
    role: 'tank',
    roleTh: 'แทงก์',
    defaultRow: 'front',
    portrait: './assets/hero_vaelor.jpg',
    accent: '#45E3FF',
    ultName: 'Aegis Bastion',
    ultDescTh: 'สร้างโล่ให้ทั้งทีม (32% Max HP) และฟาดดาบดาราใส่ศัตรูแถวหน้า',
    baseHp: 980,
    baseAtk: 78,
    baseDef: 42,
    baseSpd: 0.78,
    critChance: 0.12,
  },
  {
    id: 'kael',
    name: 'KAEL',
    titleTh: 'นักฆ่าเงารูน',
    role: 'assassin',
    roleTh: 'นักฆ่า',
    defaultRow: 'front',
    portrait: './assets/hero_kael.jpg',
    accent: '#A855F7',
    ultName: 'Void Execution',
    ultDescTh: 'พุ่งฟันดาบคู่ 3 จังหวะใส่ศัตรูที่ HP น้อยสุด การันตีคริติคอล',
    baseHp: 640,
    baseAtk: 118,
    baseDef: 22,
    baseSpd: 1.18,
    critChance: 0.3,
  },
  {
    id: 'lyra',
    name: 'LYRA',
    titleTh: 'จอมเวทดารา',
    role: 'mage',
    roleTh: 'จอมเวท',
    defaultRow: 'back',
    portrait: './assets/hero_lyra.jpg',
    accent: '#818CF8',
    ultName: 'Starfall Cataclysm',
    ultDescTh: 'อัญเชิญฝนดาวตกอาร์เคนโจมตีศัตรูทั้งสนามอย่างรุนแรง',
    baseHp: 560,
    baseAtk: 132,
    baseDef: 18,
    baseSpd: 0.85,
    critChance: 0.22,
  },
  {
    id: 'seraphine',
    name: 'SERAPHINE',
    titleTh: 'นักบวชแห่งแสงรูน',
    role: 'cleric',
    roleTh: 'นักบวช',
    defaultRow: 'back',
    portrait: './assets/hero_seraphine.jpg',
    accent: '#F4D58D',
    ultName: 'Sanctum Grace',
    ultDescTh: 'ฟื้นฟู HP ทั้งทีม (340% ATK) และบัฟพลังโจมตี +25% นาน 6 วินาที',
    baseHp: 620,
    baseAtk: 86,
    baseDef: 24,
    baseSpd: 0.9,
    critChance: 0.14,
  },
];

export const RELICS: RelicDefinition[] = [
  {
    id: 'shard_signet',
    name: 'Astral Signet',
    nameTh: 'ตราประทับดารา',
    descTh: 'ATK +15%',
    accent: '#45E3FF',
    atkBonusPct: 0.15,
  },
  {
    id: 'obsidian_aegis',
    name: 'Obsidian Aegis',
    nameTh: 'โล่ออบซิเดียน',
    descTh: 'HP +20%, DEF +18%',
    accent: '#10B981',
    hpBonusPct: 0.2,
    defBonusPct: 0.18,
  },
  {
    id: 'void_fang',
    name: 'Void Fang',
    nameTh: 'เขี้ยวสุญญากาศ',
    descTh: 'Crit +15%, SPD +12%',
    accent: '#A855F7',
    critBonus: 0.15,
    spdBonusPct: 0.12,
  },
  {
    id: 'sun_chalice',
    name: 'Dawn Chalice',
    nameTh: 'จอกแสงอรุณ',
    descTh: 'HP +18%, ATK +12%',
    accent: '#F4D58D',
    hpBonusPct: 0.18,
    atkBonusPct: 0.12,
  },
  {
    id: 'crown_of_echoes',
    name: 'Crown of Echoes',
    nameTh: 'มงกุฎเสียงสะท้อน',
    descTh: 'ATK +25%, Crit +10%',
    accent: '#E11D48',
    atkBonusPct: 0.25,
    critBonus: 0.1,
  },
];

export const ENEMIES: Record<string, EnemyTemplate> = {
  wraith: {
    id: 'wraith',
    name: 'Spire Wraith',
    nameTh: 'ภูตเฝ้าหอคอย',
    portrait: './assets/enemy_wraith.png',
    accent: '#A855F7',
    hp: 460,
    atk: 46,
    def: 12,
    spd: 0.72,
  },
  acolyte: {
    id: 'acolyte',
    name: 'Void Acolyte',
    nameTh: 'สาวกความมืด',
    portrait: './assets/enemy_wraith.png',
    accent: '#E11D48',
    hp: 380,
    atk: 58,
    def: 8,
    spd: 0.85,
  },
  sovereign_avatar: {
    id: 'sovereign_avatar',
    name: 'Astral Herald',
    nameTh: 'ทูตแห่งดวงดาว',
    portrait: './assets/boss_sovereign.png',
    accent: '#C026D3',
    hp: 1750,
    atk: 88,
    def: 22,
    spd: 0.78,
    isBoss: true,
  },
  sovereign: {
    id: 'sovereign',
    name: 'ASTRAL SOVEREIGN',
    nameTh: 'ราชันย์แห่งหอคอยดารา',
    portrait: './assets/boss_sovereign.png',
    accent: '#E11D48',
    hp: 3200,
    atk: 112,
    def: 30,
    spd: 0.88,
    isBoss: true,
  },
};

export const FLOORS: FloorDefinition[] = [
  {
    floor: 1,
    title: 'OBSIDIAN GATE',
    titleTh: 'ประตูออบซิเดียน',
    storySpeaker: 'VAELOR',
    storyLineTh: '“คำสาปแห่ง Astral Spire ตื่นขึ้นแล้ว… จงตั้งแถวหน้าหลังให้พร้อม เราจะฝ่าชั้นแรกไปด้วยกัน!”',
    waves: [
      { enemies: [{ templateId: 'wraith', scale: 0.85 }, { templateId: 'wraith', scale: 0.85 }] },
    ],
    rewardGold: 180,
    rewardShards: 12,
  },
  {
    floor: 2,
    title: 'CRYSTAL NAVE',
    titleTh: 'โถงผลึกอาร์เคน',
    waves: [
      { enemies: [{ templateId: 'wraith', scale: 1.0 }, { templateId: 'acolyte', scale: 1.0 }] },
      { enemies: [{ templateId: 'wraith', scale: 1.1 }, { templateId: 'acolyte', scale: 1.05 }] },
    ],
    rewardGold: 240,
    rewardShards: 15,
    relicDropId: 'shard_signet',
  },
  {
    floor: 3,
    title: 'SANCTUM OF ASHES',
    titleTh: 'วิหารเถ้าธุลี',
    storySpeaker: 'LYRA',
    storyLineTh: '“สัมผัสได้ถึงกระแสเวทต้องห้าม… บรรดาสาวกกำลังอัญเชิญทูตแห่งดวงดาว!”',
    waves: [
      { enemies: [{ templateId: 'acolyte', scale: 1.15 }, { templateId: 'wraith', scale: 1.15 }, { templateId: 'acolyte', scale: 1.1 }] },
    ],
    rewardGold: 300,
    rewardShards: 18,
    relicDropId: 'obsidian_aegis',
  },
  {
    floor: 4,
    title: 'THRONE OF ECHOES',
    titleTh: 'บัลลังก์เสียงสะท้อน (BOSS)',
    storySpeaker: 'ASTRAL HERALD',
    storyLineTh: '“มนุษย์ตัวจ้อย… เจ้าจะไม่มีวันไปถึงยอดหอคอยแห่งนี้!”',
    waves: [
      { enemies: [{ templateId: 'wraith', scale: 1.2 }, { templateId: 'acolyte', scale: 1.2 }] },
      { enemies: [{ templateId: 'sovereign_avatar', scale: 1.0 }, { templateId: 'acolyte', scale: 1.15 }] },
    ],
    rewardGold: 460,
    rewardShards: 28,
    relicDropId: 'void_fang',
  },
  {
    floor: 5,
    title: 'ABYSSAL GALLERY',
    titleTh: 'ระเบียงห้วงเหว',
    waves: [
      { enemies: [{ templateId: 'wraith', scale: 1.5 }, { templateId: 'wraith', scale: 1.5 }, { templateId: 'acolyte', scale: 1.45 }] },
    ],
    rewardGold: 520,
    rewardShards: 30,
    relicDropId: 'sun_chalice',
  },
  {
    floor: 6,
    title: 'SHATTERED OBSERVATORY',
    titleTh: 'หอดูดาวแตกสลาย',
    storySpeaker: 'SERAPHINE',
    storyLineTh: '“แสงจากตะเกียงรูนจะคุ้มครองทุกคนไว้ เตรียมอัลติเมทให้พร้อมสำหรับศึกรอบถัดไป!”',
    waves: [
      { enemies: [{ templateId: 'acolyte', scale: 1.65 }, { templateId: 'sovereign_avatar', scale: 0.95 }] },
    ],
    rewardGold: 620,
    rewardShards: 35,
  },
  {
    floor: 7,
    title: 'CROWN SPINDLE',
    titleTh: 'แกนมงกุฎต้องคำสาป',
    waves: [
      { enemies: [{ templateId: 'wraith', scale: 1.8 }, { templateId: 'acolyte', scale: 1.8 }] },
      { enemies: [{ templateId: 'sovereign_avatar', scale: 1.2 }, { templateId: 'acolyte', scale: 1.7 }] },
    ],
    rewardGold: 740,
    rewardShards: 40,
    relicDropId: 'crown_of_echoes',
  },
  {
    floor: 8,
    title: 'ASTRAL APEX',
    titleTh: 'ยอดหอคอยดารา (FINAL BOSS)',
    storySpeaker: 'ASTRAL SOVEREIGN',
    storyLineTh: '“ข้าคือจุดจบของทุกดวงดาว… หากเจ้ากล้าพอ จงพิชิตข้าเสีย!”',
    waves: [
      { enemies: [{ templateId: 'wraith', scale: 1.9 }, { templateId: 'sovereign', scale: 1.0 }, { templateId: 'acolyte', scale: 1.85 }] },
    ],
    rewardGold: 1200,
    rewardShards: 65,
  },
];

export function computeHeroStats(def: HeroDefinition, prog: HeroProgress) {
  const starMult = 1 + (prog.stars - 1) * 0.28;
  const lvlMult = 1 + (prog.level - 1) * 0.14;
  const relic = RELICS.find((r) => r.id === prog.relicId);

  const hp = Math.round(def.baseHp * lvlMult * starMult * (1 + (relic?.hpBonusPct ?? 0)));
  const atk = Math.round(def.baseAtk * lvlMult * starMult * (1 + (relic?.atkBonusPct ?? 0)));
  const defStat = Math.round(def.baseDef * lvlMult * starMult * (1 + (relic?.defBonusPct ?? 0)));
  const spd = Number((def.baseSpd * (1 + (relic?.spdBonusPct ?? 0))).toFixed(2));
  const critChance = Math.min(0.85, def.critChance + (relic?.critBonus ?? 0));

  return { hp, atk, def: defStat, spd, critChance, relic };
}

export function getLevelUpCost(level: number) {
  return Math.round(80 + (level - 1) * 55 + Math.pow(level, 1.35) * 18);
}

export function getAscendCost(stars: number) {
  return 15 + (stars - 1) * 20;
}

export function getFloorDef(floorNum: number): FloorDefinition {
  const preset = FLOORS.find((f) => f.floor === floorNum);
  if (preset) return preset;
  // Endless Ascension scaling beyond Floor 8
  const scale = 1.15 + (floorNum - 8) * 0.24;
  return {
    floor: floorNum,
    title: `ENDLESS SPIRE ${floorNum}`,
    titleTh: `หอคอยนิรันดร์ ชั้น ${floorNum}`,
    waves: [
      {
        enemies: [
          { templateId: 'wraith', scale: scale * 1.45 },
          { templateId: floorNum % 2 === 0 ? 'sovereign' : 'sovereign_avatar', scale: scale * 0.85 },
          { templateId: 'acolyte', scale: scale * 1.4 },
        ],
      },
    ],
    rewardGold: 900 + (floorNum - 8) * 220,
    rewardShards: 45 + (floorNum - 8) * 10,
  };
}
