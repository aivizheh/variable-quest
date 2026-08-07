import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Heart, Coins, Lock, Unlock, Shield, Sword, Sparkles, MessageSquare } from 'lucide-react';

interface GameCanvasProps {
  levelId: number;
  variables: Record<string, any>;
  lastExecutionMessage?: string;
  isSuccessState?: boolean;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  levelId,
  variables,
  lastExecutionMessage,
  isSuccessState
}) => {
  const [robotPose, setRobotPose] = useState<'idle' | 'happy' | 'powered' | 'attacking'>('idle');

  useEffect(() => {
    if (isSuccessState) {
      setRobotPose('happy');
    } else if (variables.energy && variables.energy > 0) {
      setRobotPose('powered');
    } else if (variables.damage && variables.damage > 0) {
      setRobotPose('attacking');
    } else {
      setRobotPose('idle');
    }
  }, [variables, isSuccessState]);

  // Extract variables with defaults
  const robotEnergy = variables.energy ?? 0;
  const robotName = variables.name ?? variables.player_name ?? 'ربات آزمایشی';
  const playerGold = variables.gold ?? 0;
  const isDoorOpen = variables.door_open === true;
  const bossHP = Math.max(0, 500 - (variables.damage ?? 0));
  const isBossDefeated = bossHP <= 0 && levelId === 15;

  return (
    <div className="relative w-full h-80 sm:h-96 bg-[#0a0510] rounded-2xl border-2 border-[#3a1d5d] overflow-hidden radial-grid flex flex-col justify-between p-4 shadow-2xl select-none">
      {/* Canvas Top Bar - Real-time Variable Gauges */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 bg-[#160d28]/90 backdrop-blur border border-[#3a1d5d] rounded-xl p-2.5">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Energy Meter */}
          <div className="flex items-center gap-1.5 bg-[#0a0510] px-2.5 py-1 rounded-lg border border-[#3a1d5d] text-xs">
            <Zap className={`w-4 h-4 ${robotEnergy > 0 ? 'text-[#ffbe0b] fill-[#ffbe0b]' : 'text-slate-600'}`} />
            <span className="text-[#a29bfe]">انرژی:</span>
            <span className="font-mono font-bold text-[#ffbe0b]">{robotEnergy}</span>
          </div>

          {/* Gold Meter */}
          <div className="flex items-center gap-1.5 bg-[#0a0510] px-2.5 py-1 rounded-lg border border-[#3a1d5d] text-xs">
            <Coins className={`w-4 h-4 ${playerGold > 0 ? 'text-[#ffbe0b] fill-[#ffbe0b]' : 'text-slate-600'}`} />
            <span className="text-[#a29bfe]">سکه:</span>
            <span className="font-mono font-bold text-[#ffbe0b]">{playerGold}</span>
          </div>

          {/* Door Status */}
          {(levelId === 7 || variables.door_open !== undefined) && (
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${isDoorOpen ? 'bg-[#06d6a0]/20 border-[#06d6a0] text-[#06d6a0]' : 'bg-[#ff006e]/20 border-[#ff006e] text-[#ff006e]'}`}>
              {isDoorOpen ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{isDoorOpen ? 'درگاه باز' : 'درگاه بسته'}</span>
            </div>
          )}

          {/* Health status if present */}
          {variables.health !== undefined && (
            <div className="flex items-center gap-1.5 bg-[#0a0510] px-2.5 py-1 rounded-lg border border-[#3a1d5d] text-xs">
              <Heart className="w-4 h-4 text-[#ff006e] fill-[#ff006e]" />
              <span className="text-[#a29bfe]">جان:</span>
              <span className="font-mono font-bold text-[#ff006e]">{variables.health}</span>
            </div>
          )}
        </div>

        {/* Level World Title */}
        <div className="text-xs font-mono text-[#3a86ff] bg-[#1a102e] border border-[#3a1d5d] px-2.5 py-1 rounded-lg">
          GAME WORLD v1.0
        </div>
      </div>

      {/* Main Canvas World Scene */}
      <div className="relative flex-1 flex items-center justify-between px-6 py-4 overflow-hidden">
        {/* Background Ambient Glows */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#9d4edd]/10 to-[#0a0510]/90 pointer-events-none" />

        {/* Robot Player Sprite */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Speech Bubble */}
          <AnimatePresence>
            {(robotName !== 'ربات آزمایشی' || isSuccessState) && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute -top-12 bg-[#160d28] text-white px-3 py-1.5 rounded-xl shadow-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap border-2 border-[#9d4edd]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#3a86ff]" />
                <span>سلام {robotName}! 👋</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Robot Visual Body */}
          <motion.div 
            animate={{ 
              y: robotPose === 'happy' ? [0, -12, 0] : robotPose === 'attacking' ? [0, 10, 0] : [0, -4, 0],
              scale: robotEnergy > 0 ? 1.05 : 1
            }}
            transition={{ repeat: Infinity, duration: robotPose === 'happy' ? 0.6 : 2 }}
            className={`w-20 h-24 sm:w-24 sm:h-28 rounded-2xl p-3 flex flex-col items-center justify-between border-2 transition-all duration-500 shadow-xl relative ${
              robotEnergy > 0 || isSuccessState
                ? 'bg-gradient-to-b from-[#3a1d5d] to-[#160d28] border-[#9d4edd] neon-glow-purple'
                : 'bg-[#160d28] border-[#3a1d5d]'
            }`}
          >
            {/* Robot Head & Antenna */}
            <div className="relative flex flex-col items-center">
              <div className={`w-2 h-3 rounded-t-full ${robotEnergy > 0 ? 'bg-[#3a86ff] animate-pulse' : 'bg-slate-600'}`} />
              <div className="w-12 h-8 bg-[#0a0510] rounded-lg border border-[#3a1d5d] flex items-center justify-around px-1.5">
                {/* Robot Eyes */}
                <div className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  isSuccessState 
                    ? 'bg-[#06d6a0] shadow-[0_0_8px_#06d6a0]' 
                    : robotEnergy > 0 
                    ? 'bg-[#3a86ff] shadow-[0_0_8px_#3a86ff]' 
                    : 'bg-slate-700'
                }`} />
                <div className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  isSuccessState 
                    ? 'bg-[#06d6a0] shadow-[0_0_8px_#06d6a0]' 
                    : robotEnergy > 0 
                    ? 'bg-[#3a86ff] shadow-[0_0_8px_#3a86ff]' 
                    : 'bg-slate-700'
                }`} />
              </div>
            </div>

            {/* Robot Chest Plate */}
            <div className="w-14 h-10 bg-[#0a0510]/90 rounded-md border border-[#3a1d5d] flex items-center justify-center p-1">
              <div className="text-[10px] font-mono font-bold text-[#e0e1dd] truncate">
                {robotName.slice(0, 8)}
              </div>
            </div>

            {/* Status Indicator Light */}
            <div className={`w-full py-0.5 rounded text-[9px] font-mono font-bold text-center ${
              robotEnergy > 0 ? 'bg-[#1a102e] text-[#3a86ff] border border-[#3a1d5d]' : 'bg-[#0a0510] text-slate-500'
            }`}>
              {robotEnergy > 0 ? 'ONLINE' : 'OFFLINE'}
            </div>
          </motion.div>
        </div>

        {/* Center Scene Elements (Laser / Door / Treasure / Swapping) */}
        <div className="relative flex-1 flex items-center justify-center px-4">
          {/* Laser beam in boss fight */}
          {levelId === 15 && variables.damage && variables.damage > 0 && (
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              className="h-4 w-full bg-gradient-to-r from-[#3a86ff] via-[#9d4edd] to-[#ff006e] rounded-full shadow-[0_0_20px_#ff006e] z-20"
            />
          )}

          {/* Door element for door level */}
          {(levelId === 7 || variables.door_open !== undefined) && (
            <div className="flex flex-col items-center">
              <motion.div 
                animate={{ scale: isDoorOpen ? 1.05 : 1 }}
                className={`w-20 h-32 rounded-t-2xl border-4 flex flex-col items-center justify-center transition-all duration-700 ${
                  isDoorOpen 
                    ? 'bg-[#06d6a0]/20 border-[#06d6a0] neon-glow-cyan' 
                    : 'bg-[#160d28] border-[#3a1d5d]'
                }`}
              >
                {isDoorOpen ? (
                  <Sparkles className="w-8 h-8 text-[#06d6a0] animate-spin" />
                ) : (
                  <Lock className="w-8 h-8 text-slate-500" />
                )}
                <span className="text-[10px] font-mono font-bold mt-2 text-[#e0e1dd]">
                  {isDoorOpen ? 'OPEN' : 'LOCKED'}
                </span>
              </motion.div>
            </div>
          )}

          {/* Treasure Chest for Gold Level */}
          {(levelId === 3 || playerGold > 0) && levelId !== 15 && (
            <motion.div 
              animate={{ y: playerGold > 0 ? [-2, 2, -2] : 0 }}
              transition={{ repeat: Infinity, duration: 2 }}
              className={`w-20 h-16 rounded-xl border-2 p-2 flex flex-col items-center justify-center shadow-lg ${
                playerGold > 0 
                  ? 'bg-gradient-to-tr from-[#3a1d5d] via-[#160d28] to-[#ffbe0b]/20 border-[#ffbe0b] neon-glow-amber' 
                  : 'bg-[#160d28] border-[#3a1d5d]'
              }`}
            >
              <Coins className={`w-8 h-8 ${playerGold > 0 ? 'text-[#ffbe0b] fill-[#ffbe0b]' : 'text-slate-600'}`} />
              <span className="text-xs font-mono font-bold text-white mt-1">
                {playerGold > 0 ? `${playerGold} 🪙` : 'گنجینه'}
              </span>
            </motion.div>
          )}

          {/* Variable Swap Visualization */}
          {levelId === 9 && (
            <div className="flex items-center gap-4 bg-[#160d28]/95 border border-[#3a1d5d] p-3 rounded-xl">
              <div className="text-center">
                <div className="text-[10px] text-[#a29bfe] font-mono">x</div>
                <div className="font-mono text-lg font-bold text-[#3a86ff]">{variables.x ?? 10}</div>
              </div>
              <div className="text-[#9d4edd] text-sm font-bold">⇄</div>
              <div className="text-center">
                <div className="text-[10px] text-[#a29bfe] font-mono">y</div>
                <div className="font-mono text-lg font-bold text-[#9d4edd]">{variables.y ?? 20}</div>
              </div>
            </div>
          )}
        </div>

        {/* Right Scene (Boss Monster for Level 15) */}
        {levelId === 15 && (
          <div className="relative z-10 flex flex-col items-center">
            {/* Boss HP Bar */}
            <div className="w-28 bg-[#0a0510] border border-[#3a1d5d] rounded-lg p-1 mb-2">
              <div className="flex justify-between text-[10px] font-mono text-[#a29bfe] mb-1">
                <span>VARIABLE BOSS</span>
                <span>{bossHP}/500</span>
              </div>
              <div className="w-full bg-[#1a102e] h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-[#ff006e] h-full transition-all duration-500" 
                  style={{ width: `${(bossHP / 500) * 100}%` }}
                />
              </div>
            </div>

            {/* Boss Sprite */}
            <motion.div 
              animate={{ 
                scale: isBossDefeated ? 0 : [1, 1.05, 1],
                rotate: isBossDefeated ? 180 : 0
              }}
              transition={{ duration: 0.5 }}
              className={`w-24 h-28 rounded-2xl border-2 flex flex-col items-center justify-center p-3 shadow-2xl ${
                isBossDefeated 
                  ? 'bg-[#160d28] border-[#3a1d5d] opacity-20' 
                  : 'bg-gradient-to-b from-[#ff006e]/30 via-[#3a1d5d] to-[#0a0510] border-[#ff006e] neon-glow-pink animate-pulse-slow'
              }`}
            >
              <div className="text-4xl mb-1">👾</div>
              <div className="text-[10px] font-mono font-bold text-[#ff006e]">
                {isBossDefeated ? 'DEFEATED!' : '500 HP'}
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* Canvas Ground Floor */}
      <div className="relative z-10 w-full bg-[#160d28]/95 border-t border-[#3a1d5d] py-1.5 px-3 flex items-center justify-between text-xs font-mono text-[#a29bfe]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#06d6a0] animate-ping" />
          <span>محیط اجرا آماده است</span>
        </div>
        <div>
          {lastExecutionMessage ? (
            <span className="text-[#3a86ff] font-semibold">{lastExecutionMessage}</span>
          ) : (
            <span className="text-slate-400">دستور پایتون را وارد و اجرای کد را بزنید.</span>
          )}
        </div>
      </div>
    </div>
  );
};
