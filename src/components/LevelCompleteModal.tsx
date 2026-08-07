import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Star, Trophy, ArrowRight, RotateCcw, Zap, Coins } from 'lucide-react';
import { sounds } from '../utils/audio';

interface LevelCompleteModalProps {
  levelTitle: string;
  earnedXP: number;
  earnedCoins: number;
  stars: number;
  onNextLevel?: () => void;
  onReplayLevel: () => void;
  onGoToMap: () => void;
  hasNextLevel: boolean;
}

export const LevelCompleteModal: React.FC<LevelCompleteModalProps> = ({
  levelTitle,
  earnedXP,
  earnedCoins,
  stars,
  onNextLevel,
  onReplayLevel,
  onGoToMap,
  hasNextLevel
}) => {
  useEffect(() => {
    sounds.playFanfare();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0510]/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-[#160d28] border-2 border-[#9d4edd] rounded-3xl w-full max-w-md p-6 flex flex-col items-center text-center gap-5 shadow-2xl relative neon-glow-purple">
        {/* Top Trophy Banner */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#ffbe0b] via-[#ffd166] to-[#ffbe0b] p-1 shadow-xl flex items-center justify-center text-4xl border-4 border-[#160d28]">
          🏆
        </div>

        <div>
          <span className="text-xs font-mono font-semibold text-[#3a86ff] bg-[#0a0510] px-3 py-1 rounded-full border border-[#3a1d5d]">
            مرحله با موفقیت کامل شد!
          </span>
          <h3 className="text-xl font-extrabold text-white mt-2">
            {levelTitle}
          </h3>
        </div>

        {/* Stars Earned */}
        <div className="flex gap-2">
          {[1, 2, 3].map((starIdx) => (
            <Star
              key={starIdx}
              className={`w-8 h-8 transition-transform duration-500 ${
                starIdx <= stars
                  ? 'text-[#ffbe0b] fill-[#ffbe0b] scale-110 drop-shadow-[0_0_10px_#ffbe0b]'
                  : 'text-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Rewards Earned Box */}
        <div className="w-full bg-[#0a0510] border border-[#3a1d5d] rounded-2xl p-4 flex justify-around">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1 text-[#3a86ff] font-mono font-bold text-lg">
              <Zap className="w-5 h-5 fill-[#3a86ff]/20" />
              <span>+{earnedXP}</span>
            </div>
            <span className="text-[#a29bfe] text-xs">پاداش XP</span>
          </div>

          <div className="w-px bg-[#3a1d5d]" />

          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1 text-[#ffbe0b] font-mono font-bold text-lg">
              <Coins className="w-5 h-5 fill-[#ffbe0b]/20" />
              <span>+{earnedCoins}</span>
            </div>
            <span className="text-[#a29bfe] text-xs">پاداش سکه</span>
          </div>
        </div>

        {/* Actions Footer */}
        <div className="w-full flex flex-col gap-2">
          {hasNextLevel && onNextLevel && (
            <button
              onClick={() => { sounds.playClick(); onNextLevel(); }}
              className="w-full bg-gradient-to-r from-[#9d4edd] to-[#3a86ff] hover:from-[#7b2cbf] hover:to-[#2563eb] text-white font-bold py-3 px-4 rounded-xl shadow-[0_0_20px_rgba(157,78,221,0.4)] transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>مرحله بعدی</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => { sounds.playClick(); onReplayLevel(); }}
              className="flex-1 bg-[#1a102e] hover:bg-[#241739] text-[#a29bfe] hover:text-white font-bold py-2.5 px-3 rounded-xl border border-[#3a1d5d] text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>تکرار مرحله</span>
            </button>

            <button
              onClick={() => { sounds.playClick(); onGoToMap(); }}
              className="flex-1 bg-[#1a102e] hover:bg-[#241739] text-[#a29bfe] hover:text-white font-bold py-2.5 px-3 rounded-xl border border-[#3a1d5d] text-xs transition-colors"
            >
              نقشه مرحله‌ها
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
