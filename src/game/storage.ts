import { HEROES } from './data';
import { HeroProgress, SaveState } from './types';

const STORAGE_KEY = 'astral_spire_save_v1';

export function createDefaultSave(): SaveState {
  const heroes: Record<string, HeroProgress> = {};
  let frontSlot = 0;
  let backSlot = 0;
  for (const h of HEROES) {
    const slotIndex = h.defaultRow === 'front' ? frontSlot++ : backSlot++;
    heroes[h.id] = {
      id: h.id,
      level: 1,
      stars: 1,
      row: h.defaultRow,
      slotIndex,
      relicId: null,
    };
  }
  return {
    gold: 260,
    shards: 20,
    highestFloor: 1,
    selectedFloor: 1,
    heroes,
    unlockedRelics: [],
    soundEnabled: true,
    autoUlt: true,
    battleSpeed: 1,
  };
}

export function loadSave(): SaveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const def = createDefaultSave();
    return {
      ...def,
      ...parsed,
      heroes: { ...def.heroes, ...(parsed.heroes ?? {}) },
      unlockedRelics: Array.isArray(parsed.unlockedRelics) ? parsed.unlockedRelics : [],
    };
  } catch {
    return createDefaultSave();
  }
}

export function persistSave(state: SaveState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors on restricted WebViews
  }
}
