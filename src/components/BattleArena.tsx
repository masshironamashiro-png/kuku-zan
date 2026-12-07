import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BOSS_BY_DAN,
  DAN_STAGE_INFO,
  SPECIAL_BOSSES,
  STAGE_THEMES,
  YOKAI_CATALOG,
  getKukuReading,
} from '../data/catalog';
import {
  BattleResultSummary,
  DifficultyLevel,
  GameMode,
  InputMode,
  MistakeRecord,
  ParticleShape,
  QuestionState,
  SaveData,
  StageThemeKey,
} from '../types/game';
import { BgmTrackId, soundEngine } from '../utils/audio';
import { getWeakFacts, resolveLoadout } from '../utils/storage';
import { RubyText } from './RubyText';
import { OugiCutscene } from './OugiCutscene';
import { TsubaPatternOverlay, YokaiArt } from './YokaiArt';

interface ActiveEnemy {
  id: string;
  name: string;
  variant: string;
  isBoss: boolean;
  rarity?: string;
}

interface ActiveBoss {
  id: string;
  name: string;
  variant: string;
  maxHp: number;
  hp: number;
  divine: boolean;
}

interface SlashVfxItem {
  id: number;
  beams: Array<{ cls: 'a' | 'b' | 'c'; bg: string; glow: string }>;
  ringColor?: string;
  sparks: Array<{ tx: number; ty: number; color: string; shape: ParticleShape; size: number }>;
}

interface FloatPopItem {
  id: number;
  text: string;
  color: string;
}

interface SplitGhostItem {
  id: number;
  variant: string;
  name: string;
}

interface BattleArenaProps {
  mode: GameMode;
  dan: number;
  saveData: SaveData;
  onUpdateSaveData: (updater: (prev: SaveData) => SaveData) => void;
  onFinish: (summary: BattleResultSummary) => void;
  onRetreat: () => void;
}

const CIRCLE_DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

export const BattleArena: React.FC<BattleArenaProps> = ({
  mode,
  dan,
  saveData,
  onUpdateSaveData,
  onFinish,
  onRetreat,
}) => {
  const loadout = useMemo(() => resolveLoadout(saveData), [saveData]);
  const [inputMode, setInputMode] = useState<InputMode>(saveData.inputMode);

  const initialTime = saveData.difficulty === 'yasashii' ? 75 : 60;
  const [timeLeft, setTimeLeft] = useState<number>(initialTime);
  const [freezeLeft, setFreezeLeft] = useState<number>(0);
  const [koCount, setKoCount] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [attemptCount, setAttemptCount] = useState<number>(0);
  const [ougiCharge, setOugiCharge] = useState<number>(0);

  const [enemies, setEnemies] = useState<ActiveEnemy[]>([]);
  const [boss, setBoss] = useState<ActiveBoss | null>(null);
  const [bossSpawned, setBossSpawned] = useState<boolean>(false);
  const [divineDefeated, setDivineDefeated] = useState<boolean>(false);
  const [rushRemainingCount, setRushRemainingCount] = useState<number>(9);
  const [rushDivineSpawned, setRushDivineSpawned] = useState<boolean>(false);

  const [question, setQuestion] = useState<QuestionState | null>(null);
  const [inputBuffer, setInputBuffer] = useState<string>('');
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);

  const [themeClass, setThemeClass] = useState<StageThemeKey>(() => {
    if (mode === 'shugyo') return DAN_STAGE_INFO[dan]?.theme || 'stage-theme-moon';
    if (mode === 'bossrush') return 'stage-theme-boss';
    return STAGE_THEMES[Math.floor(Math.random() * STAGE_THEMES.length)];
  });

  const [shakeTick, setShakeTick] = useState<number>(0);
  const [bossHitTick, setBossHitTick] = useState<number>(0);
  const [vfxList, setVfxList] = useState<SlashVfxItem[]>([]);
  const [floatPops, setFloatPops] = useState<FloatPopItem[]>([]);
  const [splitGhosts, setSplitGhosts] = useState<SplitGhostItem[]>([]);
  const [cutinBanner, setCutinBanner] = useState<{ title: string; sub: string; divine: boolean } | null>(null);
  const [victoryBanner, setVictoryBanner] = useState<{ title: string; sub: string } | null>(null);
  const [ougiCutscene, setOugiCutscene] = useState<{ summary: string } | null>(null);

  // Mutable refs for accurate real-time loop & zero stale-closure issues
  const stateRef = useRef({
    timeLeft: initialTime,
    freezeLeft: 0,
    ougiPaused: false,
    koCount: 0,
    combo: 0,
    maxCombo: 0,
    correctCount: 0,
    attemptCount: 0,
    ougiCharge: 0,
    boss: null as ActiveBoss | null,
    bossSpawned: false,
    bossesDefeatedInRun: 0,
    divineDefeated: false,
    hyakkiTierReached: 0,
    rushQueue: [1, 2, 3, 4, 5, 6, 7, 8, 9] as number[],
    rushDivineSpawned: false,
    charmNextWave: false,
    lastPairKey: '',
    questionStartPerf: performance.now(),
    mistakes: [] as MistakeRecord[],
    finished: false,
    seenIds: new Set<string>(),
    killCounts: {} as Record<string, number>,
    factUpdates: {} as Record<string, { attempts: number; correct: number; totalMs: number }>,
  });

  const vfxIdRef = useRef(1);
  const lastTickRef = useRef<number>(performance.now());
  const baseStageThemeRef = useRef<StageThemeKey>(themeClass);

  const getCleaveCount = (c: number) => {
    if (c >= 18) return 5;
    if (c >= 12) return 4;
    if (c >= 6) return 3;
    if (c >= 2) return 2;
    return 1;
  };

  const pushFloat = useCallback((text: string, color: string) => {
    const id = vfxIdRef.current++;
    setFloatPops((prev) => [...prev.slice(-4), { id, text, color }]);
    window.setTimeout(() => {
      setFloatPops((prev) => prev.filter((p) => p.id !== id));
    }, 760);
  }, []);

  const triggerCutin = useCallback((title: string, sub: string, divine = false) => {
    setCutinBanner({ title, sub, divine });
    window.setTimeout(() => setCutinBanner(null), 1480);
  }, []);

  const triggerVictoryBanner = useCallback((title: string, sub: string) => {
    setVictoryBanner({ title, sub });
    window.setTimeout(() => setVictoryBanner(null), 1100);
  }, []);

  const spawnSlashVfx = useCallback(
    (comboVal: number, isOugi = false) => {
      const id = vfxIdRef.current++;
      const [c1, c2, c3] = loadout.sword.colors;
      const trailTint = loadout.saya.trailTint;
      const beams: SlashVfxItem['beams'] = [
        {
          cls: 'a',
          bg: `linear-gradient(90deg, transparent, ${c1} 22%, ${c2} 54%, ${c3} 86%, transparent)`,
          glow: `0 0 24px ${c2}, 0 0 42px ${c3}`,
        },
      ];
      if (comboVal >= 3 || isOugi) {
        beams.push({
          cls: 'b',
          bg: `linear-gradient(90deg, transparent, ${c2} 28%, ${c3} 75%, transparent)`,
          glow: `0 0 28px ${c3}`,
        });
      }
      if (comboVal >= 7 || isOugi) {
        beams.push({
          cls: 'c',
          bg: `linear-gradient(90deg, transparent, ${c1} 35%, ${trailTint} 78%, transparent)`,
          glow: `0 0 34px ${trailTint}`,
        });
      }

      const sparkCount = isOugi ? 34 : Math.min(12 + comboVal * 2, 30);
      const sparks = Array.from({ length: sparkCount }).map((_, i) => {
        const ang = (Math.PI * 2 * i) / sparkCount + Math.random() * 0.35;
        const dist = (isOugi ? 110 : 75) + Math.random() * 130;
        const colors = [c1, c2, c3, trailTint];
        return {
          tx: Math.cos(ang) * dist,
          ty: Math.sin(ang) * dist,
          color: colors[i % colors.length],
          shape: loadout.saya.particleShape,
          size: isOugi ? 14 : 10,
        };
      });

      setVfxList((prev) => [
        ...prev.slice(-4),
        {
          id,
          beams,
          ringColor: isOugi ? trailTint : undefined,
          sparks,
        },
      ]);
      setShakeTick((t) => t + 1);
      window.setTimeout(() => {
        setVfxList((prev) => prev.filter((v) => v.id !== id));
      }, 580);
    },
    [loadout],
  );

  const spawnSplitAnimation = useCallback((defeated: ActiveEnemy[]) => {
    const normals = defeated.filter((e) => !e.isBoss);
    if (normals.length === 0) return;
    const ghosts = normals.map((e) => ({
      id: vfxIdRef.current++,
      variant: e.variant,
      name: e.name,
    }));
    setSplitGhosts(ghosts);
    window.setTimeout(() => {
      setSplitGhosts([]);
    }, 340);
  }, []);

  const pickBgmForCurrentState = useCallback(
    (isBossActive: boolean, isDivine: boolean): BgmTrackId => {
      if (isDivine) return 'divine';
      if (isBossActive || mode === 'bossrush') return 'boss';
      if (mode === 'hyakki') return 'hyakki';
      if (mode === 'nigate') return 'nigate';
      return (`dan${dan}` as BgmTrackId) || 'dan1';
    },
    [dan, mode],
  );

  const generateNextQuestion = useCallback(
    (isBossFight: boolean) => {
      const s = stateRef.current;
      let a = 1;
      let b = 1;

      const weakList = getWeakFacts(saveData.factStats);
      for (let attempt = 0; attempt < 6; attempt++) {
        if (mode === 'shugyo') {
          a = dan;
          b = Math.floor(Math.random() * 9) + 1;
        } else if (mode === 'nigate') {
          if (weakList.length > 0 && Math.random() < 0.72) {
            const pick = weakList[Math.floor(Math.random() * Math.min(weakList.length, 8))];
            a = pick.a;
            b = pick.b;
          } else {
            a = Math.floor(Math.random() * 9) + 1;
            b = Math.floor(Math.random() * 9) + 1;
          }
        } else {
          if (weakList.length > 0 && Math.random() < 0.22) {
            const pick = weakList[Math.floor(Math.random() * Math.min(weakList.length, 6))];
            a = pick.a;
            b = pick.b;
          } else {
            a = Math.floor(Math.random() * 9) + 1;
            b = Math.floor(Math.random() * 9) + 1;
          }
        }
        if (`${a}x${b}` !== s.lastPairKey) break;
      }

      s.lastPairKey = `${a}x${b}`;
      s.questionStartPerf = performance.now();

      const diff: DifficultyLevel = saveData.difficulty;
      const allowSeal =
        diff === 'kensei' ? Math.random() < 0.28 : diff === 'futsuu' && isBossFight ? Math.random() < 0.2 : false;
      const product = a * b;
      const reading = getKukuReading(a, b);

      if (allowSeal) {
        setQuestion({
          a,
          b,
          answer: b,
          isMissingFactor: true,
          displayText: `${a} × □ = ${product}`,
          reading,
          expectedDigits: 1,
        });
      } else {
        setQuestion({
          a,
          b,
          answer: product,
          isMissingFactor: false,
          displayText: `${a} × ${b} = ?`,
          reading,
          expectedDigits: String(product).length,
        });
      }
      setInputBuffer('');
    },
    [dan, mode, saveData.difficulty, saveData.factStats],
  );

  const pickYokai = useCallback((): ActiveEnemy => {
    const s = stateRef.current;
    const mult = loadout.rareRateMult;

    if (s.charmNextWave) {
      s.charmNextWave = false;
      const rarePool = YOKAI_CATALOG.filter((y) => y.rarity !== '通常');
      const pick = rarePool[Math.floor(Math.random() * rarePool.length)];
      s.seenIds.add(pick.id);
      return { id: pick.id, name: pick.name, variant: pick.variant, isBoss: false, rarity: pick.rarity };
    }

    if (s.combo >= 18 && s.mistakes.length === 0 && Math.random() < 0.025 * mult) {
      const secret = YOKAI_CATALOG.find((y) => y.id === 'y_secret_kagura')!;
      s.seenIds.add(secret.id);
      return { id: secret.id, name: secret.name, variant: secret.variant, isBoss: false, rarity: secret.rarity };
    }

    if (Math.random() < 0.018 * mult) {
      const rare = YOKAI_CATALOG.find((y) => y.id === 'y_rare_kinu')!;
      s.seenIds.add(rare.id);
      return { id: rare.id, name: rare.name, variant: rare.variant, isBoss: false, rarity: rare.rarity };
    }

    if (mode === 'shugyo' && dan >= 7 && Math.random() < 0.15 * mult) {
      const high = YOKAI_CATALOG.find((y) => y.id === 'y_dan_high')!;
      s.seenIds.add(high.id);
      return { id: high.id, name: high.name, variant: high.variant, isBoss: false, rarity: high.rarity };
    }

    if (mode === 'hyakki') {
      if (s.combo >= 14 && Math.random() < 0.12 * mult) {
        const h2 = YOKAI_CATALOG.find((y) => y.id === 'y_hyakki_2')!;
        s.seenIds.add(h2.id);
        return { id: h2.id, name: h2.name, variant: h2.variant, isBoss: false, rarity: h2.rarity };
      }
      if (Math.random() < 0.14 * mult) {
        const h1 = YOKAI_CATALOG.find((y) => y.id === 'y_hyakki_1')!;
        s.seenIds.add(h1.id);
        return { id: h1.id, name: h1.name, variant: h1.variant, isBoss: false, rarity: h1.rarity };
      }
    }

    const koUnlocked = YOKAI_CATALOG.filter(
      (y) => y.rarity === '討伐解放' && saveData.totalKoAllTime + s.koCount >= (y.reqKo || 999999),
    );
    if (koUnlocked.length > 0) {
      const pick = koUnlocked[Math.floor(Math.random() * koUnlocked.length)];
      if (Math.random() < (pick.chance || 0.12) * mult) {
        s.seenIds.add(pick.id);
        return { id: pick.id, name: pick.name, variant: pick.variant, isBoss: false, rarity: pick.rarity };
      }
    }

    const normals = YOKAI_CATALOG.filter((y) => y.rarity === '通常');
    const chosen = normals[Math.floor(Math.random() * normals.length)];
    s.seenIds.add(chosen.id);
    return { id: chosen.id, name: chosen.name, variant: chosen.variant, isBoss: false, rarity: chosen.rarity };
  }, [dan, loadout.rareRateMult, mode, saveData.totalKoAllTime]);

  const spawnWave = useCallback((): boolean => {
    const s = stateRef.current;
    const acc = s.attemptCount > 0 ? Math.round((s.correctCount / s.attemptCount) * 100) : 0;

    if (mode === 'shugyo') {
      const reqCorrect = saveData.difficulty === 'yasashii' ? 9 : 12;
      const reqAcc = saveData.difficulty === 'yasashii' ? 80 : 90;
      const reqCombo = saveData.difficulty === 'yasashii' ? 4 : 6;

      if (!s.bossSpawned && s.correctCount >= reqCorrect && acc >= reqAcc && s.maxCombo >= reqCombo) {
        const bDef = BOSS_BY_DAN[dan] || BOSS_BY_DAN[1];
        s.bossSpawned = true;
        s.combo = 0;
        s.boss = { id: bDef.id, name: bDef.name, variant: bDef.variant, maxHp: bDef.maxHp, hp: bDef.maxHp, divine: false };
        s.seenIds.add(bDef.id);

        // Fair boss bonus time so players can enjoy the boss duel
        const timeFloor = saveData.difficulty === 'yasashii' ? 24 : 18;
        if (s.timeLeft < timeFloor) {
          s.timeLeft = timeFloor;
        } else {
          s.timeLeft += 8;
        }
        setTimeLeft(s.timeLeft);
        setCombo(0);
        setBoss({ ...s.boss });
        setBossSpawned(true);
        setThemeClass('stage-theme-boss');
        triggerCutin(bDef.name, `主戦突入！時間回復＆HP ${bDef.maxHp} を斬り伏せろ！`, false);
        soundEngine.startBgm('boss');
        setEnemies([{ id: bDef.id, name: bDef.name, variant: bDef.variant, isBoss: true }]);
        return true;
      }

      if (s.bossSpawned && s.boss) {
        setEnemies([{ id: s.boss.id, name: s.boss.name, variant: s.boss.variant, isBoss: true }]);
        return true;
      }
    } else if (mode === 'bossrush') {
      if (!s.boss || s.boss.hp <= 0) {
        if (s.rushQueue.length > 0) {
          const nextDan = s.rushQueue.shift()!;
          const bDef = BOSS_BY_DAN[nextDan];
          s.boss = { id: bDef.id, name: bDef.name, variant: bDef.variant, maxHp: bDef.maxHp, hp: bDef.maxHp, divine: false };
          s.seenIds.add(bDef.id);
          setRushRemainingCount(s.rushQueue.length);
          setThemeClass('stage-theme-boss');
        } else if (!s.rushDivineSpawned) {
          const dDef = SPECIAL_BOSSES.rush_divine;
          s.rushDivineSpawned = true;
          s.bossSpawned = true;
          s.boss = { id: dDef.id, name: dDef.name, variant: dDef.variant, maxHp: dDef.maxHp, hp: dDef.maxHp, divine: true };
          s.seenIds.add(dDef.id);
          setRushDivineSpawned(true);
          setBossSpawned(true);
          setThemeClass('stage-theme-divine');
          triggerCutin(dDef.name, '全9主を退けし者よ、神域の試練を越えよ！', true);
          soundEngine.startBgm('divine');
        } else {
          const loopDan = (s.bossesDefeatedInRun % 9) + 1;
          const bDef = BOSS_BY_DAN[loopDan];
          s.boss = { id: bDef.id, name: bDef.name, variant: bDef.variant, maxHp: bDef.maxHp, hp: bDef.maxHp, divine: false };
          s.seenIds.add(bDef.id);
          setThemeClass('stage-theme-boss');
        }
      }
      setBoss({ ...s.boss });
      setEnemies([{ id: s.boss.id, name: s.boss.name, variant: s.boss.variant, isBoss: true }]);
      return true;
    } else if (mode === 'hyakki') {
      let targetTier = 0;
      if (s.combo >= 32 && s.hyakkiTierReached < 3) targetTier = 3;
      else if (s.combo >= 22 && s.hyakkiTierReached < 2) targetTier = 2;
      else if (s.combo >= 12 && s.hyakkiTierReached < 1) targetTier = 1;

      if (!s.bossSpawned && targetTier > 0) {
        s.hyakkiTierReached = targetTier;
        s.bossSpawned = true;
        const key = targetTier === 3 ? 'hyakki_3' : targetTier === 2 ? 'hyakki_2' : 'hyakki_1';
        const bDef = SPECIAL_BOSSES[key];
        s.boss = { id: bDef.id, name: bDef.name, variant: bDef.variant, maxHp: bDef.maxHp, hp: bDef.maxHp, divine: false };
        s.seenIds.add(bDef.id);
        setBoss({ ...s.boss });
        setBossSpawned(true);
        setThemeClass('stage-theme-boss');
        triggerCutin(bDef.name, `百鬼階級昇格！${bDef.sub}`, false);
        soundEngine.startBgm('boss');
        setEnemies([{ id: bDef.id, name: bDef.name, variant: bDef.variant, isBoss: true }]);
        return true;
      }

      if (s.bossSpawned && s.boss) {
        setEnemies([{ id: s.boss.id, name: s.boss.name, variant: s.boss.variant, isBoss: true }]);
        return true;
      }
    }

    const cap = getCleaveCount(s.combo);
    const count = Math.min(cap, Math.floor(Math.random() * cap) + 1);
    const wave = Array.from({ length: count }).map(() => pickYokai());
    setEnemies(wave);
    return false;
  }, [dan, mode, pickYokai, saveData.difficulty, triggerCutin]);

  const finishBattle = useCallback(
    (bossDefeatedInShugyo: boolean) => {
      const s = stateRef.current;
      if (s.finished) return;
      s.finished = true;
      soundEngine.stopBgm();

      const acc = s.attemptCount > 0 ? Math.round((s.correctCount / s.attemptCount) * 100) : 0;
      let rank: 'S' | 'A' | 'B' | 'C' = 'C';
      let rankTitle = '修行中・見習い剣士';

      if (mode === 'shugyo' || mode === 'nigate') {
        if (mode === 'nigate') {
          if (s.koCount >= 35 && acc >= 92) {
            rank = 'S';
            rankTitle = '神域・九九剣聖';
          } else if (s.koCount >= 22 && acc >= 82) {
            rank = 'A';
            rankTitle = '達人・紅蓮剣士';
          } else if (s.koCount >= 10) {
            rank = 'B';
            rankTitle = '一人前・鬼斬り侍';
          }
        } else if (bossDefeatedInShugyo && acc >= 96) {
          rank = 'S';
          rankTitle = '神域・九九剣聖';
        } else if (bossDefeatedInShugyo && acc >= 86) {
          rank = 'A';
          rankTitle = '達人・紅蓮剣士';
        } else if (bossDefeatedInShugyo) {
          rank = 'B';
          rankTitle = '一人前・鬼斬り侍';
        }
      } else if (mode === 'bossrush') {
        if (s.divineDefeated || (s.koCount >= 52 && acc >= 92)) {
          rank = 'S';
          rankTitle = '神域・九九剣聖';
        } else if (s.koCount >= 32 && acc >= 84) {
          rank = 'A';
          rankTitle = '達人・紅蓮剣士';
        } else if (s.koCount >= 16) {
          rank = 'B';
          rankTitle = '一人前・鬼斬り侍';
        }
      } else {
        if (s.koCount >= 58 && acc >= 94) {
          rank = 'S';
          rankTitle = '神域・九九剣聖';
        } else if (s.koCount >= 36 && acc >= 85) {
          rank = 'A';
          rankTitle = '達人・紅蓮剣士';
        } else if (s.koCount >= 20) {
          rank = 'B';
          rankTitle = '一人前・鬼斬り侍';
        }
      }

      const rewardsEarned: string[] = [];

      onUpdateSaveData((prev) => {
        const next: SaveData = {
          ...prev,
          clearedDans: [...prev.clearedDans],
          unlockedSwords: [...prev.unlockedSwords],
          unlockedTsubas: [...prev.unlockedTsubas],
          unlockedSayas: [...prev.unlockedSayas],
          unlockedTreasures: [...prev.unlockedTreasures],
          seenYokaiIds: Array.from(new Set([...prev.seenYokaiIds, ...Array.from(s.seenIds)])),
          yokaiKillCounts: { ...prev.yokaiKillCounts },
          totalKoAllTime: prev.totalKoAllTime + s.koCount,
          hyakkiRanking: [...prev.hyakkiRanking],
          bossRushRanking: [...prev.bossRushRanking],
          factStats: { ...prev.factStats },
        };

        Object.entries(s.killCounts).forEach(([k, v]) => {
          next.yokaiKillCounts[k] = (next.yokaiKillCounts[k] || 0) + v;
        });

        Object.entries(s.factUpdates).forEach(([k, v]) => {
          const cur = next.factStats[k] || { attempts: 0, correct: 0, totalMs: 0 };
          next.factStats[k] = {
            attempts: cur.attempts + v.attempts,
            correct: cur.correct + v.correct,
            totalMs: cur.totalMs + v.totalMs,
          };
        });

        const unlock = (arr: string[], id: string, label: string) => {
          if (!arr.includes(id)) {
            arr.push(id);
            rewardsEarned.push(label);
          }
        };

        if (mode === 'shugyo' && bossDefeatedInShugyo) {
          if (!next.clearedDans.includes(dan)) next.clearedDans.push(dan);
          const tid = `t_dan${dan}`;
          unlock(next.unlockedTreasures, tid, `宝物「${dan}の段制覇品」`);
          if (dan === 2) unlock(next.unlockedTsubas, 'tsuba_raimon', '鍔「紫電雷紋鍔」');
          if (dan === 4) unlock(next.unlockedTsubas, 'tsuba_yuki', '鍔「六花雪輪鍔」');
          if (dan === 5) unlock(next.unlockedSayas, 'saya_guren', '鞘「緋色紅蓮鞘」');
          if (dan === 6) unlock(next.unlockedTsubas, 'tsuba_sakura', '鍔「桜花狐火鍔」');
          if (s.mistakes.length === 0) unlock(next.unlockedSayas, 'saya_hisui', '鞘「蒼穹氷晶鞘」');

          if (next.clearedDans.length >= 3) {
            unlock(next.unlockedSwords, 'raimei', '魔剣「雷鳴の太刀」');
          }
          if (next.clearedDans.length >= 9) {
            unlock(next.unlockedSwords, 'youko', '魔剣「妖狐の魔剣」');
            unlock(next.unlockedSayas, 'saya_kongo', '鞘「神域桜花鞘」');
            if (!prev.clearedDans.includes(dan)) {
              rewardsEarned.push('「ボスラッシュ」解放！');
            }
          }
        }

        if (next.totalKoAllTime >= 100) {
          unlock(next.unlockedTsubas, 'tsuba_raimon', '鍔「紫電雷紋鍔」');
        }
        if (next.seenYokaiIds.length >= 10) {
          unlock(next.unlockedTsubas, 'tsuba_sakura', '鍔「桜花狐火鍔」');
        }

        if (mode === 'hyakki') {
          if (s.maxCombo >= 15) unlock(next.unlockedTsubas, 'tsuba_yuki', '鍔「六花雪輪鍔」');
          if (s.koCount >= 30) unlock(next.unlockedSayas, 'saya_guren', '鞘「緋色紅蓮鞘」');
          if (rank === 'S' || rank === 'A') {
            unlock(next.unlockedSwords, 'hyouka', '魔剣「氷華の剣」');
            unlock(next.unlockedSayas, 'saya_hisui', '鞘「蒼穹氷晶鞘」');
            unlock(next.unlockedTreasures, 't_hyakki_a', '宝物「百鬼夜行の鎮魂鈴」');
          }
          next.hyakkiRanking.push({
            ko: s.koCount,
            acc,
            maxCombo: s.maxCombo,
            rank,
            date: new Date().toLocaleDateString('ja-JP'),
          });
          next.hyakkiRanking.sort((x, y) => y.ko - x.ko || y.acc - x.acc);
          next.hyakkiRanking = next.hyakkiRanking.slice(0, 10);
        }

        if (mode === 'bossrush') {
          if (s.koCount >= 20) {
            unlock(next.unlockedTreasures, 't_bossrush_clear', '宝物「覇者討伐の黄金兜」');
            unlock(next.unlockedSwords, 'rush_blade', '魔剣「覇王の断罪刀」');
          }
          next.bossRushRanking.push({
            ko: s.koCount,
            acc,
            maxCombo: s.maxCombo,
            rank,
            date: new Date().toLocaleDateString('ja-JP'),
          });
          next.bossRushRanking.sort((x, y) => y.ko - x.ko || y.acc - x.acc);
          next.bossRushRanking = next.bossRushRanking.slice(0, 10);
        }

        const allDans = next.clearedDans.length >= 9;
        const hyakkiS = next.hyakkiRanking.some((r) => r.rank === 'S');
        const rushS = next.bossRushRanking.some((r) => r.rank === 'S');
        if (allDans && hyakkiS && rushS) {
          unlock(next.unlockedSwords, 'shinken_all', '魔剣「完全制覇・紅蓮神剣」');
          unlock(next.unlockedTreasures, 't_grand_s', '宝物「剣聖の究極杯」');
        }

        return next;
      });

      onFinish({
        mode,
        dan,
        rank,
        rankTitle,
        ko: s.koCount,
        acc,
        maxCombo: s.maxCombo,
        bossDefeatedInShugyo,
        bossSpawned: s.bossSpawned,
        divineBossDefeated: s.divineDefeated,
        rewardsEarned,
        mistakes: [...s.mistakes],
      });
    },
    [dan, mode, onFinish, onUpdateSaveData],
  );

  // Initialize first battle wave and timer
  useEffect(() => {
    const isBoss = spawnWave();
    generateNextQuestion(isBoss);
    soundEngine.startBgm(pickBgmForCurrentState(isBoss, false));
    lastTickRef.current = performance.now();

    const timer = window.setInterval(() => {
      const s = stateRef.current;
      if (s.finished || s.ougiPaused) {
        lastTickRef.current = performance.now();
        return;
      }
      const now = performance.now();
      const dt = (now - lastTickRef.current) / 1000;
      lastTickRef.current = now;

      if (s.freezeLeft > 0) {
        s.freezeLeft = Math.max(0, s.freezeLeft - dt);
        setFreezeLeft(s.freezeLeft);
      } else {
        s.timeLeft = Math.max(0, s.timeLeft - dt);
        setTimeLeft(s.timeLeft);
      }

      if (s.timeLeft <= 0) {
        clearInterval(timer);
        finishBattle(false);
      }
    }, 50);

    return () => {
      clearInterval(timer);
      soundEngine.stopBgm();
    };
  }, [finishBattle, generateNextQuestion, pickBgmForCurrentState, spawnWave]);

  const handleCorrectSlash = useCallback(
    (currentQ: QuestionState, activeEnemies: ActiveEnemy[]) => {
      const s = stateRef.current;
      if (s.finished) return;

      const elapsedMs = Math.min(15000, Math.max(150, performance.now() - s.questionStartPerf));
      const fKey = `${currentQ.a}x${currentQ.b}`;
      const fCur = s.factUpdates[fKey] || { attempts: 0, correct: 0, totalMs: 0 };
      s.factUpdates[fKey] = {
        attempts: fCur.attempts + 1,
        correct: fCur.correct + 1,
        totalMs: fCur.totalMs + elapsedMs,
      };

      s.attemptCount += 1;
      s.correctCount += 1;
      s.combo += 1;
      if (s.combo > s.maxCombo) s.maxCombo = s.combo;
      s.ougiCharge = Math.min(loadout.ougiCost, s.ougiCharge + 1);

      setAttemptCount(s.attemptCount);
      setCorrectCount(s.correctCount);
      setCombo(s.combo);
      setMaxCombo(s.maxCombo);
      setOugiCharge(s.ougiCharge);

      // Sword passive: time bonus every 5 combo
      if (loadout.comboTimeBonusPer5 > 0 && s.combo % 5 === 0) {
        s.timeLeft += loadout.comboTimeBonusPer5;
        setTimeLeft(s.timeLeft);
        pushFloat(`連撃神速 ＋${loadout.comboTimeBonusPer5.toFixed(1)}秒`, '#7CF6FF');
      }

      soundEngine.playSlash(s.combo, loadout.sword.baseFreq);
      spawnSlashVfx(s.combo, false);

      const isBossFight = activeEnemies.some((e) => e.isBoss);

      if (isBossFight && s.boss) {
        const dmg = (s.combo >= 10 ? 2 : 1) + loadout.bossBonusDmg;
        s.boss.hp -= dmg;
        setBossHitTick((t) => t + 1);

        if (s.boss.hp > 0) {
          setBoss({ ...s.boss });
          pushFloat(`${dmg}ダメージ！（残HP ${s.boss.hp}）`, '#FFD166');
          const nextIsBoss = spawnWave();
          generateNextQuestion(nextIsBoss);
          return;
        }

        // Boss defeated!
        s.koCount += 1;
        s.bossesDefeatedInRun += 1;
        s.killCounts[s.boss.id] = (s.killCounts[s.boss.id] || 0) + 1;
        if (s.boss.divine) {
          s.divineDefeated = true;
          setDivineDefeated(true);
        }
        setKoCount(s.koCount);
        soundEngine.playBossFanfare();

        if (mode === 'shugyo') {
          setBoss(null);
          triggerVictoryBanner('主 撃 破！', '修練達成！');
          window.setTimeout(() => finishBattle(true), 680);
          return;
        }

        if (mode === 'bossrush') {
          s.timeLeft += 10.0;
          setTimeLeft(s.timeLeft);
          triggerVictoryBanner(s.boss.divine ? '神域の主 撃破！' : '主 撃 破！＋10.0秒', '次なる試練へ！');
          s.boss = null;
          s.bossSpawned = false;
          setBoss(null);
          setBossSpawned(false);
          const nextIsBoss = spawnWave();
          generateNextQuestion(nextIsBoss);
          soundEngine.startBgm(pickBgmForCurrentState(nextIsBoss, Boolean(stateRef.current.boss?.divine)));
          return;
        }

        // Hyakki boss defeated
        s.boss = null;
        s.bossSpawned = false;
        setBoss(null);
        setBossSpawned(false);
        setThemeClass(baseStageThemeRef.current);
        triggerVictoryBanner('昇格ボス 撃破！', '群れ討伐再開！');
        soundEngine.startBgm('hyakki');
        const nextIsBoss = spawnWave();
        generateNextQuestion(nextIsBoss);
        return;
      }

      // Normal wave defeat
      const defeated = activeEnemies.length;
      s.koCount += defeated;
      activeEnemies.forEach((en) => {
        s.killCounts[en.id] = (s.killCounts[en.id] || 0) + 1;
      });
      setKoCount(s.koCount);
      spawnSplitAnimation(activeEnemies);
      pushFloat(defeated > 1 ? `${defeated}体一閃！` : '撃破！', '#FFD166');

      const nextIsBoss = spawnWave();
      generateNextQuestion(nextIsBoss);
    },
    [
      finishBattle,
      generateNextQuestion,
      loadout,
      mode,
      pickBgmForCurrentState,
      pushFloat,
      spawnSlashVfx,
      spawnSplitAnimation,
      spawnWave,
      triggerVictoryBanner,
    ],
  );

  const handleMiss = useCallback(
    (currentQ: QuestionState, val: number) => {
      const s = stateRef.current;
      if (s.finished) return;

      const fKey = `${currentQ.a}x${currentQ.b}`;
      const fCur = s.factUpdates[fKey] || { attempts: 0, correct: 0, totalMs: 0 };
      s.factUpdates[fKey] = {
        attempts: fCur.attempts + 1,
        correct: fCur.correct,
        totalMs: fCur.totalMs + Math.min(15000, performance.now() - s.questionStartPerf),
      };

      s.attemptCount += 1;
      s.combo = 0;
      const pen = saveData.difficulty === 'yasashii' ? Math.min(0.8, loadout.missPenaltySec) : loadout.missPenaltySec;
      s.timeLeft = Math.max(0, s.timeLeft - pen);

      const rec: MistakeRecord = {
        a: currentQ.a,
        b: currentQ.b,
        ans: currentQ.answer,
        yours: val,
        reading: currentQ.reading,
      };
      s.mistakes.push(rec);

      setAttemptCount(s.attemptCount);
      setCombo(0);
      setTimeLeft(s.timeLeft);
      setMistakes([...s.mistakes]);
      setInputBuffer('');

      soundEngine.playMiss();
      pushFloat(`-${pen.toFixed(1)}秒！ ${currentQ.reading}`, '#FF6B61');

      if (s.timeLeft <= 0) {
        finishBattle(false);
      }
    },
    [finishBattle, loadout.missPenaltySec, pushFloat, saveData.difficulty],
  );

  const submitAnswer = useCallback(
    (rawBuffer: string) => {
      if (stateRef.current.ougiPaused || !question || !rawBuffer) return;
      const val = Number(rawBuffer);
      if (val === question.answer) {
        handleCorrectSlash(question, enemies);
      } else {
        handleMiss(question, val);
      }
    },
    [enemies, handleCorrectSlash, handleMiss, question],
  );

  const handleDigitInput = useCallback(
    (digit: string) => {
      if (stateRef.current.finished || stateRef.current.ougiPaused || !question) return;
      soundEngine.playKey();

      const nextBuf = inputBuffer.length >= 2 ? digit : inputBuffer + digit;
      setInputBuffer(nextBuf);

      if (inputMode === 'auto') {
        const val = Number(nextBuf);
        if (val === question.answer) {
          handleCorrectSlash(question, enemies);
        } else if (nextBuf.length >= question.expectedDigits) {
          handleMiss(question, val);
        }
      }
    },
    [enemies, handleCorrectSlash, handleMiss, inputBuffer, inputMode, question],
  );

  const handleOugiActivate = useCallback(() => {
    const s = stateRef.current;
    if (s.finished || s.ougiPaused || s.ougiCharge < loadout.ougiCost || !question) return;

    s.ougiPaused = true;
    s.ougiCharge = 0;
    setOugiCharge(0);

    const ougiType = loadout.tsuba.ougiType;
    const isBossFight = enemies.some((e) => e.isBoss);
    const dmg = loadout.ougiPowerTotal;

    const summaryParts: string[] = [];
    if (isBossFight) {
      summaryParts.push(`主へ ${dmg} ダメージ`);
    } else {
      summaryParts.push('妖魔一掃');
    }
    if (ougiType === 'raijin_freeze') summaryParts.push('時止め 3.5秒');
    if (ougiType === 'youko_charm') summaryParts.push('討伐＋3・レア招来');
    if (loadout.ougiTimeTotal > 0) summaryParts.push(`時間＋${loadout.ougiTimeTotal.toFixed(1)}秒`);

    soundEngine.playOugi(ougiType);
    setOugiCutscene({ summary: summaryParts.join(' ／ ') });

    window.setTimeout(() => {
      setOugiCutscene(null);
      s.ougiPaused = false;
      lastTickRef.current = performance.now();
      s.questionStartPerf = performance.now();
      if (s.finished) return;

      spawnSlashVfx(Math.max(12, s.combo), true);

      if (loadout.ougiTimeTotal > 0) {
        s.timeLeft += loadout.ougiTimeTotal;
        setTimeLeft(s.timeLeft);
      }

      if (ougiType === 'raijin_freeze') {
        s.freezeLeft = 3.5;
        setFreezeLeft(3.5);
      }
      if (ougiType === 'youko_charm') {
        s.charmNextWave = true;
        s.koCount += 3;
        setKoCount(s.koCount);
      }

      pushFloat(`奥義！${loadout.tsuba.ougiName}`, loadout.saya.trailTint);

      if (isBossFight && s.boss) {
        s.boss.hp -= dmg;
        setBossHitTick((t) => t + 1);
        if (s.boss.hp > 0) {
          setBoss({ ...s.boss });
          pushFloat(`奥義 ${dmg}ダメージ！`, '#FFD166');
        } else {
          s.koCount += 1;
          s.bossesDefeatedInRun += 1;
          s.killCounts[s.boss.id] = (s.killCounts[s.boss.id] || 0) + 1;
          if (s.boss.divine) {
            s.divineDefeated = true;
            setDivineDefeated(true);
          }
          setKoCount(s.koCount);
          soundEngine.playBossFanfare();

          if (mode === 'shugyo') {
            setBoss(null);
            triggerVictoryBanner('奥義・主撃破！', '修練達成！');
            window.setTimeout(() => finishBattle(true), 680);
            return;
          }
          if (mode === 'bossrush') {
            s.timeLeft += 10.0;
            setTimeLeft(s.timeLeft);
            triggerVictoryBanner('奥義・主撃破！＋10.0秒', '次なる試練へ！');
          } else {
            triggerVictoryBanner('奥義・昇格ボス撃破！', '群れ討伐再開！');
            setThemeClass(baseStageThemeRef.current);
            soundEngine.startBgm('hyakki');
          }
          s.boss = null;
          s.bossSpawned = false;
          setBoss(null);
          setBossSpawned(false);
          const nextIsBoss = spawnWave();
          generateNextQuestion(nextIsBoss);
          if (mode === 'bossrush') {
            soundEngine.startBgm(pickBgmForCurrentState(nextIsBoss, Boolean(stateRef.current.boss?.divine)));
          }
          return;
        }
      } else {
        const cleared = Math.max(2, enemies.length);
        s.koCount += cleared;
        enemies.forEach((en) => {
          s.killCounts[en.id] = (s.killCounts[en.id] || 0) + 1;
        });
        setKoCount(s.koCount);
        spawnSplitAnimation(enemies);
        const nextIsBoss = spawnWave();
        generateNextQuestion(nextIsBoss);
      }
    }, 1420);
  }, [
    enemies,
    finishBattle,
    generateNextQuestion,
    loadout,
    mode,
    pickBgmForCurrentState,
    pushFloat,
    question,
    spawnSlashVfx,
    spawnSplitAnimation,
    spawnWave,
    triggerVictoryBanner,
  ]);

  // PC Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (stateRef.current.finished || stateRef.current.ougiPaused) return;
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigitInput(e.key);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (inputMode === 'manual') {
          submitAnswer(inputBuffer);
        }
      } else if (e.key === 'Backspace' || e.key === 'Escape' || e.key.toLowerCase() === 'c') {
        e.preventDefault();
        soundEngine.playKey();
        setInputBuffer('');
      } else if (e.key === 'Shift' || e.key.toLowerCase() === 'o') {
        if (stateRef.current.ougiCharge >= loadout.ougiCost) {
          e.preventDefault();
          handleOugiActivate();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigitInput, handleOugiActivate, inputBuffer, inputMode, loadout.ougiCost, submitAnswer]);

  const toggleBattleInputMode = () => {
    const next: InputMode = inputMode === 'manual' ? 'auto' : 'manual';
    setInputMode(next);
    onUpdateSaveData((prev) => ({ ...prev, inputMode: next }));
  };

  const acc = attemptCount > 0 ? Math.round((correctCount / attemptCount) * 100) : 0;
  const cleaveCap = getCleaveCount(combo);
  const ougiReady = ougiCharge >= loadout.ougiCost;
  const ougiPct = Math.min(100, Math.round((ougiCharge / loadout.ougiCost) * 100));
  const isBossEnraged = Boolean(boss && boss.hp <= Math.ceil(boss.maxHp / 2));

  const reqCorrect = saveData.difficulty === 'yasashii' ? 9 : 12;
  const reqCombo = saveData.difficulty === 'yasashii' ? 4 : 6;

  return (
    <main
      key={`shake-${shakeTick > 0 ? 'active' : 'init'}`}
      className={`flex-1 flex flex-col justify-between py-1.5 space-y-2 max-w-[520px] w-full mx-auto ${
        shakeTick > 0 ? 'big-shake' : ''
      }`}
    >
      {/* Top Battle HUD */}
      <div className="bg-[#0E111A]/95 border border-[#E5B24C]/45 rounded-xl px-2.5 py-2 flex items-center justify-between gap-2 shadow-lg">
        <div className="flex items-center gap-2.5">
          <div
            className={`px-2.5 py-1 rounded-lg border text-center min-w-[66px] ${
              ougiCutscene
                ? 'bg-[#2C1C08] border-[#FFD166]'
                : freezeLeft > 0
                ? 'bg-[#10253A] border-[#7CF6FF]'
                : timeLeft <= 10
                ? 'bg-[#360E12] border-[#FF4D42]'
                : 'bg-[#07090F] border-[#E5B24C]/70'
            }`}
          >
            <div className="text-[9px] font-bold text-[#E5C17A] leading-none">
              {ougiCutscene ? (
                '奥義停止'
              ) : freezeLeft > 0 ? (
                '時止め中'
              ) : (
                <RubyText kanji="残り" reading="のこ" showRuby={saveData.showRuby} />
              )}
            </div>
            <div
              className={`text-lg font-black leading-tight tabular-nums ${
                ougiCutscene
                  ? 'text-[#FFD166]'
                  : freezeLeft > 0
                  ? 'text-[#7CF6FF]'
                  : timeLeft <= 10
                  ? 'text-[#FF6B61]'
                  : 'text-[#FFF7E2]'
              }`}
            >
              {freezeLeft > 0 ? `❄ ${freezeLeft.toFixed(1)}` : timeLeft.toFixed(1)}
            </div>
          </div>

          <div>
            <div className="text-[10px] text-[#B5BFD9] leading-none">
              <RubyText kanji="討伐数" reading="とうばつすう" showRuby={saveData.showRuby} />
            </div>
            <div className="text-lg font-black leading-tight text-[#FFF7E2] tabular-nums">{koCount}</div>
          </div>
        </div>

        <div className="text-center min-w-0 flex-1">
          <div className="text-[11px] font-black text-[#FFD166] truncate">
            {mode === 'shugyo' ? (
              bossSpawned && boss ? (
                `【${boss.name}】HP ${boss.hp}/${boss.maxHp}`
              ) : (
                `主出現：正${correctCount}/${reqCorrect}・率${acc}%・連${combo}/${reqCombo}`
              )
            ) : mode === 'bossrush' ? (
              rushDivineSpawned ? (
                '神域の主 討伐で Sランク！'
              ) : (
                `残り主：${rushRemainingCount}体（全撃破で神域ボス）`
              )
            ) : mode === 'nigate' ? (
              `苦手克服特訓・正答率 ${acc}%`
            ) : (
              `正答率 ${acc}% ／ 最大 ${maxCombo}連撃`
            )}
          </div>
          <div className="text-[10px] text-[#B5BFD9] truncate">
            {mode === 'shugyo'
              ? `修行：${dan}の段（${DAN_STAGE_INFO[dan]?.title || ''}）`
              : mode === 'bossrush'
              ? 'ボスラッシュ'
              : mode === 'nigate'
              ? '弱点集中斬り'
              : '百鬼夜行'}
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-xs font-black text-[#FF6B61] tabular-nums">{combo} COMBO</div>
          <div className="text-[10px] font-bold text-[#FFD166]">
            {cleaveCap > 1 ? `最大${cleaveCap}体斬り` : '1体斬り'}
          </div>
        </div>
      </div>

      {/* Stage Box */}
      <div
        className={`relative rounded-2xl border-2 min-h-[238px] px-3 py-2.5 flex flex-col justify-between overflow-hidden ${themeClass} ${
          themeClass === 'stage-theme-boss'
            ? 'border-[#FF4D42]'
            : themeClass === 'stage-theme-divine'
            ? 'border-[#FFF3C4]'
            : 'border-[#E5B24C]/55'
        }`}
      >
        {/* Background Moon & Torii */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute right-5 top-2.5 w-14 h-14 rounded-full opacity-85"
            style={{ background: 'radial-gradient(circle at 35% 35%, #FFF9DC, #E5B24C)' }}
          />
          <svg className="absolute left-3 bottom-10 opacity-20" width="84" height="72" viewBox="0 0 86 74" fill="#FF3D38">
            <path d="M4 10 Q43 18 82 10 L78 18 Q43 24 8 18 Z" />
            <rect x="12" y="24" width="62" height="5" />
            <rect x="23" y="16" width="7" height="58" />
            <rect x="56" y="16" width="7" height="58" />
          </svg>
        </div>

        {/* Slash Beams & Ougi Particles */}
        {vfxList.map((vfx) => (
          <React.Fragment key={vfx.id}>
            {vfx.ringColor && (
              <div
                className="ougi-ring"
                style={{
                  border: `5px solid ${vfx.ringColor}`,
                  boxShadow: `0 0 36px ${vfx.ringColor}, inset 0 0 24px ${vfx.ringColor}`,
                }}
              />
            )}
            {vfx.beams.map((b, idx) => (
              <div
                key={idx}
                className={`slash-beam ${b.cls}`}
                style={{ background: b.bg, boxShadow: b.glow }}
              />
            ))}
            {vfx.sparks.map((sp, idx) => (
              <div
                key={idx}
                className="over-spark"
                style={
                  {
                    '--tx': `${sp.tx}px`,
                    '--ty': `${sp.ty}px`,
                    width: `${sp.size}px`,
                    height: `${sp.size}px`,
                    background: sp.color,
                    boxShadow: `0 0 10px ${sp.color}`,
                    borderRadius:
                      sp.shape === 'circle'
                        ? '9999px'
                        : sp.shape === 'petal'
                        ? '80% 0 80% 0'
                        : '2px',
                    clipPath:
                      sp.shape === 'diamond'
                        ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                        : sp.shape === 'spark'
                        ? 'polygon(50% 0%, 64% 36%, 100% 50%, 64% 64%, 50% 100%, 36% 64%, 0% 50%, 36% 36%)'
                        : undefined,
                  } as React.CSSProperties
                }
              />
            ))}
          </React.Fragment>
        ))}

        {/* Floating Feedback Text */}
        {floatPops.map((p) => (
          <div key={p.id} className="float-score text-lg sm:text-xl" style={{ color: p.color }}>
            {p.text}
          </div>
        ))}

        {/* Boss Victory Flash Banner */}
        {victoryBanner && (
          <div className="absolute inset-0 z-40 bg-[#090A0F]/65 flex items-center justify-center pointer-events-none">
            <div className="bg-[#090A0F]/95 border-2 border-[#FFD166] rounded-2xl px-6 py-3 text-center shadow-[0_0_32px_rgba(255,209,102,0.85)]">
              <div className="font-wafu text-2xl font-extrabold text-[#FFD166] tracking-widest">
                {victoryBanner.title}
              </div>
              <div className="text-xs font-black text-[#7CF6FF] mt-0.5">{victoryBanner.sub}</div>
            </div>
          </div>
        )}

        {/* Top Stage Info & Boss HP Bar */}
        <div className="relative z-20 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold">
            <span className="text-[#FFD166]">
              {boss?.divine ? '神域の主' : boss ? '主戦（強敵）' : '通常討伐'}
              {isBossEnraged ? ' · 怒り覚醒' : ''}
            </span>
            <span className="text-[#E5EFE2]/80">出現：{enemies.length}体</span>
          </div>

          {boss && (
            <div className="bg-[#07090F]/90 border border-[#FF4D42] rounded-lg px-2.5 py-1">
              <div className="flex items-center justify-between text-[10px] font-black mb-0.5">
                <span className="text-[#FF8C82]">{boss.name}</span>
                <span className="text-[#FFD166] tabular-nums">
                  {Math.max(0, boss.hp)} / {boss.maxHp}
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#26090D] rounded-full overflow-hidden border border-[#7A1920]">
                <div
                  className="h-full bg-gradient-to-r from-[#FF3B24] via-[#FF7B47] to-[#FFD166] transition-all duration-150"
                  style={{ width: `${Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100))}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Enemy Visuals + Split Death Ghosts */}
        <div className="relative z-20 flex items-end justify-center gap-2 pt-1 pb-2 min-h-[120px]">
          {splitGhosts.map((g) => (
            <div key={g.id} className="relative w-16 h-16 pointer-events-none">
              <div className="absolute inset-0 overflow-hidden split-left" style={{ clipPath: 'inset(0 50% 0 0)' }}>
                <YokaiArt variant={g.variant} sizeClass="w-16 h-16" />
              </div>
              <div className="absolute inset-0 overflow-hidden split-right" style={{ clipPath: 'inset(0 0 0 50%)' }}>
                <YokaiArt variant={g.variant} sizeClass="w-16 h-16" />
              </div>
            </div>
          ))}

          {enemies.map((en, idx) => (
            <div
              key={`${en.id}-${idx}`}
              className={`flex flex-col items-center ${en.isBoss && bossHitTick > 0 ? 'boss-hit-flash' : 'enemy-idle'}`}
            >
              <YokaiArt
                variant={en.variant}
                sizeClass={en.isBoss ? (boss?.divine ? 'w-32 h-32' : 'w-28 h-28') : 'w-20 h-20'}
                enraged={en.isBoss && isBossEnraged}
              />
              <span
                className={`text-[10px] font-black px-2 py-0.5 rounded -mt-1 ${
                  en.isBoss
                    ? 'bg-[#6B0D0D] text-[#FFD166] border border-[#FFD166]'
                    : 'bg-[#07090F]/85 text-[#F5EFE2] border border-[#495782]'
                }`}
              >
                {en.name}
              </span>
            </div>
          ))}
        </div>

        {/* Question & Input Box */}
        <div className="relative z-20 bg-[#07090F]/95 border-2 border-[#E5B24C] rounded-xl px-3.5 py-2 shadow-[0_6px_18px_rgba(0,0,0,0.9)]">
          {question?.isMissingFactor && (
            <div className="text-[10px] font-black text-[#7CF6FF] mb-0.5">
              封印の術！ □ に入る数を答えよ
            </div>
          )}
          <div className="flex items-center justify-between gap-2">
            <div className="text-2xl sm:text-3xl font-black tracking-wider text-[#FFF7E2] tabular-nums">
              {question?.displayText || '1 × 1 = ?'}
            </div>
            <div className="flex items-center gap-2">
              {saveData.difficulty === 'yasashii' && question && (
                <span className="text-[10px] text-[#E5C17A] hidden sm:inline">{question.reading.split(' ')[0]}…</span>
              )}
              <div className="bg-[#161C2E] border border-[#E5B24C] rounded-lg px-3 py-0.5 text-xl font-black tracking-widest text-[#FFD166] min-w-[62px] text-center tabular-nums">
                {inputBuffer || '--'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ougi Gauge & Input Mode Quick Switch */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex-1 bg-[#0E111A] border border-[#2E3854] rounded-xl px-3 py-1.5">
          <div className="flex items-center justify-between text-[10px] font-bold mb-1">
            <span className={ougiReady ? 'text-[#FFD166] font-black' : 'text-[#B5BFD9]'}>
              奥義：{loadout.tsuba.ougiName}
            </span>
            <span className="text-[#E5C17A] tabular-nums">
              {ougiReady ? '発動可能！' : `${ougiCharge}/${loadout.ougiCost}`}
            </span>
          </div>
          <div className="w-full h-2 bg-[#1A2033] rounded-full overflow-hidden">
            <div
              className="h-full transition-all duration-150"
              style={{
                width: `${ougiPct}%`,
                background: ougiReady
                  ? `linear-gradient(90deg, ${loadout.tsuba.zanTop}, #FFD166)`
                  : loadout.tsuba.tsubaBorder,
              }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={toggleBattleInputMode}
          className="px-3 py-2 rounded-xl text-[11px] font-black border border-[#495782] bg-[#161C2E] text-[#FFF7E2] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {inputMode === 'auto' ? '⚡ 一閃オート' : '⚔️ 手動「斬」'}
        </button>
      </div>

      {/* Circular Tsuba Keypad */}
      <div className="relative w-[320px] h-[290px] mx-auto">
        <div
          className="relative w-[286px] h-[286px] mx-auto rounded-full transition-all duration-200"
          style={{
            background:
              'radial-gradient(circle at center, rgba(229, 178, 76, 0.14) 0%, rgba(217, 43, 43, 0.08) 46%, transparent 47%), radial-gradient(circle at center, #1B2133 0%, #0E121D 76%, #07090F 100%)',
            border: `3.5px solid ${loadout.tsuba.tsubaBorder}`,
            boxShadow: `0 0 26px rgba(0,0,0,0.85), 0 0 20px ${loadout.tsuba.tsubaGlow}, inset 0 0 20px ${loadout.tsuba.tsubaGlow}`,
          }}
        >
          <TsubaPatternOverlay pattern={loadout.tsuba.svgPattern} color={loadout.tsuba.tsubaBorder} />
          <div
            className="absolute inset-3.5 rounded-full pointer-events-none"
            style={{ border: `1.5px dashed ${loadout.tsuba.tsubaGuide}` }}
          />

          {CIRCLE_DIGITS.map((digit, i) => {
            const deg = -90 + i * 36;
            const rad = (deg * Math.PI) / 180;
            const x = Math.round(143 + 110 * Math.cos(rad));
            const y = Math.round(143 + 110 * Math.sin(rad));
            return (
              <button
                key={digit}
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleDigitInput(digit);
                }}
                className="absolute w-12 h-12 -ml-6 -mt-6 rounded-full flex items-center justify-center text-lg font-black text-[#FFF7E2] active:scale-90 transition-transform cursor-pointer"
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  background: 'linear-gradient(155deg, #27304A, #121726)',
                  border: `2px solid ${loadout.tsuba.tsubaBorder}`,
                  boxShadow: '0 3px 0 #07090F',
                }}
              >
                {digit}
              </button>
            );
          })}

          {/* Center Zan Button */}
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              if (inputMode === 'manual') {
                submitAnswer(inputBuffer);
              } else if (ougiReady) {
                handleOugiActivate();
              }
            }}
            aria-label="斬る"
            className="absolute left-1/2 top-1/2 w-[98px] h-[98px] -ml-[49px] -mt-[49px] rounded-full flex flex-col items-center justify-center text-[#FFFDF7] active:scale-95 transition-transform cursor-pointer"
            style={{
              background: `radial-gradient(circle at 35% 28%, ${loadout.tsuba.zanTop}, ${loadout.tsuba.zanMid} 74%, #240404)`,
              border: `3.5px solid ${ougiReady ? '#FFF7E2' : loadout.tsuba.tsubaBorder}`,
              boxShadow: `0 5px 0 #1C0303, 0 0 ${ougiReady ? '32px' : '22px'} ${
                ougiReady ? loadout.saya.trailTint : loadout.tsuba.tsubaGlow
              }`,
            }}
          >
            <span className="font-wafu text-3xl font-extrabold leading-none tracking-widest">
              {inputMode === 'auto' && ougiReady ? '奥義' : '斬'}
            </span>
            <span className="text-[9px] font-bold text-[#FFE8B3] mt-1">
              {inputMode === 'auto' ? (ougiReady ? 'タップ発動' : 'オート中') : 'けってい'}
            </span>
          </button>
        </div>

        {/* Ougi Trigger Button (left bottom) when ready */}
        <button
          type="button"
          disabled={!ougiReady}
          onPointerDown={(e) => {
            e.preventDefault();
            handleOugiActivate();
          }}
          className={`absolute left-0 bottom-1 w-14 h-14 rounded-full flex flex-col items-center justify-center text-[10px] font-black transition-all cursor-pointer ${
            ougiReady
              ? 'bg-gradient-to-b from-[#FFD166] to-[#B45309] text-[#090A0F] border-2 border-[#FFF7E2] shadow-[0_0_20px_rgba(255,209,102,0.85)] scale-105'
              : 'bg-[#121624] text-[#6E7896] border border-[#2A334D] opacity-65'
          }`}
        >
          <span className="font-wafu text-sm font-extrabold leading-none">奥義</span>
          <span className="text-[9px] mt-0.5">{ougiReady ? '発動' : `${ougiCharge}/${loadout.ougiCost}`}</span>
        </button>

        {/* Clear Button (right bottom) */}
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            soundEngine.playKey();
            setInputBuffer('');
          }}
          className="absolute right-0 bottom-1 w-14 h-14 rounded-full flex flex-col items-center justify-center text-xs font-black text-[#FFE7B0] active:scale-95 transition-transform cursor-pointer"
          style={{
            background: 'linear-gradient(160deg, #333D5C, #191F33)',
            border: `2px solid ${loadout.tsuba.tsubaBorder}`,
            boxShadow: '0 4px 0 #07090F',
          }}
        >
          <span>けす</span>
          <span className="text-[9px] text-[#E5B24C]">(C)</span>
        </button>
      </div>

      {/* Retreat Action */}
      <div className="text-center pb-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.stopBgm();
            onRetreat();
          }}
          className="text-xs font-bold text-[#9AA5C4] hover:text-[#FFF7E2] underline cursor-pointer"
        >
          <RubyText kanji="撤退" reading="てったい" showRuby={saveData.showRuby} />する
        </button>
      </div>

      {/* Boss Cutin Overlay */}
      {cutinBanner && (
        <div className="fixed inset-0 z-50 bg-[#05060C]/90 flex items-center justify-center p-4 pointer-events-none boss-cutin-overlay">
          <div
            className={`w-full max-w-md py-5 px-4 text-center border-y-4 ${
              cutinBanner.divine
                ? 'bg-gradient-to-r from-[#2A1B54] via-[#120E24] to-[#2A1B54] border-[#FFF3C4]'
                : 'bg-gradient-to-r from-[#5C0909] via-[#1B090E] to-[#5C0909] border-[#FFD166]'
            } shadow-[0_0_46px_rgba(255,209,102,0.85)]`}
          >
            <div className="text-xs font-black tracking-[0.25em] text-[#FFD166]">
              {cutinBanner.divine ? '神域降臨・最恐の主' : '強敵現界'}
            </div>
            <div className="font-wafu text-2xl sm:text-3xl font-extrabold text-[#FFF7E2] tracking-wider mt-1">
              {cutinBanner.title}
            </div>
            <div className="text-xs font-bold text-[#FFE8B3] mt-1">{cutinBanner.sub}</div>
          </div>
        </div>
      )}

      {/* Cinematic Ougi Cutscene Overlay */}
      {ougiCutscene && <OugiCutscene loadout={loadout} effectSummary={ougiCutscene.summary} />}
    </main>
  );
};
