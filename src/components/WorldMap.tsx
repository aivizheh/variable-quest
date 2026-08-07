import React from 'react';
import { WORLDS, LEVELS } from '../data/levelsData';
import { Lock, Star, Play, CheckCircle, Zap } from 'lucide-react';
import { sounds } from '../utils/audio';

interface WorldMapProps {
  completedLevels: Record<number, { stars: number; highXP: number }>;
  unlockedWorldIds: number[];
  onSelectLevel: (levelId: number) => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({
  completedLevels,
  unlockedWorldIds,
  onSelectLevel
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* World Map Header */}
      <div className="text-center flex flex-col items-center gap-2">
        <div className="inline-flex items-center gap-2 bg-[#1a102e] border border-[#3a1d5d] text-[#3a86ff] px-3 py-1 rounded-full text-xs font-semibold">
          <Zap className="w-3.5 h-3.5 text-[#3a86ff] fill-[#3a86ff]" />
          <span>نقشه جهان‌های Variable Quest</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">
          مسیر ماجراجویی متغیرهای پایتون
        </h2>
        <p className="text-xs text-[#a29bfe] max-w-lg">
          جهان‌ها را به ترتیب فتح کنید، متغیرهای پایتون را بیاموزید و در پایان غول متغیرها را شکست دهید!
        </p>
      </div>

      {/* World Nodes Container */}
      <div className="flex flex-col gap-10 relative">
        {/* Connecting Line background */}
        <div className="absolute top-10 bottom-10 right-1/2 w-1 bg-gradient-to-b from-[#3a86ff] via-[#9d4edd] to-[#ff006e] -translate-x-1/2 z-0 opacity-40 hidden md:block" />

        {WORLDS.map((world, index) => {
          const isWorldUnlocked = unlockedWorldIds.includes(world.id);
          const worldLevels = LEVELS.filter(l => l.worldId === world.id);

          return (
            <div 
              key={world.id}
              className={`relative z-10 bg-[#160d28] border rounded-3xl p-6 transition-all duration-300 ${
                isWorldUnlocked 
                  ? 'border-[#3a1d5d] shadow-2xl hover:border-[#9d4edd]' 
                  : 'border-[#3a1d5d]/50 opacity-60 grayscale'
              }`}
            >
              {/* World Title Header */}
              <div className="flex items-center justify-between border-b border-[#3a1d5d] pb-4 mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${world.color} flex items-center justify-center text-2xl shadow-lg`}>
                    {world.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white">
                        جهان {world.id}: {world.name}
                      </h3>
                      <span className="text-xs font-mono text-[#3a86ff] bg-[#0a0510] px-2 py-0.5 rounded border border-[#3a1d5d]">
                        {world.englishName}
                      </span>
                    </div>
                    <p className="text-xs text-[#a29bfe] mt-0.5">
                      {world.description}
                    </p>
                  </div>
                </div>

                {!isWorldUnlocked && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#ff006e] bg-[#ff006e]/10 border border-[#ff006e]/40 px-3 py-1.5 rounded-xl">
                    <Lock className="w-3.5 h-3.5" />
                    <span>قفل است (ابتدا جهان {world.id - 1} را کامل کنید)</span>
                  </div>
                )}
              </div>

              {/* Levels Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {worldLevels.map((lvl) => {
                  const isCompleted = !!completedLevels[lvl.id];
                  const levelStars = completedLevels[lvl.id]?.stars || 0;
                  // Level is playable if world is unlocked and previous level is completed or it's level 1
                  const isPlayable = isWorldUnlocked && (lvl.id === 1 || !!completedLevels[lvl.id - 1] || isCompleted);

                  return (
                    <div
                      key={lvl.id}
                      onClick={() => {
                        if (isPlayable) {
                          sounds.playClick();
                          onSelectLevel(lvl.id);
                        }
                      }}
                      className={`relative p-4 rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
                        isCompleted
                          ? 'bg-[#0a0510] border-[#3a86ff] hover:border-[#3a86ff] cursor-pointer shadow-lg hover:scale-102'
                          : isPlayable
                          ? 'bg-[#1a102e] border-[#9d4edd] hover:border-[#9d4edd] cursor-pointer shadow-lg hover:scale-102 neon-glow-purple'
                          : 'bg-[#0a0510]/50 border-[#3a1d5d] cursor-not-allowed opacity-50'
                      }`}
                    >
                      {/* Top status */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono font-bold text-[#a29bfe] bg-[#160d28] px-2 py-0.5 rounded">
                          مرحله {lvl.id}
                        </span>
                        {isCompleted ? (
                          <CheckCircle className="w-4 h-4 text-[#06d6a0]" />
                        ) : !isPlayable ? (
                          <Lock className="w-3.5 h-3.5 text-slate-600" />
                        ) : (
                          <Play className="w-3.5 h-3.5 text-[#3a86ff] fill-[#3a86ff]" />
                        )}
                      </div>

                      {/* Level Title */}
                      <div className="mb-4">
                        <h4 className="font-bold text-xs text-white line-clamp-1">
                          {lvl.title}
                        </h4>
                        <p className="text-[11px] text-[#a29bfe] font-mono mt-0.5">
                          {lvl.subtitle}
                        </p>
                      </div>

                      {/* Stars & Reward */}
                      <div className="flex items-center justify-between text-[11px] pt-2 border-t border-[#3a1d5d]">
                        <div className="flex gap-0.5">
                          {[1, 2, 3].map((starIdx) => (
                            <Star
                              key={starIdx}
                              className={`w-3.5 h-3.5 ${
                                starIdx <= levelStars
                                  ? 'text-[#ffbe0b] fill-[#ffbe0b]'
                                  : 'text-slate-700'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[#9d4edd] font-mono font-semibold">
                          +{lvl.rewardXP} XP
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
