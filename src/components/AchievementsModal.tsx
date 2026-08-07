import React from 'react';
import { Achievement } from '../types';
import { Trophy, X, CheckCircle2, Lock } from 'lucide-react';
import { sounds } from '../utils/audio';

interface AchievementsModalProps {
  achievements: Achievement[];
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  achievements,
  onClose
}) => {
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0510]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#160d28] border border-[#3a1d5d] rounded-2xl w-full max-w-xl p-6 flex flex-col gap-5 shadow-2xl relative max-h-[85vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => { sounds.playClick(); onClose(); }}
          className="absolute top-4 left-4 text-[#a29bfe] hover:text-white p-1 rounded-lg bg-[#1a102e]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-[#3a1d5d] pb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#ffbe0b]/20 border border-[#ffbe0b]/40 flex items-center justify-center text-[#ffbe0b] text-2xl shadow-lg">
            🏆
          </div>
          <div>
            <h3 className="font-bold text-white text-lg">
              دستاوردها و مدال‌ها
            </h3>
            <p className="text-xs text-[#a29bfe]">
              با پیشرفت در بازی مدال‌های افتخار پایتون را آزاد کنید ({unlockedCount} از {achievements.length})
            </p>
          </div>
        </div>

        {/* Achievements List Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {achievements.map((a) => (
            <div
              key={a.id}
              className={`p-3.5 rounded-xl border flex items-start gap-3 transition-all ${
                a.unlocked
                  ? 'bg-gradient-to-br from-[#ffbe0b]/15 via-[#9d4edd]/20 to-[#0a0510] border-[#ffbe0b] text-white shadow-md'
                  : 'bg-[#0a0510]/60 border-[#3a1d5d] text-slate-500 opacity-60'
              }`}
            >
              <div className="text-3xl shrink-0">
                {a.icon}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 font-bold text-xs">
                  <span>{a.title}</span>
                  {a.unlocked ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#ffbe0b]" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-600" />
                  )}
                </div>
                <p className="text-[11px] leading-relaxed text-[#a29bfe]">
                  {a.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
