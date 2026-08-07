import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { WorldMap } from './components/WorldMap';
import { GameCanvas } from './components/GameCanvas';
import { CodeEditor } from './components/CodeEditor';
import { MissionPanel } from './components/MissionPanel';
import { HintModal } from './components/HintModal';
import { AchievementsModal } from './components/AchievementsModal';
import { LevelCompleteModal } from './components/LevelCompleteModal';
import { LEVELS, WORLDS } from './data/levelsData';
import { INITIAL_ACHIEVEMENTS } from './data/achievementsData';
import { runPythonCode } from './utils/pythonRunner';
import { sounds } from './utils/audio';
import { Hint, ValidationResult, Achievement } from './types';
import { ArrowLeft, Play, Sparkles } from 'lucide-react';

export default function App() {
  // Load state from localStorage if present
  const [completedLevels, setCompletedLevels] = useState<Record<number, { stars: number; highXP: number }>>(() => {
    try {
      const saved = localStorage.getItem('vq_completed_levels');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [unlockedWorldIds, setUnlockedWorldIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('vq_unlocked_worlds');
      return saved ? JSON.parse(saved) : [1];
    } catch {
      return [1];
    }
  });

  const [totalXP, setTotalXP] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('vq_total_xp');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [totalCoins, setTotalCoins] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('vq_total_coins');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    try {
      const saved = localStorage.getItem('vq_achievements');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_ACHIEVEMENTS;
  });

  const [isMuted, setIsMuted] = useState(false);
  const [currentView, setCurrentView] = useState<'world_map' | 'level'>('world_map');
  const [currentLevelId, setCurrentLevelId] = useState<number>(1);

  // Level Runtime States
  const [currentVariables, setCurrentVariables] = useState<Record<string, any>>({});
  const [validationResult, setValidationResult] = useState<ValidationResult | undefined>();
  const [unlockedHintIds, setUnlockedHintIds] = useState<number[]>([]);
  const [selectedQuizOptionId, setSelectedQuizOptionId] = useState<string | undefined>();

  // Modals
  const [isHintModalOpen, setIsHintModalOpen] = useState(false);
  const [isAchievementsModalOpen, setIsAchievementsModalOpen] = useState(false);
  const [isLevelCompleteModalOpen, setIsLevelCompleteModalOpen] = useState(false);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('vq_completed_levels', JSON.stringify(completedLevels));
  }, [completedLevels]);

  useEffect(() => {
    localStorage.setItem('vq_unlocked_worlds', JSON.stringify(unlockedWorldIds));
  }, [unlockedWorldIds]);

  useEffect(() => {
    localStorage.setItem('vq_total_xp', totalXP.toString());
  }, [totalXP]);

  useEffect(() => {
    localStorage.setItem('vq_total_coins', totalCoins.toString());
  }, [totalCoins]);

  useEffect(() => {
    localStorage.setItem('vq_achievements', JSON.stringify(achievements));
  }, [achievements]);

  // Current level object
  const currentLevel = LEVELS.find(l => l.id === currentLevelId) || LEVELS[0];

  // Reset variables when switching level
  const handleSelectLevel = (levelId: number) => {
    setCurrentLevelId(levelId);
    setCurrentVariables({});
    setValidationResult(undefined);
    setUnlockedHintIds([]);
    setSelectedQuizOptionId(undefined);
    setIsLevelCompleteModalOpen(false);
    setCurrentView('level');
  };

  // Run Python Code handler
  const handleRunCode = (code: string) => {
    const res = runPythonCode(code, currentVariables);
    setValidationResult(res);
    setCurrentVariables(res.extractedVariables);

    if (res.isValid) {
      // Check level expected variables match
      let isSuccess = true;
      for (const [key, expectedVal] of Object.entries(currentLevel.expectedVariables)) {
        if (res.extractedVariables[key] !== expectedVal) {
          isSuccess = false;
        }
      }

      if (isSuccess) {
        handleLevelSuccess();
      } else {
        sounds.playError();
      }
    } else {
      sounds.playError();
    }
  };

  // Handle Quiz selection for quiz-based levels
  const handleSelectQuizOption = (optionId: string) => {
    setSelectedQuizOptionId(optionId);
    if (!currentLevel.quizOptions) return;

    const opt = currentLevel.quizOptions.options.find(o => o.id === optionId);
    if (opt) {
      if (opt.isCorrect) {
        setValidationResult({
          isValid: true,
          message: `عالی بود! ${opt.explanation}`,
          extractedVariables: {}
        });
        handleLevelSuccess();
      } else {
        sounds.playError();
        setValidationResult({
          isValid: false,
          message: `پاسخ نادرست: ${opt.explanation}`,
          extractedVariables: {}
        });
      }
    }
  };

  // Level Success trigger
  const handleLevelSuccess = () => {
    sounds.playSuccess();
    
    // Calculate star rating based on hints used
    const hintsCount = unlockedHintIds.length;
    const stars = hintsCount === 0 ? 3 : hintsCount === 1 ? 2 : 1;

    // Calculate XP deduction for hints
    const hintDeduction = unlockedHintIds.reduce((sum, id) => {
      const h = currentLevel.hints.find(x => x.id === id);
      return sum + (h ? h.xpCost : 0);
    }, 0);

    const earnedXP = Math.max(20, currentLevel.rewardXP - hintDeduction);
    const earnedCoins = currentLevel.rewardCoins;

    // Update state
    setCompletedLevels(prev => ({
      ...prev,
      [currentLevel.id]: {
        stars: Math.max(prev[currentLevel.id]?.stars || 0, stars),
        highXP: Math.max(prev[currentLevel.id]?.highXP || 0, earnedXP)
      }
    }));

    setTotalXP(prev => prev + earnedXP);
    setTotalCoins(prev => prev + earnedCoins);

    // Unlock next world if world cleared
    const currentWorld = WORLDS.find(w => w.levels.includes(currentLevel.id));
    if (currentWorld) {
      const allWorldLevelsCompleted = currentWorld.levels.every(
        id => id === currentLevel.id || !!completedLevels[id]
      );
      if (allWorldLevelsCompleted && currentWorld.id < 5) {
        setUnlockedWorldIds(prev => Array.from(new Set([...prev, currentWorld.id + 1])));
      }
    }

    // Check achievement unlocks
    checkAndUnlockAchievements(currentLevel.id, hintsCount === 0);

    // Show completion modal after short animation delay
    setTimeout(() => {
      setIsLevelCompleteModalOpen(true);
    }, 800);
  };

  const checkAndUnlockAchievements = (levelId: number, noHintsUsed: boolean) => {
    const toUnlock: string[] = [];

    if (levelId >= 1) toUnlock.push('first_variable');
    if (levelId >= 6) toUnlock.push('string_master');
    if (levelId >= 7) toUnlock.push('boolean_gate');
    if (levelId >= 9) toUnlock.push('swap_wizard');
    if (levelId >= 12) toUnlock.push('bug_hunter');
    if (levelId === 15) {
      toUnlock.push('boss_slayer');
      toUnlock.push('python_wizard');
    }
    if (noHintsUsed && levelId >= 4) toUnlock.push('no_hint_hero');

    if (toUnlock.length > 0) {
      setAchievements(prev =>
        prev.map(a => (toUnlock.includes(a.id) ? { ...a, unlocked: true } : a))
      );
    }
  };

  const handleUnlockHint = (hint: Hint) => {
    if (!unlockedHintIds.includes(hint.id)) {
      setUnlockedHintIds(prev => [...prev, hint.id]);
    }
  };

  const handleResetAllProgress = () => {
    localStorage.clear();
    setCompletedLevels({});
    setUnlockedWorldIds([1]);
    setTotalXP(0);
    setTotalCoins(0);
    setAchievements(INITIAL_ACHIEVEMENTS);
    setCurrentLevelId(1);
    setCurrentView('world_map');
  };

  const unlockedBadgesCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="min-h-screen bg-[#0a0510] text-[#e0e1dd] flex flex-col font-sans">
      {/* Global Header */}
      <Header
        totalXP={totalXP}
        totalCoins={totalCoins}
        unlockedBadgesCount={unlockedBadgesCount}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(sounds.toggleMute())}
        onOpenMap={() => setCurrentView('world_map')}
        onOpenAchievements={() => setIsAchievementsModalOpen(true)}
        onResetProgress={handleResetAllProgress}
        currentLevelNumber={currentView === 'level' ? currentLevel.id : undefined}
      />

      {/* Main View Area */}
      <main className="flex-1 pb-12">
        {currentView === 'world_map' ? (
          <WorldMap
            completedLevels={completedLevels}
            unlockedWorldIds={unlockedWorldIds}
            onSelectLevel={handleSelectLevel}
          />
        ) : (
          /* Level Gameplay View */
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-6">
            {/* Navigation back bar */}
            <div className="flex items-center justify-between bg-[#160d28] border border-[#3a1d5d] p-3 rounded-2xl">
              <button
                onClick={() => { sounds.playClick(); setCurrentView('world_map'); }}
                className="flex items-center gap-2 text-xs font-semibold text-[#a29bfe] hover:text-white bg-[#1a102e] hover:bg-[#241739] px-3.5 py-1.5 rounded-xl border border-[#3a1d5d] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>بازگشت به نقشه جهان‌ها</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#a29bfe] hidden sm:inline">جهان {currentLevel.worldId}</span>
                <span className="text-xs font-bold text-[#3a86ff] bg-[#0a0510] border border-[#3a1d5d] px-3 py-1 rounded-xl">
                  {currentLevel.title} ({currentLevel.subtitle})
                </span>
              </div>
            </div>

            {/* Live 2D Game World Canvas */}
            <GameCanvas
              levelId={currentLevel.id}
              variables={currentVariables}
              lastExecutionMessage={validationResult?.message}
              isSuccessState={validationResult?.isValid}
            />

            {/* Code Editor + Mission Panel Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Code Editor (7 cols) */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                {currentLevel.interactiveType === 'code' || currentLevel.interactiveType === 'boss' ? (
                  <CodeEditor
                    initialCode={currentLevel.starterCode}
                    onRunCode={handleRunCode}
                  />
                ) : (
                  <div className="bg-[#160d28] border border-[#3a1d5d] rounded-2xl p-6 text-center text-[#e0e1dd] flex flex-col items-center gap-3">
                    <Sparkles className="w-8 h-8 text-[#ffbe0b]" />
                    <p className="text-sm font-semibold">
                      این مرحله یک چالش انتخابی و تحلیلی است. پاسخ صحیح را در پنل روبرو انتخاب کنید.
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column: Mission Objectives & Feedback (5 cols) */}
              <div className="lg:col-span-5">
                <MissionPanel
                  level={currentLevel}
                  validationResult={validationResult}
                  onOpenHint={() => setIsHintModalOpen(true)}
                  onSelectQuizOption={handleSelectQuizOption}
                  selectedQuizOptionId={selectedQuizOptionId}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      {isHintModalOpen && (
        <HintModal
          level={currentLevel}
          onClose={() => setIsHintModalOpen(false)}
          onUnlockHint={handleUnlockHint}
          unlockedHintIds={unlockedHintIds}
          playerXP={totalXP}
        />
      )}

      {isAchievementsModalOpen && (
        <AchievementsModal
          achievements={achievements}
          onClose={() => setIsAchievementsModalOpen(false)}
        />
      )}

      {isLevelCompleteModalOpen && (
        <LevelCompleteModal
          levelTitle={currentLevel.title}
          earnedXP={currentLevel.rewardXP}
          earnedCoins={currentLevel.rewardCoins}
          stars={completedLevels[currentLevel.id]?.stars || 3}
          hasNextLevel={currentLevel.id < 15}
          onNextLevel={() => handleSelectLevel(currentLevel.id + 1)}
          onReplayLevel={() => handleSelectLevel(currentLevel.id)}
          onGoToMap={() => {
            setIsLevelCompleteModalOpen(false);
            setCurrentView('world_map');
          }}
        />
      )}
    </div>
  );
}
