import React from 'react';
import { Level, Hint } from '../types';
import { Lightbulb, X, Lock, Unlock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { sounds } from '../utils/audio';

interface HintModalProps {
  level: Level;
  onClose: () => void;
  onUnlockHint: (hint: Hint) => void;
  unlockedHintIds: number[];
  playerXP: number;
}

export const HintModal: React.FC<HintModalProps> = ({
  level,
  onClose,
  onUnlockHint,
  unlockedHintIds,
  playerXP
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-[#0a0510]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#160d28] border border-[#3a1d5d] rounded-2xl w-full max-w-md p-6 flex flex-col gap-5 shadow-2xl relative">
        {/* Close button */}
        <button
          onClick={() => { sounds.playClick(); onClose(); }}
          className="absolute top-4 left-4 text-[#a29bfe] hover:text-white p-1 rounded-lg bg-[#1a102e]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#ffbe0b]/20 border border-[#ffbe0b]/40 flex items-center justify-center text-[#ffbe0b]">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base">
              راهنماهای مرحله (Hints)
            </h3>
            <p className="text-xs text-[#a29bfe]">
              استفاده از راهنما مقدار کمی XP از جایزه نهایی مرحله کسر می‌کند.
            </p>
          </div>
        </div>

        {/* Hints List */}
        <div className="flex flex-col gap-3">
          {level.hints.map((hint, idx) => {
            const isUnlocked = unlockedHintIds.includes(hint.id);

            return (
              <div
                key={hint.id}
                className={`p-3.5 rounded-xl border flex flex-col gap-2 transition-all ${
                  isUnlocked
                    ? 'bg-[#ffbe0b]/10 border-[#ffbe0b]/40 text-[#ffbe0b]'
                    : 'bg-[#0a0510] border-[#3a1d5d] text-[#a29bfe]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    {isUnlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-[#ffbe0b]" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-500" />
                    )}
                    <span>راهنمای {idx + 1}</span>
                  </span>

                  {!isUnlocked && (
                    <span className="text-[11px] font-mono text-[#ff006e] bg-[#ff006e]/10 px-2 py-0.5 rounded">
                      -{hint.xpCost} XP
                    </span>
                  )}
                </div>

                {isUnlocked ? (
                  <div className="text-xs leading-relaxed space-y-2 text-[#e0e1dd]">
                    <p>{hint.text}</p>
                    {hint.codeSnippet && (
                      <pre className="bg-[#0a0510] border border-[#3a1d5d] p-2 rounded text-[#3a86ff] font-mono text-xs code-editor">
                        {hint.codeSnippet}
                      </pre>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      sounds.playClick();
                      onUnlockHint(hint);
                    }}
                    className="w-full mt-1 bg-[#ffbe0b] hover:bg-[#ffd166] text-[#0a0510] font-bold py-1.5 px-3 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Unlock className="w-3.5 h-3.5" />
                    <span>باز کردن راهنما ({hint.xpCost} XP)</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="flex items-center gap-2 text-[11px] text-[#a29bfe] bg-[#0a0510] p-2.5 rounded-xl border border-[#3a1d5d]">
          <AlertTriangle className="w-4 h-4 text-[#ffbe0b] shrink-0" />
          <span>توصیه: سعی کنید ابتدا خودتان کد را بنویسید تا تمام XP را بگیرید!</span>
        </div>
      </div>
    </div>
  );
};
