export type HeroRole = 'tank' | 'assassin' | 'mage' | 'cleric';
export type FormationRow = 'front' | 'back';

export interface HeroDefinition {
  id: string;
  name: string;
  titleTh: string;
  role: HeroRole;
  roleTh: string;
  defaultRow: FormationRow;
  portrait: string;
  accent: string;
  ultName: string;
  ultDescTh: string;
  baseHp: number;
  baseAtk: number;
  baseDef: number;
  baseSpd: number; // attacks per second
  critChance: number;
}

export interface HeroProgress {
  id: string;
  level: number;
  stars: number; // 1..5
  row: FormationRow;
  slotIndex: number; // 0 or 1 within row
  relicId: string | null;
}

export interface RelicDefinition {
  id: string;
  name: string;
  nameTh: string;
  descTh: string;
  accent: string;
  hpBonusPct?: number;
  atkBonusPct?: number;
  defBonusPct?: number;
  spdBonusPct?: number;
  critBonus?: number;
}

export interface EnemyTemplate {
  id: string;
  name: string;
  nameTh: string;
  portrait: string;
  accent: string;
  hp: number;
  atk: number;
  def: number;
  spd: number;
  isBoss?: boolean;
}

export interface FloorDefinition {
  floor: number;
  title: string;
  titleTh: string;
  storySpeaker?: string;
  storyLineTh?: string;
  waves: {
    enemies: { templateId: string; scale?: number }[];
  }[];
  rewardGold: number;
  rewardShards: number;
  relicDropId?: string;
}

export interface BattleUnit {
  uid: string;
  defId: string;
  name: string;
  nameTh: string;
  side: 'ally' | 'enemy';
  role?: HeroRole;
  row: FormationRow;
  slotIndex: number;
  portrait: string;
  accent: string;
  maxHp: number;
  hp: number;
  shield: number;
  atk: number;
  def: number;
  spd: number;
  critChance: number;
  energy: number; // 0..100
  atkTimer: number; // seconds until next attack
  atkBuffTimer: number;
  isBoss?: boolean;
  alive: boolean;
  level: number;
  stars: number;
  damageDealt: number;
  animState: 'idle' | 'attack' | 'hit';
  animNonce: number;
  ultName?: string;
}

export interface FloatingText {
  id: number;
  uid: string;
  text: string;
  color: string;
  isCrit?: boolean;
  isHeal?: boolean;
  offsetX?: number;
}

export interface SpellEffect {
  id: number;
  side: 'ally' | 'enemy';
  color: string;
  label: string;
  targetUid?: string;
}

export interface SaveState {
  gold: number;
  shards: number;
  highestFloor: number;
  selectedFloor: number;
  heroes: Record<string, HeroProgress>;
  unlockedRelics: string[];
  soundEnabled: boolean;
  autoUlt: boolean;
  battleSpeed: 1 | 2;
}

export type ScreenMode = 'title' | 'hub' | 'battle';

export interface BattleSummary {
  won: boolean;
  floor: number;
  goldEarned: number;
  shardsEarned: number;
  relicUnlocked: RelicDefinition | null;
  mvpList: { name: string; portrait: string; accent: string; dmg: number }[];
  firstClear: boolean;
}
