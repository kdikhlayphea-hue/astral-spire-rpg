import React, { useEffect, useRef, useState } from 'react';
import { FastForward, Pause, Play, RotateCcw, Shield, Sparkles, Zap } from 'lucide-react';
import { computeHeroStats, ENEMIES, getFloorDef, HEROES, RELICS } from '../game/data';
import { sfx } from '../game/audio';
import {
  BattleSummary,
  BattleUnit,
  FloatingText,
  SaveState,
  SpellEffect,
} from '../game/types';

interface Props {
  save: SaveState;
  onToggleAuto: () => void;
  onToggleSpeed: () => void;
  onExitHub: () => void;
  onFinish: (summary: BattleSummary) => void;
}

function createAllies(save: SaveState): BattleUnit[] {
  return HEROES.map((def, idx) => {
    const prog = save.heroes[def.id];
    const st = computeHeroStats(def, prog);
    return {
      uid: `ally_${def.id}`,
      defId: def.id,
      name: def.name,
      nameTh: def.titleTh,
      side: 'ally',
      role: def.role,
      row: prog.row,
      slotIndex: prog.slotIndex ?? idx % 2,
      portrait: def.portrait,
      accent: def.accent,
      maxHp: st.hp,
      hp: st.hp,
      shield: 0,
      atk: st.atk,
      def: st.def,
      spd: st.spd,
      critChance: st.critChance,
      energy: 35,
      atkTimer: 0.45 + idx * 0.14,
      atkBuffTimer: 0,
      alive: true,
      level: prog.level,
      stars: prog.stars,
      damageDealt: 0,
      animState: 'idle',
      animNonce: 0,
      ultName: def.ultName,
    };
  });
}

function createWaveEnemies(floorNum: number, waveIdx: number): BattleUnit[] {
  const f = getFloorDef(floorNum);
  const wave = f.waves[waveIdx] ?? f.waves[0];
  return wave.enemies.map((spec, i) => {
    const t = ENEMIES[spec.templateId] ?? ENEMIES.wraith;
    const sc = spec.scale ?? 1;
    const hp = Math.round(t.hp * sc);
    return {
      uid: `enemy_${waveIdx}_${i}_${t.id}`,
      defId: t.id,
      name: t.name,
      nameTh: t.nameTh,
      side: 'enemy',
      row: i === 0 || t.isBoss ? 'front' : 'back',
      slotIndex: i,
      portrait: t.portrait,
      accent: t.accent,
      maxHp: hp,
      hp,
      shield: 0,
      atk: Math.round(t.atk * sc),
      def: Math.round(t.def * sc),
      spd: t.spd,
      critChance: t.isBoss ? 0.18 : 0.08,
      energy: 0,
      atkTimer: 0.75 + i * 0.25,
      atkBuffTimer: 0,
      isBoss: t.isBoss,
      alive: true,
      level: floorNum,
      stars: t.isBoss ? 3 : 1,
      damageDealt: 0,
      animState: 'idle',
      animNonce: 0,
    };
  });
}

export const BattleArena: React.FC<Props> = ({
  save,
  onToggleAuto,
  onToggleSpeed,
  onExitHub,
  onFinish,
}) => {
  const floorDef = getFloorDef(save.selectedFloor);
  const [waveIdx, setWaveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showStory, setShowStory] = useState(Boolean(floorDef.storyLineTh));
  const [shakeKey, setShakeKey] = useState(0);

  const unitsRef = useRef<BattleUnit[]>([
    ...createAllies(save),
    ...createWaveEnemies(save.selectedFloor, 0),
  ]);
  const [units, setUnits] = useState<BattleUnit[]>(unitsRef.current);
  const [floats, setFloats] = useState<FloatingText[]>([]);
  const [spells, setSpells] = useState<SpellEffect[]>([]);
  const floatIdRef = useRef(1);
  const finishedRef = useRef(false);
  const waveIdxRef = useRef(0);
  const autoRef = useRef(save.autoUlt);
  const speedRef = useRef(save.battleSpeed);
  const pausedRef = useRef(paused || showStory);

  useEffect(() => {
    autoRef.current = save.autoUlt;
  }, [save.autoUlt]);

  useEffect(() => {
    speedRef.current = save.battleSpeed;
  }, [save.battleSpeed]);

  useEffect(() => {
    pausedRef.current = paused || showStory;
  }, [paused, showStory]);

  function pushFloat(uid: string, text: string, color: string, isCrit = false, isHeal = false) {
    const id = floatIdRef.current++;
    const offsetX = Math.round((Math.random() - 0.5) * 44);
    setFloats((prev) => [...prev.slice(-14), { id, uid, text, color, isCrit, isHeal, offsetX }]);
    window.setTimeout(() => {
      setFloats((prev) => prev.filter((x) => x.id !== id));
    }, 900);
  }

  function pushSpell(side: 'ally' | 'enemy', color: string, label: string, targetUid?: string) {
    const id = floatIdRef.current++;
    setSpells((prev) => [...prev.slice(-6), { id, side, color, label, targetUid }]);
    window.setTimeout(() => {
      setSpells((prev) => prev.filter((x) => x.id !== id));
    }, 580);
  }

  function applyDamage(attacker: BattleUnit, target: BattleUnit, mult: number, forceCrit = false) {
    if (!target.alive) return 0;
    const isCrit = forceCrit || Math.random() < attacker.critChance;
    const atkEff = attacker.atk * (attacker.atkBuffTimer > 0 ? 1.25 : 1);
    const mitigation = 100 / (100 + target.def * 1.45);
    const variance = 0.92 + Math.random() * 0.16;
    const raw = atkEff * mult * mitigation * variance * (isCrit ? 1.65 : 1);
    const dmg = Math.max(8, Math.round(raw));

    let rem = dmg;
    if (target.shield > 0) {
      const absorbed = Math.min(target.shield, rem);
      target.shield -= absorbed;
      rem -= absorbed;
    }
    target.hp = Math.max(0, target.hp - rem);
    target.energy = Math.min(100, target.energy + 12);
    attacker.damageDealt += dmg;
    target.animState = 'hit';
    target.animNonce += 1;

    if (target.hp <= 0) {
      target.alive = false;
    }
    sfx.hit(isCrit);
    if (isCrit) {
      setShakeKey((k) => k + 1);
    }
    pushFloat(
      target.uid,
      isCrit ? `CRIT ${dmg}!` : `${dmg}`,
      isCrit ? '#F4D58D' : target.side === 'enemy' ? '#FFFFFF' : '#FDA4AF',
      isCrit
    );
    return dmg;
  }

  function castUltimate(caster: BattleUnit) {
    if (!caster.alive || caster.energy < 100 || finishedRef.current) return;
    const list = unitsRef.current;
    const allies = list.filter((u) => u.side === 'ally' && u.alive);
    const enemies = list.filter((u) => u.side === 'enemy' && u.alive);
    if (enemies.length === 0) return;

    caster.energy = 0;
    caster.animState = 'attack';
    caster.animNonce += 1;
    sfx.ultimate();
    setShakeKey((k) => k + 1);

    if (caster.defId === 'vaelor') {
      pushSpell('ally', '#45E3FF', 'AEGIS BASTION');
      sfx.shield();
      for (const a of allies) {
        const sh = Math.round(a.maxHp * 0.32);
        a.shield += sh;
        pushFloat(a.uid, `+${sh} โล่`, '#45E3FF', false, true);
      }
      const frontEnemy = enemies.find((e) => e.row === 'front') ?? enemies[0];
      applyDamage(caster, frontEnemy, 2.1, false);
    } else if (caster.defId === 'kael') {
      const weakest = [...enemies].sort((a, b) => a.hp - b.hp)[0];
      pushSpell('enemy', '#A855F7', 'VOID EXECUTION', weakest.uid);
      applyDamage(caster, weakest, 1.35, true);
      if (weakest.alive) applyDamage(caster, weakest, 1.35, true);
      if (weakest.alive) applyDamage(caster, weakest, 1.5, true);
    } else if (caster.defId === 'lyra') {
      pushSpell('enemy', '#818CF8', 'STARFALL CATACLYSM');
      for (const e of enemies) {
        applyDamage(caster, e, 2.35, false);
      }
    } else if (caster.defId === 'seraphine') {
      pushSpell('ally', '#F4D58D', 'SANCTUM GRACE');
      sfx.heal();
      for (const a of allies) {
        const healAmt = Math.round(caster.atk * 3.4);
        a.hp = Math.min(a.maxHp, a.hp + healAmt);
        a.atkBuffTimer = 6;
        pushFloat(a.uid, `+${healAmt}`, '#10B981', false, true);
      }
    }
    setUnits([...list]);
  }

  function triggerManualUlt(heroId: string) {
    const u = unitsRef.current.find((x) => x.side === 'ally' && x.defId === heroId);
    if (u && u.alive && u.energy >= 100) {
      castUltimate(u);
    }
  }

  function finishBattle(won: boolean) {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (won) sfx.victory();
    else sfx.defeat();

    const firstClear = won && floorDef.floor >= save.highestFloor;
    const relicUnlocked =
      won && floorDef.relicDropId && !save.unlockedRelics.includes(floorDef.relicDropId)
        ? RELICS.find((r) => r.id === floorDef.relicDropId) ?? null
        : null;

    const mvpList = unitsRef.current
      .filter((u) => u.side === 'ally')
      .map((u) => ({ name: u.name, portrait: u.portrait, accent: u.accent, dmg: u.damageDealt }))
      .sort((a, b) => b.dmg - a.dmg);

    const summary: BattleSummary = {
      won,
      floor: floorDef.floor,
      goldEarned: won ? floorDef.rewardGold : Math.round(floorDef.rewardGold * 0.25),
      shardsEarned: won ? floorDef.rewardShards : 4,
      relicUnlocked,
      mvpList,
      firstClear,
    };
    window.setTimeout(() => onFinish(summary), 420);
  }

  useEffect(() => {
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const rawDt = Math.min(0.1, (now - last) / 1000);
      last = now;

      if (!pausedRef.current && !finishedRef.current) {
        const dt = rawDt * speedRef.current;
        const list = unitsRef.current;
        let dirty = false;

        for (const u of list) {
          if (!u.alive) continue;
          if (u.atkBuffTimer > 0) {
            u.atkBuffTimer = Math.max(0, u.atkBuffTimer - dt);
          }
          if (u.side === 'ally' && autoRef.current && u.energy >= 100) {
            castUltimate(u);
            dirty = true;
            continue;
          }
          u.atkTimer -= dt;
          if (u.atkTimer <= 0) {
            u.atkTimer = 1 / u.spd;
            const oppSide = u.side === 'ally' ? 'enemy' : 'ally';
            const opps = list.filter((x) => x.side === oppSide && x.alive);
            if (opps.length > 0) {
              const front = opps.filter((x) => x.row === 'front');
              const pool = front.length > 0 ? front : opps;
              const target =
                u.role === 'assassin'
                  ? [...opps].sort((a, b) => a.hp - b.hp)[0]
                  : pool[Math.floor(Math.random() * pool.length)];

              u.animState = 'attack';
              u.animNonce += 1;
              u.energy = Math.min(100, u.energy + 22);
              applyDamage(u, target, u.isBoss ? 1.15 : 1.0);
              dirty = true;
            }
          }
        }

        const alliesAlive = list.some((u) => u.side === 'ally' && u.alive);
        const enemiesAlive = list.some((u) => u.side === 'enemy' && u.alive);

        if (!alliesAlive) {
          setUnits([...list]);
          finishBattle(false);
          return;
        }
        if (!enemiesAlive) {
          const nextWave = waveIdxRef.current + 1;
          if (nextWave < floorDef.waves.length) {
            waveIdxRef.current = nextWave;
            setWaveIdx(nextWave);
            const survivingAllies = list.filter((u) => u.side === 'ally');
            for (const a of survivingAllies) {
              if (a.alive) {
                a.hp = Math.min(a.maxHp, a.hp + Math.round(a.maxHp * 0.22));
                pushFloat(a.uid, 'WAVE HEAL', '#10B981', false, true);
              }
            }
            unitsRef.current = [...survivingAllies, ...createWaveEnemies(floorDef.floor, nextWave)];
            setUnits([...unitsRef.current]);
            dirty = false;
          } else {
            setUnits([...list]);
            finishBattle(true);
            return;
          }
        }
        if (dirty) {
          setUnits([...list]);
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const allies = units.filter((u) => u.side === 'ally');
  const allyBack = allies.filter((u) => u.row === 'back');
  const allyFront = allies.filter((u) => u.row === 'front');
  const enemies = units.filter((u) => u.side === 'enemy');
  const boss = enemies.find((e) => e.isBoss && e.alive);

  const renderUnitToken = (u: BattleUnit) => {
    const uFloats = floats.filter((f) => f.uid === u.uid);
    const animClass =
      !u.alive
        ? 'opacity-25 grayscale scale-90'
        : u.animState === 'attack'
        ? u.side === 'ally'
          ? 'anim-lunge-right'
          : 'anim-lunge-left'
        : u.animState === 'hit'
        ? 'anim-hit'
        : 'anim-idle';

    const hpPct = Math.max(0, Math.min(100, (u.hp / u.maxHp) * 100));
    const shPct = Math.max(0, Math.min(100, (u.shield / u.maxHp) * 100));
    const sizeCls = u.isBoss ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-14 h-14 sm:w-16 sm:h-16';

    return (
      <div
        key={u.uid}
        className="relative flex flex-col items-center"
      >
        {/* HP & Shield bar above head */}
        <div className={`${u.isBoss ? 'w-24' : 'w-16'} mb-1`}>
          <div className="relative h-1.5 rounded-full bg-[#07040E] border border-black/80 overflow-hidden">
            <div
              className="h-full transition-all duration-150"
              style={{
                width: `${hpPct}%`,
                background:
                  u.side === 'ally'
                    ? 'linear-gradient(90deg, #10B981, #34D399)'
                    : 'linear-gradient(90deg, #E11D48, #FB7185)',
              }}
            />
            {shPct > 0 && (
              <div
                className="absolute top-0 left-0 h-full bg-[#45E3FF]/80"
                style={{ width: `${shPct}%` }}
              />
            )}
          </div>
          {u.atkBuffTimer > 0 && (
            <div className="text-center text-[8px] font-bold text-[#F4D58D] leading-none mt-0.5">
              ATK↑
            </div>
          )}
        </div>

        {/* Animated Portrait Medallion */}
        <div
          key={`${u.uid}-${u.animNonce}`}
          className={`${sizeCls} relative rounded-2xl overflow-hidden border-2 shadow-lg transition-opacity ${animClass}`}
          style={{
            borderColor: u.alive ? u.accent : '#3E325F',
            boxShadow: u.alive ? `0 0 18px ${u.accent}55` : 'none',
          }}
        >
          <img src={u.portrait} alt={u.name} className="w-full h-full object-cover" />
          {u.isBoss && (
            <span className="absolute bottom-0 inset-x-0 bg-[#E11D48]/85 text-[8px] font-display font-bold text-center text-white tracking-wider">
              BOSS
            </span>
          )}
        </div>

        {/* Floating Damage / Heal Texts */}
        {uFloats.map((fl) => (
          <div
            key={fl.id}
            className={`absolute -top-3 pointer-events-none whitespace-nowrap font-display font-black anim-dmg z-30 ${
              fl.isCrit ? 'text-lg' : fl.isHeal ? 'text-xs' : 'text-sm'
            }`}
            style={{
              left: `calc(50% + ${fl.offsetX ?? 0}px)`,
              color: fl.color,
              textShadow: '0 2px 8px rgba(0,0,0,0.95)',
            }}
          >
            {fl.text}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div
      key={shakeKey > 0 ? undefined : 'battle'}
      className={`relative w-full h-full flex flex-col overflow-hidden bg-[#0A0714] ${
        shakeKey > 0 ? '' : ''
      }`}
    >
      {/* Battleground Layer */}
      <div
        key={`shake-${shakeKey}`}
        className={`relative flex-1 flex flex-col overflow-hidden ${shakeKey > 0 ? 'anim-shake' : ''}`}
      >
        <img
          src="./assets/bg_dungeon_battle.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0714]/70 via-transparent to-[#0A0714]/88 pointer-events-none" />

        {/* Spell VFX Burst Overlays */}
        {spells.map((sp) => (
          <div
            key={sp.id}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          >
            <div
              className="absolute w-64 h-64 rounded-full anim-spell"
              style={{
                left: sp.side === 'ally' ? '30%' : '70%',
                top: '52%',
                background: `radial-gradient(circle, ${sp.color}AA 0%, ${sp.color}00 70%)`,
              }}
            />
            <div
              className="absolute top-16 px-4 py-1 rounded-full bg-[#0A0714]/85 border font-display font-black text-sm tracking-widest shadow-2xl"
              style={{ borderColor: sp.color, color: sp.color }}
            >
              ✦ {sp.label} ✦
            </div>
          </div>
        ))}

        {/* Top Battle HUD Bar */}
        <header className="relative z-20 flex items-center justify-between px-4 py-1.5 bg-[#0A0714]/80 border-b border-[#D4AF5F]/30 safe-pad shrink-0">
          <div>
            <div className="font-display font-bold text-xs text-[#F4D58D] tracking-wide">
              FLOOR {floorDef.floor} · {floorDef.title}
            </div>
            <div className="text-[10px] text-[#B8AECB]">
              เวฟ {waveIdx + 1}/{floorDef.waves.length} · {floorDef.titleTh}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                sfx.click();
                onToggleAuto();
              }}
              className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
                save.autoUlt
                  ? 'bg-[#10B981]/20 border-[#10B981] text-[#34D399]'
                  : 'bg-[#161028]/90 border-[#9D93B8]/50 text-[#9D93B8]'
              }`}
            >
              <Zap className="w-3 h-3" />
              AUTO: {save.autoUlt ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => {
                sfx.click();
                onToggleSpeed();
              }}
              className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
                save.battleSpeed === 2
                  ? 'bg-[#45E3FF]/20 border-[#45E3FF] text-[#45E3FF]'
                  : 'bg-[#161028]/90 border-[#9D93B8]/50 text-[#D6CBEB]'
              }`}
            >
              <FastForward className="w-3 h-3" />
              {save.battleSpeed}x
            </button>
            <button
              onClick={() => {
                sfx.click();
                setPaused((p) => !p);
              }}
              className="p-1.5 rounded-lg bg-[#161028]/90 border border-[#D4AF5F]/45 text-[#F4D58D] cursor-pointer"
              aria-label="Pause"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </header>

        {/* Boss HP Banner */}
        {boss && (
          <div className="relative z-10 mx-auto mt-1.5 flex flex-col items-center w-64 sm:w-80">
            <div className="w-full flex justify-between text-[9px] font-display font-bold text-[#FDA4AF] mb-0.5 px-1">
              <span>{boss.name}</span>
              <span>
                {boss.hp.toLocaleString()} / {boss.maxHp.toLocaleString()}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#0A0714] border border-[#E11D48]/80 overflow-hidden shadow-[0_0_12px_rgba(225,29,72,0.5)]">
              <div
                className="h-full bg-gradient-to-r from-[#BE123C] via-[#E11D48] to-[#FB7185] transition-all duration-150"
                style={{ width: `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Battle Arena Stage: Allies (Left) vs Enemies (Right) */}
        <div className="relative z-10 flex-1 flex items-center justify-between px-6 sm:px-14 pb-2">
          {/* Allies */}
          <div className="flex items-center gap-4 sm:gap-8">
            <div className="flex flex-col gap-3">
              {allyBack.map(renderUnitToken)}
            </div>
            <div className="flex flex-col gap-3">
              {allyFront.map(renderUnitToken)}
            </div>
          </div>

          {/* Center VS rune indicator */}
          <div className="hidden sm:flex items-center justify-center opacity-40 pointer-events-none">
            <div className="w-12 h-12 rounded-full border border-[#D4AF5F]/50 flex items-center justify-center font-display text-xs text-[#F4D58D]">
              VS
            </div>
          </div>

          {/* Enemies */}
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-end max-w-[44%]">
            {enemies.map(renderUnitToken)}
          </div>
        </div>
      </div>

      {/* Bottom Dock: 4 Hero Ultimate Skill Cards */}
      <footer className="relative z-20 flex items-center justify-center gap-2 sm:gap-3 px-3 py-2 bg-[#0B0715]/95 border-t border-[#D4AF5F]/40 safe-pad shrink-0">
        {HEROES.map((def) => {
          const u = allies.find((a) => a.defId === def.id);
          if (!u) return null;
          const hpPct = Math.max(0, Math.min(100, (u.hp / u.maxHp) * 100));
          const ready = u.alive && u.energy >= 100;
          return (
            <button
              key={def.id}
              onClick={() => triggerManualUlt(def.id)}
              disabled={!ready}
              className={`relative w-36 sm:w-44 p-1.5 rounded-xl border text-left transition cursor-pointer disabled:cursor-default ${
                !u.alive
                  ? 'bg-[#120C20]/60 border-[#3E325F]/50 opacity-45 grayscale'
                  : ready
                  ? 'bg-[#251A44] border-[#F4D58D] anim-ult-ready active:scale-95'
                  : 'bg-[#161028]/92 border-[#D4AF5F]/45'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <img
                  src={u.portrait}
                  alt={u.name}
                  className="w-9 h-9 rounded-lg object-cover border shrink-0"
                  style={{ borderColor: ready ? '#F4D58D' : u.accent }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-[10px] text-[#F5F2FF] truncate">
                      {u.name}
                    </span>
                    <span className="text-[8px] text-[#9D93B8]">Lv.{u.level}</span>
                  </div>
                  <div className="text-[9px] text-[#B8AECB] truncate">
                    {ready ? (
                      <span className="text-[#F4D58D] font-bold flex items-center gap-0.5">
                        <Sparkles className="w-2.5 h-2.5" /> แตะใช้อัลติ!
                      </span>
                    ) : (
                      <span>{u.nameTh}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* HP Bar */}
              <div className="h-1.5 rounded-full bg-[#07040E] overflow-hidden mb-1">
                <div
                  className="h-full bg-[#10B981] transition-all duration-150"
                  style={{ width: `${hpPct}%` }}
                />
              </div>

              {/* Energy Bar */}
              <div className="h-1 rounded-full bg-[#07040E] overflow-hidden">
                <div
                  className="h-full transition-all duration-150"
                  style={{
                    width: `${u.energy}%`,
                    background: ready
                      ? 'linear-gradient(90deg, #45E3FF, #F4D58D)'
                      : '#45E3FF',
                  }}
                />
              </div>
              {u.shield > 0 && (
                <Shield className="absolute top-1 right-1 w-3 h-3 text-[#45E3FF]" />
              )}
            </button>
          );
        })}
      </footer>

      {/* Story Dialogue Intro Overlay */}
      {showStory && floorDef.storyLineTh && (
        <div
          onClick={() => {
            sfx.click();
            setShowStory(false);
          }}
          className="absolute inset-0 z-40 flex items-end justify-center p-5 bg-[#07040E]/55 cursor-pointer"
        >
          <div className="glass-panel rounded-2xl p-4 max-w-2xl w-full border-[#F4D58D]/70 flex items-center justify-between gap-4">
            <div>
              <div className="font-display font-bold text-xs text-[#F4D58D] tracking-wider mb-1">
                ✦ {floorDef.storySpeaker ?? 'CHRONICLE'} · FLOOR {floorDef.floor}
              </div>
              <p className="text-sm text-[#F5F2FF] leading-relaxed">{floorDef.storyLineTh}</p>
            </div>
            <span className="gold-btn px-3 py-1.5 rounded-lg text-xs font-bold shrink-0">
              เริ่มสู้ ▶
            </span>
          </div>
        </div>
      )}

      {/* Pause Overlay */}
      {paused && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-[#07040E]/75 backdrop-blur-sm">
          <div className="glass-panel rounded-2xl p-5 flex flex-col items-center gap-3 w-72">
            <h3 className="font-display font-bold text-xl text-[#F4D58D]">PAUSED</h3>
            <button
              onClick={() => {
                sfx.click();
                setPaused(false);
              }}
              className="gold-btn w-full py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" /> เล่นต่อ
            </button>
            <button
              onClick={() => {
                sfx.click();
                onExitHub();
              }}
              className="w-full py-2 rounded-lg bg-[#1F1638] border border-[#9D93B8]/50 text-[#F5F2FF] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> กลับหน้าจัดทีม
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
