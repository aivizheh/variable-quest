import React from 'react';
import { Level, ValidationResult } from '../types';
import { Target, Lightbulb, CheckCircle2, AlertCircle, HelpCircle, Variable, Terminal } from 'lucide-react';
import { sounds } from '../utils/audio';

interface MissionPanelProps {
  level: Level;
  validationResult?: ValidationResult;
  onOpenHint: () => void;
  onSelectQuizOption?: (optionId: string) => void;
  selectedQuizOptionId?: string;
}

export const MissionPanel: React.FC<MissionPanelProps> = ({
  level,
  validationResult,
  onOpenHint,
  onSelectQuizOption,
  selectedQuizOptionId
}) => {
  return (
    <div className="bg-[#160d28] border border-[#3a1d5d] rounded-2xl p-5 flex flex-col gap-4 shadow-xl">
      {/* Concept Header */}
      <div className="bg-[#0a0510]/90 border border-[#3a1d5d] rounded-xl p-3.5">
        <div className="flex items-center gap-2 text-[#3a86ff] font-bold text-sm mb-1">
          <HelpCircle className="w-4 h-4 text-[#3a86ff]" />
          <span>آموزش: {level.conceptTitle}</span>
        </div>
        <p className="text-xs text-[#e0e1dd] leading-relaxed">
          {level.conceptDescription}
        </p>
      </div>

      {/* Objectives Checklist */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold text-xs">
            <Target className="w-4 h-4 text-[#9d4edd]" />
            <span>ماموریت مرحله:</span>
          </div>
          <button
            onClick={() => { sounds.playClick(); onOpenHint(); }}
            className="flex items-center gap-1 text-xs text-[#ffbe0b] hover:text-white bg-[#ffbe0b]/10 border border-[#ffbe0b]/40 px-2.5 py-1 rounded-lg transition-all"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>راهنمایی (Hint)</span>
          </button>
        </div>

        <ul className="space-y-1.5">
          {level.objectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-[#e0e1dd] bg-[#0a0510]/60 p-2 rounded-lg border border-[#3a1d5d]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d4edd] mt-1.5 shrink-0" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Quiz Mode View (For Levels 4, 13, etc.) */}
      {level.interactiveType === 'quiz_variable' && level.quizOptions && (
        <div className="bg-[#0a0510] border border-[#3a1d5d] rounded-xl p-4 flex flex-col gap-3">
          <p className="text-xs font-semibold text-white">
            {level.quizOptions.question}
          </p>
          {level.quizOptions.codeContext && (
            <pre className="bg-[#160d28] border border-[#3a1d5d] rounded-lg p-2.5 text-xs text-[#3a86ff] font-mono code-editor">
              {level.quizOptions.codeContext}
            </pre>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
            {level.quizOptions.options.map((opt) => {
              const isSelected = selectedQuizOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => {
                    sounds.playClick();
                    if (onSelectQuizOption) onSelectQuizOption(opt.id);
                  }}
                  className={`p-3 rounded-xl border text-xs font-mono font-semibold transition-all text-right flex items-center justify-between ${
                    isSelected
                      ? opt.isCorrect
                        ? 'bg-[#06d6a0]/20 border-[#06d6a0] text-[#06d6a0]'
                        : 'bg-[#ff006e]/20 border-[#ff006e] text-[#ff006e]'
                      : 'bg-[#160d28] border-[#3a1d5d] text-[#a29bfe] hover:border-[#9d4edd]'
                  }`}
                >
                  <span>{opt.text}</span>
                  {isSelected && (
                    opt.isCorrect ? <CheckCircle2 className="w-4 h-4 text-[#06d6a0]" /> : <AlertCircle className="w-4 h-4 text-[#ff006e]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Real-time Variable Memory Inspector */}
      {validationResult && Object.keys(validationResult.extractedVariables).length > 0 && (
        <div className="bg-[#0a0510] border border-[#3a1d5d] rounded-xl p-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#a29bfe] mb-2">
            <Variable className="w-3.5 h-3.5 text-[#3a86ff]" />
            <span>حافظه فعال متغیرها (RAM):</span>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {Object.entries(validationResult.extractedVariables).map(([k, v]) => (
              <div key={k} className="bg-[#160d28] border border-[#3a1d5d] px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                <span className="text-[#9d4edd] font-semibold">{k}</span>
                <span className="text-slate-500">=</span>
                <span className="text-[#3a86ff] font-bold">{JSON.stringify(v)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Validation Result Box */}
      {validationResult && (
        <div className={`p-3.5 rounded-xl border flex flex-col gap-2 ${
          validationResult.isValid 
            ? 'bg-[#06d6a0]/15 border-[#06d6a0] text-[#06d6a0]' 
            : 'bg-[#ff006e]/15 border-[#ff006e] text-[#ff006e]'
        }`}>
          <div className="flex items-center gap-2 font-bold text-xs">
            {validationResult.isValid ? (
              <CheckCircle2 className="w-4 h-4 text-[#06d6a0] shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-[#ff006e] shrink-0" />
            )}
            <span>{validationResult.message}</span>
          </div>

          {validationResult.suggestedFix && (
            <div className="text-[11px] bg-[#0a0510]/90 border border-[#3a1d5d] p-2 rounded-lg font-mono text-[#ffbe0b] code-editor">
              💡 پیشنهاد رفع خطا: {validationResult.suggestedFix}
            </div>
          )}

          {validationResult.evaluatedOutput && (
            <div className="text-[11px] bg-[#0a0510] p-2 rounded-lg font-mono text-[#3a86ff] flex items-center gap-1.5 code-editor">
              <Terminal className="w-3.5 h-3.5 text-[#7b2cbf]" />
              <span>خروجی ترمینال: {validationResult.evaluatedOutput}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
