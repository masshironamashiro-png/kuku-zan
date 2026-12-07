import { BossDef, SayaDef, StageThemeKey, SwordDef, TreasureDef, TsubaDef, YokaiDef } from '../types/game';

export const STAGE_THEMES: StageThemeKey[] = [
  'stage-theme-moon',
  'stage-theme-guren',
  'stage-theme-bamboo',
  'stage-theme-abyss',
];

export const DAN_STAGE_INFO: Record<number, { title: string; theme: StageThemeKey }> = {
  1: { title: '月夜の鳥居', theme: 'stage-theme-moon' },
  2: { title: '紅蓮の炎陣', theme: 'stage-theme-guren' },
  3: { title: '竹林の疾風', theme: 'stage-theme-bamboo' },
  4: { title: '紫電の雷雲', theme: 'stage-theme-abyss' },
  5: { title: '古寺の書院', theme: 'stage-theme-moon' },
  6: { title: '鋼鉄の城砦', theme: 'stage-theme-guren' },
  7: { title: '深淵の闇夜', theme: 'stage-theme-abyss' },
  8: { title: '嵐山の天狗道', theme: 'stage-theme-bamboo' },
  9: { title: '紅蓮魔王城', theme: 'stage-theme-guren' },
};

export const SWORDS: SwordDef[] = [
  {
    id: 'guren',
    name: '紅蓮の刀',
    attr: '炎斬・均衡',
    skillLabel: '紅蓮の型',
    skillDesc: '奥義の基礎威力＋1（扱いやすい標準刀）',
    colors: ['#FFFFFF', '#FFD166', '#FF3B24'],
    baseFreq: 523.25,
    unlockHint: '初期装備',
    passive: { ougiPowerBonus: 1 },
  },
  {
    id: 'raimei',
    name: '雷鳴の太刀',
    attr: '紫電・疾風',
    skillLabel: '疾風迅雷',
    skillDesc: '5連撃ごとに残り時間＋0.6秒',
    colors: ['#FFFFFF', '#7CF6FF', '#A855F7'],
    baseFreq: 659.25,
    unlockHint: '修行を3段制覇で獲得',
    passive: { comboTimeBonusPer5: 0.6 },
  },
  {
    id: 'hyouka',
    name: '氷華の剣',
    attr: '蒼氷・守護',
    skillLabel: '明鏡止水',
    skillDesc: '誤答時の時間減少を -1.5秒 → -0.7秒 に軽減',
    colors: ['#FFFFFF', '#A5F3FC', '#38BDF8'],
    baseFreq: 587.33,
    unlockHint: '百鬼夜行でAランク以上で獲得',
    passive: { missPenaltySec: 0.7 },
  },
  {
    id: 'youko',
    name: '妖狐の魔剣',
    attr: '狐火・招福',
    skillLabel: '妖狐の導き',
    skillDesc: '希少・隠し妖怪の出現率が大幅アップ（2.5倍）',
    colors: ['#FFD166', '#FF4D42', '#F472B6'],
    baseFreq: 783.99,
    unlockHint: '修行を全9段制覇で獲得',
    passive: { rareRateMult: 2.5 },
  },
  {
    id: 'rush_blade',
    name: '覇王の断罪刀',
    attr: '金閃・剛剣',
    skillLabel: '主砕き',
    skillDesc: '強敵・主への通常ダメージ＋1',
    colors: ['#FFF7E2', '#FFD166', '#FF2A55'],
    baseFreq: 880.0,
    unlockHint: 'ボスラッシュで討伐20体以上で獲得',
    passive: { bossBonusDmg: 1 },
  },
  {
    id: 'shinken_all',
    name: '完全制覇・紅蓮神剣',
    attr: '神域・極み',
    skillLabel: '神域剣聖',
    skillDesc: '主へのダメージ＋1・5連撃＋0.5秒・誤答減半減',
    colors: ['#FFD166', '#7CF6FF', '#FF4D42'],
    baseFreq: 987.77,
    unlockHint: '全9段制覇＋百鬼S＋ボスラッシュSで獲得',
    passive: { bossBonusDmg: 1, comboTimeBonusPer5: 0.5, missPenaltySec: 0.8, ougiPowerBonus: 1 },
  },
];

export const TSUBAS: TsubaDef[] = [
  {
    id: 'tsuba_kiku',
    name: '黄金菊鍔',
    patternName: '十六菊紋・金箔',
    tsubaBorder: '#E5B24C',
    tsubaGlow: 'rgba(229, 178, 76, 0.36)',
    tsubaGuide: 'rgba(229, 178, 76, 0.42)',
    zanTop: '#FF4B40',
    zanMid: '#B31515',
    ougiType: 'guren_flash',
    ougiName: '紅蓮・天翔一閃',
    ougiDesc: '出現中の妖怪を一掃＆主の体力を大きく削る（基礎4ダメ）',
    unlockHint: '初期装備',
    svgPattern: 'kiku',
  },
  {
    id: 'tsuba_raimon',
    name: '紫電雷紋鍔',
    patternName: '雷神巴紋・紫電',
    tsubaBorder: '#C084FC',
    tsubaGlow: 'rgba(168, 85, 247, 0.44)',
    tsubaGuide: 'rgba(124, 246, 255, 0.45)',
    zanTop: '#A855F7',
    zanMid: '#4C1D95',
    ougiType: 'raijin_freeze',
    ougiName: '雷神・時止め連斬',
    ougiDesc: '3.5秒間タイマーを完全停止＋即座に2体分斬り＆主2ダメ',
    unlockHint: '2の段制覇 または 累計討伐100体で獲得',
    svgPattern: 'raimon',
  },
  {
    id: 'tsuba_yuki',
    name: '六花雪輪鍔',
    patternName: '雪結晶・蒼氷',
    tsubaBorder: '#7CF6FF',
    tsubaGlow: 'rgba(56, 189, 248, 0.44)',
    tsubaGuide: 'rgba(165, 243, 252, 0.45)',
    zanTop: '#38BDF8',
    zanMid: '#0369A1',
    ougiType: 'hyouka_time',
    ougiName: '氷華・時の雫',
    ougiDesc: '残り時間を＋6.0秒回復しつつ妖怪一掃＆主2ダメ',
    unlockHint: '4の段制覇 または 百鬼夜行15連撃で獲得',
    svgPattern: 'yuki',
  },
  {
    id: 'tsuba_sakura',
    name: '桜花狐火鍔',
    patternName: '桜舞狐面・緋色',
    tsubaBorder: '#F472B6',
    tsubaGlow: 'rgba(244, 114, 182, 0.44)',
    tsubaGuide: 'rgba(255, 209, 102, 0.44)',
    zanTop: '#F472B6',
    zanMid: '#9D174D',
    ougiType: 'youko_charm',
    ougiName: '狐火・百鬼魅了',
    ougiDesc: '討伐数＋3ボーナス＆次の妖怪がレア化＆主3ダメ',
    unlockHint: '6の段制覇 または 妖怪図鑑10種発見で獲得',
    svgPattern: 'sakura',
  },
];

export const SAYAS: SayaDef[] = [
  {
    id: 'saya_urushi',
    name: '黒漆金蒔絵鞘',
    visualTheme: '金箔の火の粉',
    particleShape: 'circle',
    trailTint: '#FFD166',
    effectDesc: '標準ゲージ（8連撃で奥義発動可能）',
    unlockHint: '初期装備',
    ougiCost: 8,
    ougiPowerBonus: 0,
    ougiTimeBonus: 0,
  },
  {
    id: 'saya_guren',
    name: '緋色紅蓮鞘',
    visualTheme: '紅蓮の閃光火花',
    particleShape: 'spark',
    trailTint: '#FF4D42',
    effectDesc: '奥義ダメージ＋2（主戦に非常に強力）',
    unlockHint: '5の段制覇 または 百鬼夜行30体討伐で獲得',
    ougiCost: 8,
    ougiPowerBonus: 2,
    ougiTimeBonus: 0,
  },
  {
    id: 'saya_hisui',
    name: '蒼穹氷晶鞘',
    visualTheme: '氷晶の菱形粒子',
    particleShape: 'diamond',
    trailTint: '#7CF6FF',
    effectDesc: '6連撃で奥義発動可能（奥義の回転率が大幅上昇）',
    unlockHint: '誤答0で修行制覇 または 百鬼夜行Aランク以上で獲得',
    ougiCost: 6,
    ougiPowerBonus: 0,
    ougiTimeBonus: 0.5,
  },
  {
    id: 'saya_kongo',
    name: '神域桜花鞘',
    visualTheme: '神域の桜花吹雪',
    particleShape: 'petal',
    trailTint: '#F9A8D4',
    effectDesc: '奥義発動時に時間＋2.0秒＆奥義ダメージ＋1',
    unlockHint: '全9段制覇（ボスラッシュ解放）で獲得',
    ougiCost: 7,
    ougiPowerBonus: 1,
    ougiTimeBonus: 2.0,
  },
];

export const TREASURES: TreasureDef[] = [
  { id: 't_dan1', name: '一ノ段の印籠', from: '1の段ボス撃破', icon: '🏯' },
  { id: 't_dan2', name: '二ノ段の鬼面', from: '2の段ボス撃破', icon: '👹' },
  { id: 't_dan3', name: '三ノ段の羽団扇', from: '3の段ボス撃破', icon: '🪭' },
  { id: 't_dan4', name: '四ノ段の狐火玉', from: '4の段ボス撃破', icon: '🔮' },
  { id: 't_dan5', name: '五ノ段の古文書', from: '5の段ボス撃破', icon: '📜' },
  { id: 't_dan6', name: '六ノ段の鋼鍔', from: '6の段ボス撃破', icon: '⚔️' },
  { id: 't_dan7', name: '七ノ段の龍鱗', from: '7の段ボス撃破', icon: '🐉' },
  { id: 't_dan8', name: '八ノ段の天狗面', from: '8の段ボス撃破', icon: '👺' },
  { id: 't_dan9', name: '九ノ段の紅蓮宝珠', from: '9の段ボス撃破', icon: '💎' },
  { id: 't_hyakki_a', name: '百鬼夜行の鎮魂鈴', from: '百鬼夜行でAランク以上', icon: '🔔' },
  { id: 't_bossrush_clear', name: '覇者討伐の黄金兜', from: 'ボスラッシュで討伐20体以上', icon: '👑' },
  { id: 't_grand_s', name: '剣聖の究極杯', from: '修行全9段制覇＆百鬼S＆ボスラッシュS', icon: '🏆' },
];

export const RANK_TABLE = [
  {
    rank: 'S' as const,
    title: '神域・九九剣聖',
    cond: '修行：主撃破＆率96%以上 ／ 百鬼：討伐58以上＆率94%以上 ／ ボス：神域ボス撃破 または 討伐52以上＆率92%以上',
  },
  {
    rank: 'A' as const,
    title: '達人・紅蓮剣士',
    cond: '修行：主撃破＆率86%以上 ／ 百鬼：討伐36以上＆率85%以上 ／ ボス：討伐32以上＆率84%以上',
  },
  {
    rank: 'B' as const,
    title: '一人前・鬼斬り侍',
    cond: '修行：主撃破 ／ 百鬼：討伐20以上 ／ ボス：討伐16以上',
  },
  {
    rank: 'C' as const,
    title: '修行中・見習い剣士',
    cond: '上記未満',
  },
];

export const YOKAI_CATALOG: YokaiDef[] = [
  { id: 'y_onibi', name: '鬼火', rarity: '通常', hint: '通常出現', variant: 'onibi' },
  { id: 'y_chochin', name: '提灯お化け', rarity: '通常', hint: '通常出現', variant: 'chochin' },
  { id: 'y_karakasa', name: 'からかさ小僧', rarity: '通常', hint: '通常出現', variant: 'karakasa' },
  { id: 'y_hitotsume', name: '一つ目小僧', rarity: '通常', hint: '通常出現', variant: 'hitotsume' },
  { id: 'y_kappa', name: '河童', rarity: '通常', hint: '通常出現', variant: 'kappa' },
  {
    id: 'y_ko_180',
    name: '百戦の鉄面鬼',
    rarity: '討伐解放',
    reqKo: 180,
    chance: 0.14,
    hint: '累計討伐180体以上で低確率出現',
    variant: 'tetsumen',
  },
  {
    id: 'y_ko_400',
    name: '千刃の妖鴉',
    rarity: '討伐解放',
    reqKo: 400,
    chance: 0.12,
    hint: '累計討伐400体以上で低確率出現',
    variant: 'karasu',
  },
  {
    id: 'y_hyakki_1',
    name: '夜行の提灯侍',
    rarity: '百鬼限定',
    modeOnly: 'hyakki',
    chance: 0.14,
    hint: '百鬼夜行で低確率出現',
    variant: 'samurai_lantern',
  },
  {
    id: 'y_hyakki_2',
    name: '影縫いの絡繰猫',
    rarity: '百鬼限定',
    modeOnly: 'hyakki',
    reqCombo: 14,
    chance: 0.12,
    hint: '百鬼夜行で14連撃以上＆低確率出現',
    variant: 'karakuri_cat',
  },
  {
    id: 'y_dan_high',
    name: '業火の狛犬童子',
    rarity: '高段限定',
    minDan: 7,
    chance: 0.15,
    hint: '7〜9の段の修行で低確率出現',
    variant: 'komainu',
  },
  {
    id: 'y_rare_kinu',
    name: '黄金福招き',
    rarity: '超レア',
    chance: 0.018,
    hint: 'ごくまれにひょっこり出現（約1.8%）',
    variant: 'kinu',
  },
  {
    id: 'y_secret_kagura',
    name: '神楽の幻狐',
    rarity: '隠し',
    reqCombo: 18,
    chance: 0.025,
    hint: '18連撃以上＆誤答0で超低確率出現',
    variant: 'kagura',
  },
];

export const BOSS_BY_DAN: Record<number, BossDef> = {
  1: { id: 'b_dan1', name: '一ノ主・白面金毛', sub: '修行1の段ボス', maxHp: 11, variant: 'b_dan1' },
  2: { id: 'b_dan2', name: '二ノ主・双角赤鬼', sub: '修行2の段ボス', maxHp: 11, variant: 'b_dan2' },
  3: { id: 'b_dan3', name: '三ノ主・嵐呼大天狗', sub: '修行3の段ボス', maxHp: 12, variant: 'b_dan3' },
  4: { id: 'b_dan4', name: '四ノ主・紫電雷獣', sub: '修行4の段ボス', maxHp: 13, variant: 'b_dan4' },
  5: { id: 'b_dan5', name: '五ノ主・古文書ぬらり', sub: '修行5の段ボス', maxHp: 13, variant: 'b_dan5' },
  6: { id: 'b_dan6', name: '六ノ主・鋼鉄鎧武者', sub: '修行6の段ボス', maxHp: 14, variant: 'b_dan6' },
  7: { id: 'b_dan7', name: '七ノ主・深淵黒龍', sub: '修行7の段ボス', maxHp: 15, variant: 'b_dan7' },
  8: { id: 'b_dan8', name: '八ノ主・八咫烏将軍', sub: '修行8の段ボス', maxHp: 15, variant: 'b_dan8' },
  9: { id: 'b_dan9', name: '九ノ主・紅蓮大魔王', sub: '修行9の段ボス', maxHp: 16, variant: 'b_dan9' },
};

export const SPECIAL_BOSSES: Record<'hyakki_1' | 'hyakki_2' | 'hyakki_3' | 'rush_divine', BossDef> = {
  hyakki_1: {
    id: 'b_hyakki_1',
    name: '百鬼中堅・影縛り鬼',
    sub: '百鬼夜行昇格ボス（12連撃で出現）',
    maxHp: 10,
    variant: 'b_hyakki_1',
  },
  hyakki_2: {
    id: 'b_hyakki_2',
    name: '百鬼大将・修羅天狗',
    sub: '百鬼夜行昇格ボス（22連撃で出現）',
    maxHp: 13,
    variant: 'b_hyakki_2',
  },
  hyakki_3: {
    id: 'b_hyakki_3',
    name: '百鬼総大将・夜行大鬼',
    sub: '百鬼夜行最高階級ボス（32連撃で出現）',
    maxHp: 16,
    variant: 'b_hyakki_3',
  },
  rush_divine: {
    id: 'b_rush_divine',
    name: '神域の主・天照皇龍',
    sub: 'ボスラッシュ全9主討伐後に現れる神域のボス（撃破でSランク！）',
    maxHp: 18,
    divine: true,
    variant: 'b_rush_divine',
  },
};

const A_NAMES = ['', 'いん', 'に', 'さん', 'し', 'ご', 'ろく', 'しち', 'はち', 'く'];
const B_NAMES = ['', 'いち', 'に', 'さん', 'し', 'ご', 'ろく', 'しち', 'はち', 'く'];

const TENS_NAMES = ['', 'じゅう', 'にじゅう', 'さんじゅう', 'よんじゅう', 'ごじゅう', 'ろくじゅう', 'しちじゅう', 'はちじゅう'];
const ONES_NAMES = ['', 'いち', 'に', 'さん', 'し', 'ご', 'ろく', 'しち', 'はち', 'く'];

export function getKukuReading(a: number, b: number): string {
  const p = a * b;
  const tens = Math.floor(p / 10);
  const ones = p % 10;
  let ansRead = '';
  if (tens === 0) {
    ansRead = ONES_NAMES[ones] || `${p}`;
  } else {
    ansRead = `${TENS_NAMES[tens]}${ONES_NAMES[ones]}`;
  }
  const connector = p < 10 ? 'が ' : ' ';
  const aRead = a === 1 ? 'いん' : A_NAMES[a];
  const bRead = b === 1 ? 'いち' : B_NAMES[b];
  // Special traditional readings for clarity
  if (a === 1 && b === 1) return 'いんいちが いち';
  if (a === 4 && b === 4) return 'しし じゅうろく';
  if (a === 7 && b === 7) return 'しちしち しじゅうく';
  if (a === 8 && b === 8) return 'はっぱ ろくじゅうし';
  if (a === 9 && b === 9) return 'くく はちじゅういち';
  return `${aRead}${bRead}${connector}${ansRead}`;
}
