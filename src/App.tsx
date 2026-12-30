import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { TitleScreen } from './components/TitleScreen';
import { PartyHub } from './components/PartyHub';
import { BattleArena } from './components/BattleArena';
import { ResultModal } from './components/ResultModal';
import { getAscendCost, getLevelUpCost } from './game/data';
import { loadSave, persistSave } from './game/storage';
import { setSoundEnabled, sfx } from './game/audio';
import { BattleSummary, SaveState, ScreenMode } from './game/types';

export function App() {
  const [save, setSave] = useState<SaveState>(() => loadSave());
  const [screen, setScreen] = useState<ScreenMode>('title');
  const [battleKey, setBattleKey] = useState(1);
  const [summary, setSummary] = useState<BattleSummary | null>(null);

  useEffect(() => {
    setSoundEnabled(save.soundEnabled);
    persistSave(save);
  }, [save]);

  const handleToggleSound = () => {
    setSave((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleLevelUp = (heroId: string) => {
    setSave((prev) => {
      const prog = prev.heroes[heroId];
      if (!prog) return prev;
      const cost = getLevelUpCost(prog.level);
      if (prev.gold < cost) return prev;
      sfx.upgrade();
      return {
        ...prev,
        gold: prev.gold - cost,
        heroes: {
          ...prev.heroes,
          [heroId]: { ...prog, level: prog.level + 1 },
        },
      };
    });
  };

  const handleAscend = (heroId: string) => {
    setSave((prev) => {
      const prog = prev.heroes[heroId];
      if (!prog || prog.stars >= 5) return prev;
      const cost = getAscendCost(prog.stars);
      if (prev.shards < cost) return prev;
      sfx.upgrade();
      return {
        ...prev,
        shards: prev.shards - cost,
        heroes: {
          ...prev.heroes,
          [heroId]: { ...prog, stars: prog.stars + 1 },
        },
      };
    });
  };

  const handleSwapRow = (heroId: string) => {
    setSave((prev) => {
      const prog = prev.heroes[heroId];
      if (!prog) return prev;
      return {
        ...prev,
        heroes: {
          ...prev.heroes,
          [heroId]: { ...prog, row: prog.row === 'front' ? 'back' : 'front' },
        },
      };
    });
  };

  const handleEquipRelic = (heroId: string, relicId: string | null) => {
    setSave((prev) => {
      const updated = { ...prev.heroes };
      // Unequip from another hero if already worn
      if (relicId) {
        for (const k of Object.keys(updated)) {
          if (updated[k].relicId === relicId) {
            updated[k] = { ...updated[k], relicId: null };
          }
        }
      }
      updated[heroId] = { ...updated[heroId], relicId };
      return { ...prev, heroes: updated };
    });
  };

  const handleStartBattle = () => {
    setSummary(null);
    setBattleKey((k) => k + 1);
    setScreen('battle');
  };

  const handleBattleFinish = (res: BattleSummary) => {
    setSummary(res);
    setSave((prev) => {
      const nextHighest = res.won ? Math.max(prev.highestFloor, res.floor + 1) : prev.highestFloor;
      const nextRelics =
        res.relicUnlocked && !prev.unlockedRelics.includes(res.relicUnlocked.id)
          ? [...prev.unlockedRelics, res.relicUnlocked.id]
          : prev.unlockedRelics;
      return {
        ...prev,
        gold: prev.gold + res.goldEarned,
        shards: prev.shards + res.shardsEarned,
        highestFloor: nextHighest,
        unlockedRelics: nextRelics,
      };
    });
  };

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-[#0A0714]">
      {screen === 'title' && (
        <TitleScreen
          highestFloor={save.highestFloor}
          soundEnabled={save.soundEnabled}
          onToggleSound={handleToggleSound}
          onEnter={() => setScreen('hub')}
          onQuickBattle={() => {
            setSave((prev) => ({ ...prev, selectedFloor: prev.highestFloor }));
            handleStartBattle();
          }}
        />
      )}

      {screen === 'hub' && (
        <PartyHub
          save={save}
          onBackTitle={() => setScreen('title')}
          onToggleSound={handleToggleSound}
          onLevelUp={handleLevelUp}
          onAscend={handleAscend}
          onSwapRow={handleSwapRow}
          onEquipRelic={handleEquipRelic}
          onSelectFloor={(f) => setSave((prev) => ({ ...prev, selectedFloor: f }))}
          onStartBattle={handleStartBattle}
        />
      )}

      {screen === 'battle' && (
        <BattleArena
          key={battleKey}
          save={save}
          onToggleAuto={() => setSave((prev) => ({ ...prev, autoUlt: !prev.autoUlt }))}
          onToggleSpeed={() =>
            setSave((prev) => ({ ...prev, battleSpeed: prev.battleSpeed === 1 ? 2 : 1 }))
          }
          onExitHub={() => {
            setSummary(null);
            setScreen('hub');
          }}
          onFinish={handleBattleFinish}
        />
      )}

      {summary && (
        <ResultModal
          summary={summary}
          onBackHub={() => {
            setSummary(null);
            setScreen('hub');
          }}
          onRetry={handleStartBattle}
          onNextFloor={() => {
            const nextFloor = summary.floor + 1;
            setSave((prev) => ({
              ...prev,
              selectedFloor: Math.min(prev.highestFloor, nextFloor),
            }));
            handleStartBattle();
          }}
        />
      )}

      {/* Portrait Mobile Orientation Guard */}
      <div className="portrait-guard fixed inset-0 z-[100] flex-col items-center justify-center bg-[#07040E]/96 text-center px-8 gap-4">
        <div className="w-16 h-16 rounded-2xl border-2 border-[#D4AF5F] flex items-center justify-center text-[#F4D58D] anim-float">
          <RotateCcw className="w-8 h-8" />
        </div>
        <h2 className="font-display font-bold text-xl text-[#F4D58D]">ASTRAL SPIRE</h2>
        <p className="text-sm text-[#D6CBEB]">
          กรุณาหมุนโทรศัพท์เป็น <strong className="text-[#45E3FF]">แนวนอน (Landscape)</strong>
          <br />
          เพื่อประสบการณ์การเล่นที่ดีที่สุด
        </p>
      </div>
    </div>
  );
}

export default App;
