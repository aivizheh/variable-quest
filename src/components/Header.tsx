import React from 'react';
import { Trophy, Volume2, VolumeX, Map, Zap, Coins, RotateCcw } from 'lucide-react';
import { sounds } from '../utils/audio';

interface HeaderProps {
  totalXP: number;
  totalCoins: number;
  unlockedBadgesCount: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenMap: () => void;
  onOpenAchievements: () => void;
  onResetProgress: () => void;
  currentLevelNumber?: number;
}

export const Header: React.FC<HeaderProps> = ({
  totalXP,
  totalCoins,
  unlockedBadgesCount,
  isMuted,
  onToggleMute,
  onOpenMap,
  onOpenAchievements,
  onResetProgress,
  currentLevelNumber
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#160d28]/95 backdrop-blur-md border-b border-[#3a1d5d] px-4 py-3 shadow-xl">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand Logo */}
        <div 
          onClick={() => { sounds.playClick(); onOpenMap(); }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#9d4edd] to-[#3a86ff] p-0.5 shadow-[0_0_15px_rgba(157,78,221,0.5)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0510] rounded-[10px] flex items-center justify-center font-mono font-bold text-3xl">
              🐍
            </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
              Variable Quest
            </h1>
            <p className="text-xs text-[#9d4edd] font-mono hidden sm:block">
              آموزش تعاملی متغیرهای پایتون
            </p>
          </div>
        </div>

        {/* Level Indicator if inside a level */}
        {currentLevelNumber && (
          <div className="hidden md:flex items-center gap-2 bg-[#1a102e] border border-[#3a1d5d] rounded-lg px-3 py-1.5 text-xs font-semibold text-[#3a86ff]">
            <span className="text-[#a29bfe]">مرحله</span>
            <span className="font-mono text-sm font-bold text-white bg-[#241739] px-2.5 py-0.5 rounded border border-[#3a1d5d]">
              {currentLevelNumber}
            </span>
          </div>
        )}

        {/* Player Metrics & Actions */}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
          {/* XP Badge */}
          <div className="flex items-center gap-1.5 bg-[#1a102e] border border-[#3a1d5d] text-[#a29bfe] px-3 py-1.5 rounded-lg text-xs font-semibold shadow-inner">
            <Zap className="w-4 h-4 text-[#3a86ff] fill-[#3a86ff]/20" />
            <span className="font-mono text-sm font-bold text-white">{totalXP}</span>
            <span className="text-[10px] text-[#7b2cbf]">XP</span>
          </div>

          {/* Coins Badge */}
          <div className="flex items-center gap-1.5 bg-[#1a102e] border border-[#3a1d5d] text-[#ffbe0b] px-3 py-1.5 rounded-lg text-xs font-semibold shadow-inner">
            <Coins className="w-4 h-4 text-[#ffbe0b] fill-[#ffbe0b]/20" />
            <span className="font-mono text-sm font-bold text-white">{totalCoins}</span>
            <span className="text-[10px] opacity-75">سکه</span>
          </div>

          {/* Achievements Trigger */}
          <button
            onClick={() => { sounds.playClick(); onOpenAchievements(); }}
            className="flex items-center gap-1.5 bg-[#241739] hover:bg-[#3a1d5d] text-[#a29bfe] hover:text-white border border-[#3a1d5d] px-3 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95"
            title="مدال‌ها و دستاوردها"
          >
            <Trophy className="w-4 h-4 text-[#ffbe0b]" />
            <span className="hidden sm:inline">دستاوردها</span>
            {unlockedBadgesCount > 0 && (
              <span className="bg-[#ffbe0b] text-[#0a0510] font-mono text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                {unlockedBadgesCount}
              </span>
            )}
          </button>

          {/* World Map Trigger */}
          <button
            onClick={() => { sounds.playClick(); onOpenMap(); }}
            className="flex items-center gap-1.5 bg-[#3a86ff] hover:bg-[#4361ee] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-[0_0_12px_rgba(58,134,255,0.4)] transition-all active:scale-95"
          >
            <Map className="w-4 h-4" />
            <span className="hidden sm:inline">نقشه بازی</span>
          </button>

          {/* Mute/Unmute */}
          <button
            onClick={() => { onToggleMute(); }}
            className="p-2 bg-[#1a102e] hover:bg-[#241739] text-[#a29bfe] rounded-lg border border-[#3a1d5d] transition-colors"
            title={isMuted ? 'فعال‌سازی صدا' : 'قطع صدا'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-[#ff006e]" /> : <Volume2 className="w-4 h-4 text-[#06d6a0]" />}
          </button>

          {/* Reset */}
          <button
            onClick={() => {
              if (window.confirm('آیا مطمئن هستید که می‌خواهید تمام پیشرفت بازی از ابتدا بازنشانی شود؟')) {
                sounds.playClick();
                onResetProgress();
              }
            }}
            className="p-2 bg-[#1a102e] hover:bg-rose-950/60 text-[#a29bfe] hover:text-rose-300 rounded-lg border border-[#3a1d5d] transition-colors"
            title="شروع مجدد از ابتدا"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
