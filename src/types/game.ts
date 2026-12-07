export type GameMode = 'shugyo' | 'hyakki' | 'bossrush' | 'nigate';
export type DifficultyLevel = 'yasashii' | 'futsuu' | 'kensei';
export type InputMode = 'manual' | 'auto';
export type ScreenId = 'title' | 'battle' | 'result' | 'forge' | 'collection' | 'info';
export type StageThemeKey =
  | 'stage-theme-moon'
  | 'stage-theme-guren'
  | 'stage-theme-bamboo'
  | 'stage-theme-abyss'
  | 'stage-theme-boss'
  | 'stage-theme-divine';

export interface SwordDef {
  id: string;
  name: string;
  attr: string;
  skillLabel: string;
  skillDesc: string;
  colors: [string, string, string];
  baseFreq: number;
  unlockHint: string;
  passive: {
    bossBonusDmg?: number;
    comboTimeBonusPer5?: number;
    missPenaltySec?: number;
    rareRateMult?: number;
    ougiPowerBonus?: number;
  };
}

export type OugiType = 'guren_flash' | 'raijin_freeze' | 'hyouka_time' | 'youko_charm';

export interface TsubaDef {
  id: string;
  name: string;
  patternName: string;
  tsubaBorder: string;
  tsubaGlow: string;
  tsubaGuide: string;
  zanTop: string;
  zanMid: string;
  ougiType: OugiType;
  ougiName: string;
  ougiDesc: string;
  unlockHint: string;
  svgPattern: 'kiku' | 'raimon' | 'yuki' | 'sakura';
}

export type ParticleShape = 'circle' | 'spark' | 'diamond' | 'petal';

export interface SayaDef {
  id: string;
  name: string;
  visualTheme: string;
  particleShape: ParticleShape;
  trailTint: string;
  effectDesc: string;
  unlockHint: string;
  ougiCost: number;
  ougiPowerBonus: number;
  ougiTimeBonus: number;
}

export interface TreasureDef {
  id: string;
  name: string;
  from: string;
  icon: string;
}

export interface YokaiDef {
  id: string;
  name: string;
  rarity: '通常' | '討伐解放' | '百鬼限定' | '高段限定' | '超レア' | '隠し';
  reqKo?: number;
  reqCombo?: number;
  minDan?: number;
  modeOnly?: 'hyakki';
  chance?: number;
  hint: string;
  variant:
    | 'onibi'
    | 'chochin'
    | 'karakasa'
    | 'hitotsume'
    | 'kappa'
    | 'tetsumen'
    | 'karasu'
    | 'samurai_lantern'
    | 'karakuri_cat'
    | 'komainu'
    | 'kinu'
    | 'kagura';
}

export interface BossDef {
  id: string;
  name: string;
  sub: string;
  maxHp: number;
  divine?: boolean;
  variant: string;
}

export interface RankingEntry {
  ko: number;
  acc: number;
  maxCombo: number;
  rank: 'S' | 'A' | 'B' | 'C';
  date: string;
}

export interface FactStat {
  attempts: number;
  correct: number;
  totalMs: number;
}

export interface MistakeRecord {
  a: number;
  b: number;
  ans: number;
  yours: number;
  reading: string;
}

export interface SaveData {
  clearedDans: number[];
  unlockedSwords: string[];
  equippedSword: string;
  unlockedTsubas: string[];
  equippedTsuba: string;
  unlockedSayas: string[];
  equippedSaya: string;
  unlockedTreasures: string[];
  seenYokaiIds: string[];
  yokaiKillCounts: Record<string, number>;
  totalKoAllTime: number;
  hyakkiRanking: RankingEntry[];
  bossRushRanking: RankingEntry[];
  factStats: Record<string, FactStat>;
  inputMode: InputMode;
  difficulty: DifficultyLevel;
  showRuby: boolean;
  soundEnabled: boolean;
}

export interface QuestionState {
  a: number;
  b: number;
  answer: number;
  isMissingFactor: boolean;
  displayText: string;
  reading: string;
  expectedDigits: number;
}

export interface BattleResultSummary {
  mode: GameMode;
  dan: number;
  rank: 'S' | 'A' | 'B' | 'C';
  rankTitle: string;
  ko: number;
  acc: number;
  maxCombo: number;
  bossDefeatedInShugyo: boolean;
  bossSpawned: boolean;
  divineBossDefeated: boolean;
  rewardsEarned: string[];
  mistakes: MistakeRecord[];
}
