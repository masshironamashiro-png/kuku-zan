import { OugiType } from '../types/game';

export type BgmTrackId =
  | 'dan1'
  | 'dan2'
  | 'dan3'
  | 'dan4'
  | 'dan5'
  | 'dan6'
  | 'dan7'
  | 'dan8'
  | 'dan9'
  | 'hyakki'
  | 'nigate'
  | 'boss'
  | 'divine';

interface TrackDef {
  stepMs: number;
  leadWave: OscillatorType;
  leadCutoff: number;
  bassWave: OscillatorType;
  lead: number[]; // 32 steps, 0 = rest
  arp?: number[]; // 32 steps counter-koto / bell arpeggio
  bass: number[]; // 32 steps driving shamisen/bass
  drums: string; // 32 chars: D=Taiko Kick, S=Shime Snare, K=Rim/Hyoshigi, H=16th Metallic Hat, .=rest
  pad?: number[]; // 8 chord roots (one per 4 steps)
}

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

const _ = 0;
const A2 = hz(45), Bb2 = hz(46), B2 = hz(47);
const C3 = hz(48), Cs3 = hz(49), D3 = hz(50), Eb3 = hz(51), E3 = hz(52), F3 = hz(53), Fs3 = hz(54), G3 = hz(55), Gs3 = hz(56), A3 = hz(57), Bb3 = hz(58), B3 = hz(59);
const C4 = hz(60), Cs4 = hz(61), D4 = hz(62), Eb4 = hz(63), E4 = hz(64), F4 = hz(65), Fs4 = hz(66), G4 = hz(67), Gs4 = hz(68), A4 = hz(69), Bb4 = hz(70), B4 = hz(71);
const C5 = hz(72), Cs5 = hz(73), D5 = hz(74), Eb5 = hz(75), E5 = hz(76), F5 = hz(77), Fs5 = hz(78), G5 = hz(79), Gs5 = hz(80), A5 = hz(81), Bb5 = hz(82), B5 = hz(83);
const C6 = hz(84), Cs6 = hz(85), D6 = hz(86), Eb6 = hz(87), E6 = hz(88), F6 = hz(89), Fs6 = hz(90), G6 = hz(91), A6 = hz(93);

const TRACKS: Record<BgmTrackId, TrackDef> = {
  // 1の段：月夜の鳥居 — 爽快・疾走ヨナ抜きヒーローバトル
  dan1: {
    stepMs: 112,
    leadWave: 'triangle',
    leadCutoff: 3400,
    bassWave: 'sawtooth',
    lead: [
      D5, _, E5, G5, A5, _, G5, A5, B5, _, A5, G5, E5, G5, A5, _,
      D6, _, B5, A5, G5, A5, B5, D6, E6, _, D6, B5, A5, G5, E5, _,
    ],
    arp: [
      A4, D5, E5, A4, A4, D5, E5, A4, G4, B4, D5, G4, A4, D5, E5, A4,
      B4, D5, G5, B4, A4, D5, Fs5, A4, G4, B4, E5, G4, A4, E5, A5, _,
    ],
    bass: [
      D3, D3, D4, D3, D3, D3, D4, D3, G3, G3, G4, G3, A3, A3, A4, A3,
      B2, B2, B3, B2, G3, G3, G4, G3, E3, E3, E4, E3, A3, A3, A4, A3,
    ],
    drums: 'D.H.S.HSD.H.S.KKD.H.S.HSD.S.DKDK',
    pad: [D4, D4, G4, A4, B4, G4, E4, A4],
  },

  // 2の段：紅蓮の炎陣 — 激熱・高速三味線ロック（都節音階）
  dan2: {
    stepMs: 102,
    leadWave: 'sawtooth',
    leadCutoff: 2700,
    bassWave: 'sawtooth',
    lead: [
      E5, _, E5, F5, A5, _, B5, A5, F5, E5, F5, A5, B5, _, C6, B5,
      E6, _, C6, B5, A5, F5, E5, F5, A5, B5, C6, E6, F6, _, E6, _,
    ],
    arp: [
      E4, B4, E5, B4, F4, C5, F5, C5, E4, B4, E5, B4, A4, E5, A5, E5,
      E4, B4, E5, B4, F4, C5, F5, C5, A4, E5, A5, E5, B4, F5, B5, _,
    ],
    bass: [
      E3, E3, E4, E3, F3, F3, F4, F3, E3, E3, E4, E3, A3, A3, E3, A3,
      E3, E3, E4, E3, F3, F3, F4, F3, A3, A3, B3, B3, E3, F3, A3, B3,
    ],
    drums: 'D.S.DKSKD.S.DKSKD.S.DKSKDKSKDKKK',
    pad: [E4, F4, E4, A4, E4, F4, A4, B4],
  },

  // 3の段：竹林の疾風 — 風を切る高速16ビート篠笛＆箏
  dan3: {
    stepMs: 106,
    leadWave: 'sine',
    leadCutoff: 4000,
    bassWave: 'triangle',
    lead: [
      A5, G5, E5, D5, E5, G5, A5, _, C6, B5, A5, G5, E5, G5, A5, C6,
      D6, _, C6, A5, G5, E5, G5, A5, E6, D6, C6, A5, G5, A5, E5, _,
    ],
    arp: [
      A4, E5, A5, E5, G4, D5, G5, D5, F4, C5, F5, C5, E4, B4, E5, B4,
      D4, A4, D5, A4, G4, D5, G5, D5, A4, E5, A5, E5, E4, B4, E5, _,
    ],
    bass: [
      A2, A3, A2, A3, G3, G4, G3, G4, F3, F4, F3, F4, E3, E4, E3, E4,
      D3, D4, D3, D4, G3, G4, G3, G4, A3, A4, G3, G4, E3, E4, A3, _,
    ],
    drums: 'DHHKSHDKDHHKSHDKDHHKSHDKDHSHDKKK',
    pad: [A4, G4, F4, E4, D4, G4, A4, E4],
  },

  // 4の段：紫電の雷雲 — 電撃のように鋭い陰旋法シンセバトル
  dan4: {
    stepMs: 98,
    leadWave: 'square',
    leadCutoff: 2400,
    bassWave: 'sawtooth',
    lead: [
      C5, _, Eb5, F5, G5, _, Bb5, G5, F5, Eb5, C5, Bb4, C5, Eb5, F5, G5,
      C6, _, Bb5, G5, F5, Eb5, F5, G5, Bb5, C6, Eb6, C6, Bb5, G5, F5, _,
    ],
    arp: [
      C4, G4, C5, G4, Eb4, Bb4, Eb5, Bb4, F4, C5, F5, C5, G4, D5, G5, D5,
      C4, G4, C5, G4, Bb3, F4, Bb4, F4, Eb4, Bb4, Eb5, Bb4, G4, D5, G5, _,
    ],
    bass: [
      C3, C3, C4, C3, Eb3, Eb3, Eb4, Eb3, F3, F3, F4, F3, G3, G3, G4, G3,
      C3, C3, C4, C3, Bb2, Bb2, Bb3, Bb2, Eb3, Eb3, F3, F3, G3, G3, G4, G3,
    ],
    drums: 'DKSKDKSKDKSKDKHSDKSKDKSKDKDKKKSK',
    pad: [C4, Eb4, F4, G4, C4, Bb3, Eb4, G4],
  },

  // 5の段：古寺の書院 — 躍動する琉球・剣舞バトルビート
  dan5: {
    stepMs: 110,
    leadWave: 'triangle',
    leadCutoff: 3200,
    bassWave: 'triangle',
    lead: [
      C5, E5, F5, G5, B5, _, C6, B5, G5, F5, E5, F5, G5, _, E5, _,
      C6, _, B5, G5, F5, E5, F5, G5, B5, C6, E6, C6, B5, G5, C6, _,
    ],
    arp: [
      C4, G4, B4, G4, F4, C5, E5, C5, G4, D5, F5, D5, C4, G4, B4, G4,
      F4, C5, F5, C5, G4, D5, G5, D5, E4, B4, E5, B4, C4, G4, C5, _,
    ],
    bass: [
      C3, C3, G3, C3, F3, F3, C4, F3, G3, G3, D4, G3, C3, C3, G3, C3,
      F3, F3, C4, F3, G3, G3, D4, G3, E3, E3, B3, E3, C3, G3, C4, _,
    ],
    drums: 'D.HKS.HKD.HKSKKHD.HKS.HKD.SKDKKK',
    pad: [C4, F4, G4, C4, F4, G4, E4, C4],
  },

  // 6の段：鋼鉄の城砦 — 重厚・勇壮な戦国軍配ロック
  dan6: {
    stepMs: 108,
    leadWave: 'sawtooth',
    leadCutoff: 2200,
    bassWave: 'square',
    lead: [
      G4, _, Bb4, C5, D5, _, F5, D5, C5, Bb4, G4, F4, G4, Bb4, C5, D5,
      G5, _, F5, D5, C5, Bb4, C5, D5, F5, G5, Bb5, G5, F5, D5, G5, _,
    ],
    arp: [
      G4, D5, G5, D5, F4, C5, F5, C5, Eb4, Bb4, Eb5, Bb4, D4, A4, D5, A4,
      G4, D5, G5, D5, F4, C5, F5, C5, Bb3, F4, Bb4, F4, D4, A4, D5, _,
    ],
    bass: [
      G3, G3, G3, D3, F3, F3, F3, C3, Eb3, Eb3, Eb3, Bb2, D3, D3, D3, A2,
      G3, G3, G4, G3, F3, F3, F4, F3, Bb2, Bb2, Bb3, Bb2, D3, D3, D4, D3,
    ],
    drums: 'D.D.S.KKD.D.SKHKD.D.S.KKDKSKDKKK',
    pad: [G4, F4, Eb4, D4, G4, F4, Bb4, D4],
  },

  // 7の段：深淵の闇夜 — 妖艶かつ緊迫した高速シャドウバトル
  dan7: {
    stepMs: 100,
    leadWave: 'sawtooth',
    leadCutoff: 2900,
    bassWave: 'sawtooth',
    lead: [
      B4, C5, E5, Fs5, G5, _, Fs5, E5, C5, B4, C5, E5, Fs5, G5, B5, _,
      E6, _, D6, B5, G5, Fs5, E5, Fs5, G5, B5, C6, B5, G5, Fs5, E5, _,
    ],
    arp: [
      B4, Fs5, B5, Fs5, G4, D5, G5, D5, E4, B4, E5, B4, Fs4, Cs5, Fs5, Cs5,
      E4, B4, E5, B4, D4, A4, D5, A4, C4, G4, C5, G4, B3, Fs4, B4, _,
    ],
    bass: [
      B2, B3, B2, B3, G3, G4, G3, G4, E3, E4, E3, E4, Fs3, Fs4, Fs3, Fs4,
      E3, E4, E3, E4, D3, D4, D3, D4, C3, C4, C3, C4, B2, B3, Fs3, B2,
    ],
    drums: 'D.SHD.SHD.SHDKSHD.SHD.SHDKSHDKKK',
    pad: [B4, G4, E4, Fs4, E4, D4, C4, B4],
  },

  // 8の段：嵐山の天狗道 — 疾風怒濤・超高速天狗舞
  dan8: {
    stepMs: 94,
    leadWave: 'triangle',
    leadCutoff: 3700,
    bassWave: 'sawtooth',
    lead: [
      D5, F5, A5, D6, C6, A5, F5, A5, G5, Bb5, A5, G5, F5, E5, D5, _,
      A5, C6, D6, F6, E6, D6, C6, A5, Bb5, D6, C6, A5, G5, A5, D6, _,
    ],
    arp: [
      D4, A4, D5, A4, F4, C5, F5, C5, G4, D5, G5, D5, A4, E5, A5, E5,
      D4, A4, D5, A4, C4, G4, C5, G4, Bb3, F4, Bb4, F4, A3, E4, A4, _,
    ],
    bass: [
      D3, D4, D3, D4, F3, F4, F3, F4, G3, G4, G3, G4, A3, A4, A3, A4,
      D3, D4, D3, D4, C3, C4, C3, C4, Bb2, Bb3, Bb2, Bb3, A2, A3, A2, A3,
    ],
    drums: 'DKSHDKSHDKSHDKKKDKSHDKSHDKSKDKKK',
    pad: [D4, F4, G4, A4, D4, C4, Bb3, A4],
  },

  // 9の段：紅蓮魔王城 — 燃え上がる最終段の激速バトル
  dan9: {
    stepMs: 92,
    leadWave: 'sawtooth',
    leadCutoff: 3000,
    bassWave: 'sawtooth',
    lead: [
      A4, Bb4, D5, E5, F5, A5, Bb5, A5, F5, E5, D5, E5, F5, A5, D6, _,
      F6, E6, D6, C6, Bb5, A5, G5, A5, Bb5, D6, E6, D6, C6, Bb5, A5, _,
    ],
    arp: [
      A4, E5, A5, E5, Bb4, F5, Bb5, F5, D4, A4, D5, A4, E4, B4, E5, B4,
      D4, A4, D5, A4, C4, G4, C5, G4, Bb3, F4, Bb4, F4, A3, E4, A4, _,
    ],
    bass: [
      A2, A2, A3, A2, Bb2, Bb2, Bb3, Bb2, D3, D3, D4, D3, E3, E3, E4, E3,
      D3, D3, D4, D3, C3, C3, C4, C3, Bb2, Bb2, Bb3, Bb2, A2, A3, E3, A2,
    ],
    drums: 'DKSKDKSKDKSKDKKKDKSKDKSKDKSKDKKK',
    pad: [A4, Bb4, D4, E4, D4, C4, Bb3, A4],
  },

  // 百鬼夜行：祭囃子×ハイテンション高速和ロック
  hyakki: {
    stepMs: 95,
    leadWave: 'sawtooth',
    leadCutoff: 3200,
    bassWave: 'sawtooth',
    lead: [
      E5, G5, A5, B5, D6, _, B5, A5, G5, A5, B5, D6, E6, D6, B5, _,
      G6, _, E6, D6, B5, A5, G5, A5, B5, D6, E6, G6, E6, D6, B5, _,
    ],
    arp: [
      E4, B4, E5, B4, D4, A4, D5, A4, C4, G4, C5, G4, B3, Fs4, B4, Fs4,
      E4, B4, E5, B4, D4, A4, D5, A4, G4, D5, G5, D5, B3, Fs4, B4, _,
    ],
    bass: [
      E3, E4, E3, E4, D3, D4, D3, D4, C3, C4, C3, C4, B2, B3, B2, B3,
      E3, E4, E3, E4, D3, D4, D3, D4, G3, G4, G3, G4, B2, B3, B2, B3,
    ],
    drums: 'DKSDKSDKDKSDDKKKDKSDKSDKDKSKDKKK',
    pad: [E4, D4, C4, B4, E4, D4, G4, B4],
  },

  // 苦手克服：凛と冴えわたる疾走道場ビート
  nigate: {
    stepMs: 112,
    leadWave: 'triangle',
    leadCutoff: 3300,
    bassWave: 'triangle',
    lead: [
      G4, A4, C5, D5, E5, _, D5, C5, A4, C5, D5, E5, G5, E5, D5, _,
      A5, _, G5, E5, D5, C5, D5, E5, G5, A5, C6, A5, G5, E5, D5, _,
    ],
    arp: [
      C4, G4, C5, G4, D4, A4, D5, A4, E4, B4, E5, B4, G4, D5, G5, D5,
      F4, C5, F5, C5, C4, G4, C5, G4, D4, A4, D5, A4, G4, D5, G5, _,
    ],
    bass: [
      C3, C3, G3, C3, D3, D3, A3, D3, E3, E3, B3, E3, G3, G3, D4, G3,
      F3, F3, C4, F3, C3, C3, G3, C3, D3, D3, A3, D3, G3, G3, D4, _,
    ],
    drums: 'D.HKS.HKD.HKSKKHD.HKS.HKD.SKDKKK',
    pad: [C4, D4, E4, G4, F4, C4, D4, G4],
  },

  // 主戦（通常ボス）：迫力満点・怒涛の和太鼓＆激闘リード
  boss: {
    stepMs: 90,
    leadWave: 'sawtooth',
    leadCutoff: 2900,
    bassWave: 'sawtooth',
    lead: [
      D5, Eb5, G5, A5, Bb5, _, A5, G5, F5, G5, A5, D6, _, Bb5, A5, G5,
      D6, F6, Eb6, D6, C6, Bb5, A5, G5, Bb5, C6, D6, F6, Eb6, D6, A5, _,
    ],
    arp: [
      D4, A4, D5, A4, Eb4, Bb4, Eb5, Bb4, Bb3, F4, Bb4, F4, A3, E4, A4, E4,
      D4, A4, D5, A4, C4, G4, C5, G4, Bb3, F4, Bb4, F4, A3, E4, A4, _,
    ],
    bass: [
      D3, D3, D4, D3, Eb3, Eb3, Eb4, Eb3, Bb2, Bb2, Bb3, Bb2, A2, A2, A3, A2,
      D3, D3, D4, D3, C3, C3, C4, C3, Bb2, Bb2, Bb3, Bb2, A2, A3, D3, A2,
    ],
    drums: 'DDSKDDSKDDSKDKSSDDSKDDSKDKSSDKKK',
    pad: [D4, Eb4, Bb4, A4, D4, C4, Bb3, A4],
  },

  // 神域の主（天照皇龍）：一番豪華＆神聖！天翔ける神楽鈴＋荘厳アルペジオ＋雷鳴太鼓
  divine: {
    stepMs: 98,
    leadWave: 'sine',
    leadCutoff: 4600,
    bassWave: 'triangle',
    lead: [
      D5, A5, D6, _, E6, D6, A5, F5, G5, A5, C6, D6, E6, _, F6, E6,
      D6, A5, C6, D6, F6, E6, D6, C6, A5, D6, E6, G6, F6, E6, D6, _,
    ],
    arp: [
      D5, F5, A5, D6, A5, F5, D5, A5, F5, A5, C6, F6, C6, A5, F5, C6,
      G5, Bb5, D6, G6, D6, Bb5, G5, D6, A5, Cs6, E6, A6, E6, Cs6, A5, E6,
    ],
    bass: [
      D3, D4, A3, D4, D3, D4, A3, D4, F3, F4, C4, F4, C3, C4, G3, C4,
      G3, G4, D4, G4, Bb2, Bb3, F3, Bb3, A2, A3, E3, A3, A2, E3, A3, Cs4,
    ],
    drums: 'D.HKSKKHD.HKSKKHD.HKSKKHDKSKDKKK',
    pad: [D4, D4, F4, C4, G4, Bb4, A4, A4],
  },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private schedulerTimer: number | null = null;
  private nextNoteTime = 0;
  private currentStep = 0;
  private activeTrackId: BgmTrackId | null = null;
  private enabled = true;
  private noiseBuffer: AudioBuffer | null = null;

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (!val) {
      this.stopBgm();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      comp.attack.value = 0.005;
      comp.release.value = 0.15;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;

      // Subtle arena echo bus for grand Japanese hall feel
      this.delayNode = this.ctx.createDelay(0.5);
      this.delayNode.delayTime.value = 0.165;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.22;

      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.24;

      this.masterGain.connect(comp);
      this.masterGain.connect(this.delayNode);
      this.delayNode.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      this.delayNode.connect(wetGain);
      wetGain.connect(comp);

      comp.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.noiseBuffer && this.ctx) {
      const len = Math.floor(this.ctx.sampleRate * 0.35);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;
    }
    return this.ctx;
  }

  public startBgm(trackId: BgmTrackId) {
    this.stopBgm();
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.activeTrackId = trackId;
    this.currentStep = 0;
    this.nextNoteTime = ctx.currentTime + 0.05;

    this.schedulerTimer = window.setInterval(() => {
      if (!this.enabled || !this.ctx || !this.activeTrackId) return;
      const track = TRACKS[this.activeTrackId];
      const stepSec = track.stepMs / 1000;
      while (this.nextNoteTime < this.ctx.currentTime + 0.14) {
        this.scheduleStep(this.ctx, track, this.currentStep, this.nextNoteTime, stepSec);
        this.nextNoteTime += stepSec;
        this.currentStep = (this.currentStep + 1) % track.lead.length;
      }
    }, 30);
  }

  public stopBgm() {
    if (this.schedulerTimer !== null) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.activeTrackId = null;
  }

  private scheduleStep(
    ctx: AudioContext,
    track: TrackDef,
    step: number,
    time: number,
    stepSec: number,
  ) {
    const dest = this.masterGain || ctx.destination;

    // 1. Driving Taiko / Shime-daiko / Hyoshigi / Hat
    const drumChar = track.drums[step] || '.';
    if (drumChar === 'D') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);
      g.gain.setValueAtTime(0.26, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
      osc.connect(g);
      g.connect(dest);
      osc.start(time);
      osc.stop(time + 0.17);
    } else if (drumChar === 'S') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300, time);
      osc.frequency.exponentialRampToValueAtTime(125, time + 0.065);
      g.gain.setValueAtTime(0.13, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
      osc.connect(g);
      g.connect(dest);
      osc.start(time);
      osc.stop(time + 0.09);
      if (this.noiseBuffer) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const f = ctx.createBiquadFilter();
        f.type = 'highpass';
        f.frequency.value = 1800;
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.085, time);
        ng.gain.exponentialRampToValueAtTime(0.001, time + 0.075);
        src.connect(f);
        f.connect(ng);
        ng.connect(dest);
        src.start(time);
        src.stop(time + 0.08);
      }
    } else if (drumChar === 'K' && this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(2800, time);
      f.Q.value = 3.5;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.095, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
      src.connect(f);
      f.connect(g);
      g.connect(dest);
      src.start(time);
      src.stop(time + 0.055);
    } else if (drumChar === 'H' && this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = ctx.createBiquadFilter();
      f.type = 'highpass';
      f.frequency.value = 5500;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.032, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.03);
      src.connect(f);
      f.connect(g);
      g.connect(dest);
      src.start(time);
      src.stop(time + 0.035);
    }

    // 2. Driving Bass
    const bassFreq = track.bass[step];
    if (bassFreq > 0) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = track.bassWave;
      osc.frequency.setValueAtTime(bassFreq, time);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, time);
      filter.frequency.exponentialRampToValueAtTime(340, time + stepSec * 0.9);
      g.gain.setValueAtTime(0.095, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + stepSec * 0.95);
      osc.connect(filter);
      filter.connect(g);
      g.connect(dest);
      osc.start(time);
      osc.stop(time + stepSec);
    }

    // 3. Koto / Sacred Bell Arpeggio
    const arpFreq = track.arp?.[step] || 0;
    if (arpFreq > 0) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = this.activeTrackId === 'divine' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(arpFreq, time);
      g.gain.setValueAtTime(this.activeTrackId === 'divine' ? 0.055 : 0.036, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + stepSec * 1.15);
      osc.connect(g);
      g.connect(dest);
      osc.start(time);
      osc.stop(time + stepSec * 1.2);
    }

    // 4. Heroic Dual-Voice Lead
    const leadFreq = track.lead[step];
    if (leadFreq > 0) {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = track.leadWave;
      osc.frequency.setValueAtTime(leadFreq, time);

      osc2.type = this.activeTrackId === 'divine' ? 'sine' : 'triangle';
      osc2.frequency.setValueAtTime(
        this.activeTrackId === 'divine' ? leadFreq * 2 : leadFreq * 1.004,
        time,
      );

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(track.leadCutoff, time);
      filter.frequency.exponentialRampToValueAtTime(track.leadCutoff * 0.55, time + stepSec * 1.5);

      g.gain.setValueAtTime(0.001, time);
      g.gain.linearRampToValueAtTime(this.activeTrackId === 'divine' ? 0.08 : 0.072, time + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, time + stepSec * 1.65);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(g);
      g.connect(dest);

      osc.start(time);
      osc2.start(time);
      osc.stop(time + stepSec * 1.7);
      osc2.stop(time + stepSec * 1.7);
    }

    // 5. Lush Pad / Kagura Chime on every 4 steps
    if (track.pad && step % 4 === 0) {
      const chordFreq = track.pad[Math.floor(step / 4) % track.pad.length];
      if (chordFreq) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = this.activeTrackId === 'divine' ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(chordFreq, time);
        g.gain.setValueAtTime(this.activeTrackId === 'divine' ? 0.065 : 0.03, time);
        g.gain.exponentialRampToValueAtTime(0.001, time + stepSec * 3.8);
        osc.connect(g);
        g.connect(dest);
        osc.start(time);
        osc.stop(time + stepSec * 3.9);
      }
    }
  }

  public playKey() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1240, now + 0.03);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.002, now + 0.045);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  public playSlash(combo: number, baseFreq: number) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const p = Math.min(combo, 25);

    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1850 + p * 115, now);
      filter.Q.value = 1.4;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.45, now);
      nGain.gain.exponentialRampToValueAtTime(0.004, now + 0.2);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
    }

    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq * (1 + Math.min(p * 0.024, 0.55)), now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.56, now + 0.14);
    oGain.gain.setValueAtTime(0.22, now);
    oGain.gain.exponentialRampToValueAtTime(0.003, now + 0.16);
    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  // Dramatic 1.45s Cutscene Audio (Charge Swell -> Blade Ring -> Thunderous Impact)
  public playOugi(ougiType: OugiType) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dest = this.masterGain || ctx.destination;

    // 1. Deep Taiko Boom + Rising Blade Unsheathe (0.0s - 0.5s)
    const taiko = ctx.createOscillator();
    const tGain = ctx.createGain();
    taiko.type = 'sine';
    taiko.frequency.setValueAtTime(190, now);
    taiko.frequency.exponentialRampToValueAtTime(38, now + 0.42);
    tGain.gain.setValueAtTime(0.42, now);
    tGain.gain.exponentialRampToValueAtTime(0.002, now + 0.45);
    taiko.connect(tGain);
    tGain.connect(dest);
    taiko.start(now);
    taiko.stop(now + 0.46);

    // Rising energy sweep
    const sweep = ctx.createOscillator();
    const sGain = ctx.createGain();
    sweep.type = 'sawtooth';
    sweep.frequency.setValueAtTime(220, now + 0.05);
    sweep.frequency.exponentialRampToValueAtTime(1320, now + 0.52);
    sGain.gain.setValueAtTime(0.01, now + 0.05);
    sGain.gain.linearRampToValueAtTime(0.16, now + 0.48);
    sGain.gain.exponentialRampToValueAtTime(0.002, now + 0.62);
    sweep.connect(sGain);
    sGain.connect(dest);
    sweep.start(now + 0.05);
    sweep.stop(now + 0.64);

    // 2. Massive Impact Slash at 0.54s
    if (this.noiseBuffer) {
      const impact = ctx.createBufferSource();
      impact.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2400, now + 0.54);
      filter.Q.value = 1.1;
      const iGain = ctx.createGain();
      iGain.gain.setValueAtTime(0.55, now + 0.54);
      iGain.gain.exponentialRampToValueAtTime(0.004, now + 0.88);
      impact.connect(filter);
      filter.connect(iGain);
      iGain.connect(dest);
      impact.start(now + 0.54);
    }

    // 3. Sacred Heroic Chord Arpeggio (0.55s - 1.3s)
    const chordMap: Record<OugiType, number[]> = {
      guren_flash: [293.66, 440, 587.33, 880, 1174.66],
      raijin_freeze: [329.63, 493.88, 659.25, 987.77, 1318.51],
      hyouka_time: [392, 587.33, 783.99, 1174.66, 1567.98],
      youko_charm: [349.23, 523.25, 698.46, 1046.5, 1396.91],
    };
    const notes = chordMap[ougiType];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      const t = now + 0.55 + idx * 0.065;
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.15, t);
      g.gain.exponentialRampToValueAtTime(0.002, t + 0.55);
      osc.connect(g);
      g.connect(dest);
      osc.start(t);
      osc.stop(t + 0.58);
    });
  }

  public playMiss() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.linearRampToValueAtTime(98, now + 0.16);
    g.gain.setValueAtTime(0.13, now);
    g.gain.exponentialRampToValueAtTime(0.003, now + 0.17);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playBossFanfare() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dest = this.masterGain || ctx.destination;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const t0 = now + idx * 0.075;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.17, t0);
      g.gain.exponentialRampToValueAtTime(0.002, t0 + 0.34);
      osc.connect(g);
      g.connect(dest);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    });
  }
}

export const soundEngine = new SoundEngine();
