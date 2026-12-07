import { SAYAS, SWORDS, TSUBAS } from '../data/catalog';
import { SaveData, SayaDef, SwordDef, TsubaDef } from '../types/game';

const STORAGE_KEY = 'kuku_zan_guren_v5';

export function getDefaultSaveData(): SaveData {
  return {
    clearedDans: [],
    unlockedSwords: ['guren'],
    equippedSword: 'guren',
    unlockedTsubas: ['tsuba_kiku'],
    equippedTsuba: 'tsuba_kiku',
    unlockedSayas: ['saya_urushi'],
    equippedSaya: 'saya_urushi',
    unlockedTreasures: [],
    seenYokaiIds: [],
    yokaiKillCounts: {},
    totalKoAllTime: 0,
    hyakkiRanking: [],
    bossRushRanking: [],
    factStats: {},
    inputMode: 'manual',
    difficulty: 'futsuu',
    showRuby: true,
    soundEnabled: true,
  };
}

export function loadSaveData(): SaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('kuku_zan_guren_v4');
    if (!raw) return getDefaultSaveData();
    const parsed = JSON.parse(raw);
    const def = getDefaultSaveData();
    return {
      ...def,
      clearedDans: Array.isArray(parsed.clearedDans) ? parsed.clearedDans : def.clearedDans,
      unlockedSwords: Array.isArray(parsed.unlockedSwords) ? parsed.unlockedSwords : def.unlockedSwords,
      equippedSword: parsed.equippedSword || def.equippedSword,
      unlockedTsubas: Array.isArray(parsed.unlockedTsubas) ? parsed.unlockedTsubas : def.unlockedTsubas,
      equippedTsuba: parsed.equippedTsuba || def.equippedTsuba,
      unlockedSayas: Array.isArray(parsed.unlockedSayas) ? parsed.unlockedSayas : def.unlockedSayas,
      equippedSaya: parsed.equippedSaya || def.equippedSaya,
      unlockedTreasures: Array.isArray(parsed.unlockedTreasures) ? parsed.unlockedTreasures : def.unlockedTreasures,
      seenYokaiIds: Array.isArray(parsed.seenYokaiIds) ? parsed.seenYokaiIds : def.seenYokaiIds,
      yokaiKillCounts: parsed.yokaiKillCounts && typeof parsed.yokaiKillCounts === 'object' ? parsed.yokaiKillCounts : {},
      totalKoAllTime: Number(parsed.totalKoAllTime) || 0,
      hyakkiRanking: Array.isArray(parsed.hyakkiRanking) ? parsed.hyakkiRanking : [],
      bossRushRanking: Array.isArray(parsed.bossRushRanking) ? parsed.bossRushRanking : [],
      factStats: parsed.factStats && typeof parsed.factStats === 'object' ? parsed.factStats : {},
      inputMode: parsed.inputMode === 'auto' ? 'auto' : 'manual',
      difficulty:
        parsed.difficulty === 'yasashii' || parsed.difficulty === 'kensei' ? parsed.difficulty : 'futsuu',
      showRuby: typeof parsed.showRuby === 'boolean' ? parsed.showRuby : true,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
  } catch {
    return getDefaultSaveData();
  }
}

export function persistSaveData(data: SaveData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota error
  }
}

export interface ResolvedLoadout {
  sword: SwordDef;
  tsuba: TsubaDef;
  saya: SayaDef;
  ougiCost: number;
  ougiPowerTotal: number;
  ougiTimeTotal: number;
  missPenaltySec: number;
  bossBonusDmg: number;
  comboTimeBonusPer5: number;
  rareRateMult: number;
  combinedSummary: string;
}

export function resolveLoadout(data: SaveData): ResolvedLoadout {
  const sword = SWORDS.find((s) => s.id === data.equippedSword) || SWORDS[0];
  const tsuba = TSUBAS.find((t) => t.id === data.equippedTsuba) || TSUBAS[0];
  const saya = SAYAS.find((sy) => sy.id === data.equippedSaya) || SAYAS[0];

  const baseOugiPower =
    tsuba.ougiType === 'guren_flash' ? 4 : tsuba.ougiType === 'youko_charm' ? 3 : 2;
  const ougiPowerTotal =
    baseOugiPower + (sword.passive.ougiPowerBonus || 0) + saya.ougiPowerBonus;

  const baseOugiTime = tsuba.ougiType === 'hyouka_time' ? 6.0 : 0;
  const ougiTimeTotal = baseOugiTime + saya.ougiTimeBonus;

  const missPenaltySec = sword.passive.missPenaltySec ?? 1.5;
  const bossBonusDmg = sword.passive.bossBonusDmg ?? 0;
  const comboTimeBonusPer5 = sword.passive.comboTimeBonusPer5 ?? 0;
  const rareRateMult = sword.passive.rareRateMult ?? 1;

  const summaryParts = [
    `奥義「${tsuba.ougiName}」（必要${saya.ougiCost}連撃）`,
    sword.skillDesc,
  ];

  return {
    sword,
    tsuba,
    saya,
    ougiCost: saya.ougiCost,
    ougiPowerTotal,
    ougiTimeTotal,
    missPenaltySec,
    bossBonusDmg,
    comboTimeBonusPer5,
    rareRateMult,
    combinedSummary: summaryParts.join(' ／ '),
  };
}

export function getWeakFacts(factStats: Record<string, { attempts: number; correct: number; totalMs: number }>): Array<{ a: number; b: number; acc: number; avgMs: number }> {
  const list: Array<{ a: number; b: number; acc: number; avgMs: number; score: number }> = [];
  for (let a = 1; a <= 9; a++) {
    for (let b = 1; b <= 9; b++) {
      const st = factStats[`${a}x${b}`];
      if (!st || st.attempts === 0) continue;
      const acc = st.correct / st.attempts;
      const avgMs = st.totalMs / st.attempts;
      if (acc < 0.9 || avgMs > 3200) {
        list.push({
          a,
          b,
          acc: Math.round(acc * 100),
          avgMs: Math.round(avgMs),
          score: (1 - acc) * 100 + avgMs / 100,
        });
      }
    }
  }
  return list.sort((x, y) => y.score - x.score);
}
