import React from 'react';
import { ArrowRight, Coins, Gem, RotateCcw, Shield, Sparkles } from 'lucide-react';
import { BattleSummary } from '../game/types';
import { sfx } from '../game/audio';

interface Props {
  summary: BattleSummary;
  onBackHub: () => void;
  onRetry: () => void;
  onNextFloor: () => void;
}

export const ResultModal: React.FC<Props> = ({
  summary,
  onBackHub,
  onRetry,
  onNextFloor,
}) => {
  const maxDmg = Math.max(1, ...summary.mvpList.map((m) => m.dmg));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06040D]/80 backdrop-blur-sm p-3">
      <div
        className={`glass-panel rounded-2xl p-4 sm:p-5 w-full max-w-lg flex flex-col items-center gap-3 border-2 ${
          summary.won ? 'border-[#F4D58D]/85' : 'border-[#E11D48]/80'
        }`}
      >
        <div className="text-center">
          <div
            className={`font-display font-black text-2xl sm:text-3xl tracking-wide ${
              summary.won ? 'text-[#F4D58D]' : 'text-[#FDA4AF]'
            }`}
          >
            {summary.won ? `✦ FLOOR ${summary.floor} CLEARED ✦` : 'DEFEATED'}
          </div>
          <p className="text-xs text-[#B8AECB]">
            {summary.won
              ? summary.firstClear
                ? 'พิชิตชั้นสำเร็จ! ปลดล็อกชั้นถัดไปในหอคอยแล้ว'
                : 'เคลียร์ชั้นสำเร็จอีกครั้ง รับรางวัลเพิ่มพลังให้ปาร์ตี้'
              : 'ลองอัปเกรดฮีโร่หรือสลับตำแหน่งหน้า-หลังแล้วลุยใหม่อีกครั้ง'}
          </p>
        </div>

        {/* Loot Row */}
        <div className="flex items-center justify-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B0715] border border-[#D4AF5F]/65 text-[#F4D58D] font-bold text-xs">
            <Coins className="w-4 h-4" /> +{summary.goldEarned} Gold
          </div>
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B0715] border border-[#45E3FF]/65 text-[#45E3FF] font-bold text-xs">
            <Gem className="w-4 h-4" /> +{summary.shardsEarned} Shards
          </div>
          {summary.relicUnlocked && (
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2B1F4C] border border-[#A855F7] text-[#E9D5FF] font-bold text-xs">
              <Sparkles className="w-4 h-4 text-[#F4D58D]" />
              {summary.relicUnlocked.nameTh} ({summary.relicUnlocked.descTh})
            </div>
          )}
        </div>

        {/* Damage MVP Meter */}
        <div className="w-full rounded-xl bg-[#0B0715]/90 border border-[#3E325F]/65 p-2.5 flex flex-col gap-1.5">
          <div className="text-[10px] font-bold text-[#9D93B8]">สรุปความเสียหาย (MVP)</div>
          {summary.mvpList.map((m, i) => (
            <div key={m.name} className="flex items-center gap-2">
              <img
                src={m.portrait}
                alt={m.name}
                className="w-6 h-6 rounded-md object-cover border"
                style={{ borderColor: m.accent }}
              />
              <span className="font-display text-[10px] font-bold text-[#F5F2FF] w-20 truncate">
                {i === 0 && '★ '}
                {m.name}
              </span>
              <div className="flex-1 h-2 rounded-full bg-[#161028] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.max(4, (m.dmg / maxDmg) * 100)}%`,
                    backgroundColor: m.accent,
                  }}
                />
              </div>
              <span className="text-[10px] font-bold text-[#B8AECB] w-14 text-right">
                {m.dmg.toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5 w-full mt-1">
          <button
            onClick={() => {
              sfx.click();
              onBackHub();
            }}
            className="flex-1 py-2 rounded-xl bg-[#1F1638] border border-[#9D93B8]/55 text-[#F5F2FF] font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Shield className="w-3.5 h-3.5" /> หน้าจัดทีม
          </button>
          {summary.won ? (
            <button
              onClick={() => {
                sfx.click();
                onNextFloor();
              }}
              className="gold-btn flex-1 py-2 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              ชั้นถัดไป <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={() => {
                sfx.click();
                onRetry();
              }}
              className="gold-btn flex-1 py-2 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> ลองอีกครั้ง
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
