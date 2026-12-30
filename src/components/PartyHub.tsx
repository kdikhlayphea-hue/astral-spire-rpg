import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Coins,
  Gem,
  Shield,
  Sparkles,
  Star,
  Swords,
  Volume2,
  VolumeX,
  ArrowUpCircle,
} from 'lucide-react';
import {
  computeHeroStats,
  getAscendCost,
  getFloorDef,
  getLevelUpCost,
  HEROES,
  RELICS,
} from '../game/data';
import { sfx } from '../game/audio';
import { SaveState } from '../game/types';

interface Props {
  save: SaveState;
  onBackTitle: () => void;
  onToggleSound: () => void;
  onLevelUp: (heroId: string) => void;
  onAscend: (heroId: string) => void;
  onSwapRow: (heroId: string) => void;
  onEquipRelic: (heroId: string, relicId: string | null) => void;
  onSelectFloor: (floor: number) => void;
  onStartBattle: () => void;
}

export const PartyHub: React.FC<Props> = ({
  save,
  onBackTitle,
  onToggleSound,
  onLevelUp,
  onAscend,
  onSwapRow,
  onEquipRelic,
  onSelectFloor,
  onStartBattle,
}) => {
  const [selectedHeroId, setSelectedHeroId] = useState<string>(HEROES[0].id);

  const selectedDef = HEROES.find((h) => h.id === selectedHeroId) ?? HEROES[0];
  const selectedProg = save.heroes[selectedDef.id];
  const stats = computeHeroStats(selectedDef, selectedProg);
  const lvlCost = getLevelUpCost(selectedProg.level);
  const ascCost = getAscendCost(selectedProg.stars);
  const canLevel = save.gold >= lvlCost;
  const canAscend = selectedProg.stars < 5 && save.shards >= ascCost;

  const frontHeroes = HEROES.filter((h) => save.heroes[h.id].row === 'front');
  const backHeroes = HEROES.filter((h) => save.heroes[h.id].row === 'back');
  const floorDef = getFloorDef(save.selectedFloor);

  const totalPower = HEROES.reduce((acc, h) => {
    const st = computeHeroStats(h, save.heroes[h.id]);
    return acc + Math.round(st.hp * 0.4 + st.atk * 5 + st.def * 4);
  }, 0);

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden bg-[#0A0714]">
      <img
        src="./assets/bg_dungeon_battle.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-28 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0714]/92 via-[#0D0819]/82 to-[#07040E]/95 pointer-events-none" />

      {/* Top HUD Bar */}
      <header className="relative z-10 flex items-center justify-between px-4 py-2 border-b border-[#D4AF5F]/35 bg-[#0A0714]/85 safe-pad shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              sfx.click();
              onBackTitle();
            }}
            className="p-1.5 rounded-lg bg-[#1A1230] border border-[#D4AF5F]/40 text-[#F4D58D] active:scale-95 cursor-pointer"
            aria-label="Back to title"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="font-display font-bold text-sm text-[#F4D58D] leading-none">
              ASTRAL SPIRE
            </div>
            <div className="text-[10px] text-[#9D93B8]">
              พลังรวมปาร์ตี้ <span className="text-[#45E3FF] font-bold">{totalPower.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A0714] border border-[#D4AF5F]/50 text-xs font-bold text-[#F4D58D]">
            <Coins className="w-3.5 h-3.5 text-[#D4AF5F]" />
            <span>{save.gold.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A0714] border border-[#45E3FF]/50 text-xs font-bold text-[#45E3FF]">
            <Gem className="w-3.5 h-3.5 text-[#45E3FF]" />
            <span>{save.shards.toLocaleString()}</span>
          </div>
          <button
            onClick={onToggleSound}
            className="p-1.5 rounded-full bg-[#161028] border border-[#D4AF5F]/40 text-[#F4D58D] cursor-pointer"
            aria-label="Toggle audio"
          >
            {save.soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 opacity-60" />}
          </button>
        </div>
      </header>

      {/* Main 3-Column Landscape Grid */}
      <main className="relative z-10 flex-1 grid grid-cols-12 gap-2.5 p-2.5 min-h-0 overflow-hidden">
        {/* Left: Hero Roster (3 cols) */}
        <section className="col-span-3 glass-panel rounded-xl p-2 flex flex-col gap-1.5 min-h-0 overflow-y-auto">
          <div className="text-[11px] font-bold text-[#F4D58D] px-1 flex items-center justify-between">
            <span>ฮีโร่ในปาร์ตี้</span>
            <span className="text-[#9D93B8]">4/4</span>
          </div>
          {HEROES.map((h) => {
            const p = save.heroes[h.id];
            const active = h.id === selectedHeroId;
            return (
              <button
                key={h.id}
                onClick={() => {
                  sfx.click();
                  setSelectedHeroId(h.id);
                }}
                className={`flex items-center gap-2 p-1.5 rounded-lg border text-left transition active:scale-[0.98] cursor-pointer ${
                  active
                    ? 'bg-[#2B1F4C]/95 border-[#F4D58D] shadow-[0_0_12px_rgba(244,213,141,0.28)]'
                    : 'bg-[#110C20]/80 border-[#3E325F]/60 hover:border-[#D4AF5F]/50'
                }`}
              >
                <img
                  src={h.portrait}
                  alt={h.name}
                  className="w-10 h-10 rounded-lg object-cover border shrink-0"
                  style={{ borderColor: h.accent }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display font-bold text-[11px] text-[#F5F2FF] truncate">
                      {h.name}
                    </span>
                    <span className="text-[9px] text-[#F4D58D] font-bold shrink-0">
                      Lv.{p.level}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[9px] text-[#9D93B8]">
                    <span>{h.roleTh} · {p.row === 'front' ? 'หน้า' : 'หลัง'}</span>
                    <span className="text-[#F4D58D] tracking-tighter">
                      {'★'.repeat(p.stars)}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* Center: Formation Grid & Floor Selector (5 cols) */}
        <section className="col-span-5 glass-panel rounded-xl p-2.5 flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#45E3FF] flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              จัดทัพ (แตะฮีโร่เพื่อสลับแถว)
            </span>
            <span className="text-[9px] text-[#9D93B8]">
              แถวหน้ารับดาเมจก่อน
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 my-1 flex-1 items-center">
            {/* Backline */}
            <div className="flex flex-col gap-2">
              <div className="text-center font-display text-[10px] tracking-widest text-[#C4B5FD]">
                BACKLINE · หลัง
              </div>
              {backHeroes.map((h) => (
                <button
                  key={h.id}
                  onClick={() => {
                    sfx.click();
                    setSelectedHeroId(h.id);
                    onSwapRow(h.id);
                  }}
                  className="flex items-center gap-2 p-2 rounded-xl bg-[#1D1538]/90 border border-[#A855F7]/70 hover:border-[#F4D58D] active:scale-95 transition cursor-pointer"
                >
                  <img
                    src={h.portrait}
                    alt={h.name}
                    className="w-11 h-11 rounded-lg object-cover border border-[#A855F7]"
                  />
                  <div className="text-left min-w-0">
                    <div className="font-display text-[11px] font-bold text-[#F5F2FF] truncate">{h.name}</div>
                    <div className="text-[9px] text-[#C4B5FD]">{h.roleTh} · แตะไปหน้า →</div>
                  </div>
                </button>
              ))}
              {backHeroes.length === 0 && (
                <div className="h-14 rounded-xl border border-dashed border-[#A855F7]/35 flex items-center justify-center text-[10px] text-[#9D93B8]">
                  ว่าง
                </div>
              )}
            </div>

            {/* Frontline */}
            <div className="flex flex-col gap-2">
              <div className="text-center font-display text-[10px] tracking-widest text-[#45E3FF]">
                FRONTLINE · หน้า
              </div>
              {frontHeroes.map((h) => (
                <button
                  key={h.id}
                  onClick={() => {
                    sfx.click();
                    setSelectedHeroId(h.id);
                    onSwapRow(h.id);
                  }}
                  className="flex items-center gap-2 p-2 rounded-xl bg-[#131C33]/90 border border-[#45E3FF]/70 hover:border-[#F4D58D] active:scale-95 transition cursor-pointer"
                >
                  <img
                    src={h.portrait}
                    alt={h.name}
                    className="w-11 h-11 rounded-lg object-cover border border-[#45E3FF]"
                  />
                  <div className="text-left min-w-0">
                    <div className="font-display text-[11px] font-bold text-[#F5F2FF] truncate">{h.name}</div>
                    <div className="text-[9px] text-[#45E3FF]">{h.roleTh} · ← แตะไปหลัง</div>
                  </div>
                </button>
              ))}
              {frontHeroes.length === 0 && (
                <div className="h-14 rounded-xl border border-dashed border-[#45E3FF]/35 flex items-center justify-center text-[10px] text-[#9D93B8]">
                  ว่าง
                </div>
              )}
            </div>
          </div>

          {/* Floor Picker + Start CTA */}
          <div className="flex items-center gap-2 pt-2 border-t border-[#D4AF5F]/25">
            <div className="flex items-center gap-1 bg-[#0B0715] border border-[#D4AF5F]/40 rounded-lg px-1.5 py-1 flex-1 min-w-0">
              <button
                onClick={() => {
                  sfx.click();
                  onSelectFloor(Math.max(1, save.selectedFloor - 1));
                }}
                disabled={save.selectedFloor <= 1}
                className="p-1 text-[#F4D58D] disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex-1 text-center min-w-0">
                <div className="font-display font-bold text-[11px] text-[#F4D58D] truncate">
                  F{floorDef.floor} · {floorDef.title}
                </div>
                <div className="text-[9px] text-[#9D93B8] truncate">{floorDef.titleTh}</div>
              </div>
              <button
                onClick={() => {
                  sfx.click();
                  onSelectFloor(Math.min(save.highestFloor, save.selectedFloor + 1));
                }}
                disabled={save.selectedFloor >= save.highestFloor}
                className="p-1 text-[#F4D58D] disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => {
                sfx.click();
                onStartBattle();
              }}
              className="gold-btn px-4 py-2 rounded-lg font-display font-bold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Swords className="w-3.5 h-3.5" />
              เริ่มต่อสู้
            </button>
          </div>
        </section>

        {/* Right: Hero Upgrade & Relics (4 cols) */}
        <section className="col-span-4 glass-panel rounded-xl p-2.5 flex flex-col justify-between gap-2 min-h-0 overflow-y-auto">
          <div className="flex items-start gap-2.5">
            <img
              src={selectedDef.portrait}
              alt={selectedDef.name}
              className="w-14 h-14 rounded-xl object-cover border-2 shrink-0"
              style={{ borderColor: selectedDef.accent }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <h2 className="font-display font-bold text-sm text-[#F4D58D] truncate">
                  {selectedDef.name}
                </h2>
                <span className="text-[10px] text-[#F4D58D] font-bold">
                  {'★'.repeat(selectedProg.stars)}
                </span>
              </div>
              <div className="text-[10px] text-[#B8AECB]">
                {selectedDef.titleTh} · Lv.{selectedProg.level}
              </div>
              <div className="text-[9px] text-[#45E3FF] mt-0.5 leading-tight line-clamp-2">
                <Sparkles className="w-2.5 h-2.5 inline mr-0.5" />
                {selectedDef.ultName}: {selectedDef.ultDescTh}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 px-2.5 py-2 rounded-lg bg-[#0B0715]/90 border border-[#3E325F]/60 text-[10px]">
            <div className="flex justify-between">
              <span className="text-[#9D93B8]">HP</span>
              <span className="font-bold text-[#10B981]">{stats.hp.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9D93B8]">ATK</span>
              <span className="font-bold text-[#F5F2FF]">{stats.atk.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9D93B8]">DEF</span>
              <span className="font-bold text-[#45E3FF]">{stats.def}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9D93B8]">CRIT</span>
              <span className="font-bold text-[#F4D58D]">{Math.round(stats.critChance * 100)}%</span>
            </div>
          </div>

          {/* Relic selector */}
          <div className="flex flex-col gap-1">
            <div className="text-[9px] text-[#9D93B8] flex justify-between">
              <span>วัตถุโบราณ (Relic)</span>
              <span className="text-[#A855F7]">{save.unlockedRelics.length}/{RELICS.length} ปลดล็อก</span>
            </div>
            <div className="flex gap-1 overflow-x-auto pb-0.5">
              {save.unlockedRelics.length === 0 ? (
                <div className="w-full py-1.5 text-center text-[9px] text-[#9D93B8] rounded-md border border-dashed border-[#3E325F]">
                  เคลียร์ชั้น 2 เพื่อรับ Relic ชิ้นแรก
                </div>
              ) : (
                <>
                  <button
                    onClick={() => onEquipRelic(selectedDef.id, null)}
                    className={`px-2 py-1 rounded-md text-[9px] border shrink-0 cursor-pointer ${
                      !selectedProg.relicId
                        ? 'bg-[#2B1F4C] border-[#F4D58D] text-[#F5F2FF]'
                        : 'bg-[#0B0715] border-[#3E325F] text-[#9D93B8]'
                    }`}
                  >
                    ถอด
                  </button>
                  {save.unlockedRelics.map((rid) => {
                    const r = RELICS.find((x) => x.id === rid);
                    if (!r) return null;
                    const equipped = selectedProg.relicId === rid;
                    return (
                      <button
                        key={rid}
                        onClick={() => {
                          sfx.click();
                          onEquipRelic(selectedDef.id, rid);
                        }}
                        className={`px-2 py-1 rounded-md text-[9px] border shrink-0 cursor-pointer ${
                          equipped
                            ? 'bg-[#2B1F4C] border-[#F4D58D] text-[#F4D58D] font-bold'
                            : 'bg-[#0B0715] border-[#3E325F] text-[#D6CBEB]'
                        }`}
                        title={r.descTh}
                      >
                        {r.nameTh}
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          </div>

          {/* Upgrade Buttons */}
          <div className="flex flex-col gap-1.5">
            <button
              onClick={() => onLevelUp(selectedDef.id)}
              disabled={!canLevel}
              className="w-full py-1.5 px-3 rounded-lg bg-[#45E3FF]/18 border border-[#45E3FF]/80 text-[#45E3FF] font-bold text-[11px] flex items-center justify-between active:scale-[0.98] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <span className="flex items-center gap-1.5">
                <ArrowUpCircle className="w-3.5 h-3.5" />
                อัปเลเวล +1
              </span>
              <span className="flex items-center gap-1">
                <Coins className="w-3 h-3" /> {lvlCost}
              </span>
            </button>
            <button
              onClick={() => onAscend(selectedDef.id)}
              disabled={!canAscend}
              className="w-full py-1.5 px-3 rounded-lg bg-[#D4AF5F]/20 border border-[#F4D58D]/85 text-[#F4D58D] font-bold text-[11px] flex items-center justify-between active:scale-[0.98] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <span className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5" />
                {selectedProg.stars >= 5 ? 'ดาวสูงสุดแล้ว' : 'เลื่อนดาว (Ascend)'}
              </span>
              {selectedProg.stars < 5 && (
                <span className="flex items-center gap-1">
                  <Gem className="w-3 h-3" /> {ascCost}
                </span>
              )}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
