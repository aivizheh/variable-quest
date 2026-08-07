export type DataType = 'integer' | 'float' | 'string' | 'boolean';

export interface LevelObjective {
  id: string;
  text: string;
  isCompleted: boolean;
}

export interface Hint {
  id: number;
  text: string;
  codeSnippet?: string;
  xpCost: number;
}

export interface VariableState {
  name: string;
  value: any;
  type: DataType;
}

export interface ValidationResult {
  isValid: boolean;
  message: string;
  suggestedFix?: string;
  extractedVariables: Record<string, any>;
  evaluatedOutput?: string;
}

export interface Level {
  id: number;
  worldId: number;
  title: string;
  subtitle: string;
  conceptTitle: string;
  conceptDescription: string;
  starterCode: string;
  hints: Hint[];
  objectives: string[];
  expectedVariables: Record<string, any>;
  validationRules?: {
    requiredVarNames?: string[];
    requiredVarTypes?: Record<string, DataType>;
    forbiddenKeywords?: string[];
    customValidator?: (vars: Record<string, any>, rawCode: string) => { isValid: boolean; message: string; fix?: string };
  };
  rewardXP: number;
  rewardCoins: number;
  interactiveType: 'code' | 'quiz_variable' | 'swap' | 'boss';
  quizOptions?: {
    question: string;
    codeContext?: string;
    options: { id: string; text: string; isCorrect: boolean; explanation: string }[];
  };
}

export interface World {
  id: number;
  name: string;
  englishName: string;
  description: string;
  icon: string;
  color: string;
  bgGradient: string;
  levels: number[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface PlayerProgress {
  currentLevelId: number;
  completedLevels: Record<number, { stars: number; highXP: number; completedAt: string }>;
  unlockedWorlds: number[];
  totalXP: number;
  totalCoins: number;
  unlockedAchievements: string[];
  hintsUsedCount: number;
}
