import React, { useState } from 'react';
import { Volume2, VolumeX, Swords, Sparkles, Shield, Image as ImageIcon, X } from 'lucide-react';
import { sfx, unlockAudio } from '../game/audio';

interface Props {
  highestFloor: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onEnter: () => void;
  onQuickBattle: () => void;
}

export const TitleScreen: React.FC<Props> = ({
  highestFloor,
  soundEnabled,
  onToggleSound,
  onEnter,
  onQuickBattle,
}) => {
  const [showCoverModal, setShowCoverModal] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-[#07040E]">
      {/* Clean textless key art background so HTML title never overlaps baked-in typography */}
      <img
        src="./assets/cover_astral_spire.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-85 scale-105"
      />
      {/* Cinematic radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(168,85,247,0.14) 0%, rgba(10,7,20,0.62) 64%, rgba(5,3,10,0.92) 100%)',
        }}
      />

      {/* Spinning rune circle */}
      <div className="absolute w-[340px] h-[340px] rounded-full border border-[#D4AF5F]/22 anim-spin-slow pointer-events-none" />
      <div className="absolute w-[280px] h-[280px] rounded-full border border-dashed border-[#45E3FF]/20 pointer-events-none" />

      {/* Top Controls */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between safe-pad z-10">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0714]/78 border border-[#D4AF5F]/45 text-[11px] text-[#F4D58D]">
          <Sparkles className="w-3.5 h-3.5 text-[#45E3FF]" />
          <span className="font-display tracking-wider">FLOOR {highestFloor}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              unlockAudio();
              sfx.click();
              setShowCoverModal(true);
            }}
            className="px-2.5 py-1 rounded-full bg-[#0A0714]/82 border border-[#D4AF5F]/45 text-[10px] font-semibold text-[#F4D58D] flex items-center gap-1 hover:border-[#F4D58D] active:scale-95 cursor-pointer"
          >
            <ImageIcon className="w-3 h-3 text-[#45E3FF]" />
            <span>ปกเกม (Canva)</span>
          </button>
          <span className="hidden sm:inline px-2.5 py-1 rounded-full bg-[#0A0714]/75 border border-[#45E3FF]/35 text-[10px] font-semibold text-[#45E3FF]">
            LANDSCAPE · v1.0
          </span>
          <button
            onClick={() => {
              unlockAudio();
              onToggleSound();
            }}
            className="p-2 rounded-full bg-[#0A0714]/80 border border-[#D4AF5F]/45 text-[#F4D58D] active:scale-95 cursor-pointer"
            aria-label="Toggle sound"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-60" />}
          </button>
        </div>
      </div>

      {/* Main Center Emblem */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 gap-2 max-w-2xl">
        <div className="flex items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-[#45E3FF] font-semibold drop-shadow">
          <span>CURSED TOWER</span>
          <span>✦</span>
          <span>PARTY AUTO-BATTLER</span>
        </div>

        <h1 className="font-display font-black text-5xl sm:text-6xl tracking-[0.08em] text-transparent bg-clip-text bg-gradient-to-b from-[#FFF3C4] via-[#F4D58D] to-[#B5822E] drop-shadow-[0_6px_28px_rgba(168,85,247,0.65)] leading-tight">
          ASTRAL SPIRE
        </h1>

        <p className="text-xs sm:text-sm text-[#EDE5FA] drop-shadow max-w-md">
          หอคอยต้องคำสาป · จัดทีม 4 ฮีโร่ อัปเกรดสกิล และพิชิตราชันย์แห่งดวงดาว
        </p>

        <div className="flex items-center gap-3 mt-3">
          <button
            onClick={() => {
              unlockAudio();
              sfx.click();
              onEnter();
            }}
            className="gold-btn px-7 py-2.5 rounded-xl font-display font-bold text-sm sm:text-base tracking-wider flex items-center gap-2 cursor-pointer"
          >
            <Shield className="w-4 h-4" />
            จัดทีม & เข้าหอคอย
          </button>

          <button
            onClick={() => {
              unlockAudio();
              sfx.click();
              onQuickBattle();
            }}
            className="px-5 py-2.5 rounded-xl bg-[#1A1230]/92 border border-[#45E3FF]/65 text-[#45E3FF] font-bold text-sm flex items-center gap-2 hover:bg-[#231942] active:scale-95 transition cursor-pointer"
          >
            <Swords className="w-4 h-4" />
            ลุยชั้น {highestFloor} ทันที
          </button>
        </div>

        <span className="mt-2 text-[10px] text-[#CFC4E3]/85 drop-shadow">
          บันทึกความก้าวหน้าอัตโนมัติในเครื่อง · เล่นได้แม้ไม่มีอินเทอร์เน็ต
        </span>
      </div>

      {/* Bottom Gold Filigree Bar */}
      <div className="absolute bottom-3 left-6 right-6 flex items-center justify-between opacity-65 pointer-events-none">
        <div className="h-[1px] w-36 bg-gradient-to-r from-[#D4AF5F] to-transparent" />
        <span className="text-[9px] font-display tracking-[0.22em] text-[#D4AF5F]">
          ASCEND THE ABYSS
        </span>
        <div className="h-[1px] w-36 bg-gradient-to-l from-[#D4AF5F] to-transparent" />
      </div>

      {/* Canva Cover Art Preview Modal */}
      {showCoverModal && (
        <div
          onClick={() => setShowCoverModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06040D]/88 backdrop-blur-sm p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden border-2 border-[#F4D58D]/80 shadow-2xl bg-[#0A0714]"
          >
            <img
              src="./assets/canva_cover.png"
              alt="Astral Spire Official Canva Cover"
              className="w-full h-auto block"
            />
            <button
              onClick={() => setShowCoverModal(false)}
              className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-[#0A0714]/85 border border-[#F4D58D]/65 text-[#F4D58D] cursor-pointer"
              aria-label="Close cover preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
