import React from 'react';
import { DAN_STAGE_INFO } from '../data/catalog';
import { DifficultyLevel, GameMode, InputMode, SaveData } from '../types/game';
import { getWeakFacts, resolveLoadout } from '../utils/storage';
import { RubyText } from './RubyText';
import { TsubaPatternOverlay } from './YokaiArt';

interface TitleMenuProps {
  selectedMode: GameMode;
  selectedDan: number;
  saveData: SaveData;
  onSelectMode: (mode: GameMode) => void;
  onSelectDan: (dan: number) => void;
  onChangeInputMode: (mode: InputMode) => void;
  onChangeDifficulty: (diff: DifficultyLevel) => void;
  onToggleRuby: () => void;
  onOpenForge: () => void;
  onOpenCollection: () => void;
  onOpenInfo: () => void;
  onDeploy: () => void;
}

export const TitleMenu: React.FC<TitleMenuProps> = ({
  selectedMode,
  selectedDan,
  saveData,
  onSelectMode,
  onSelectDan,
  onChangeInputMode,
  onChangeDifficulty,
  onToggleRuby,
  onOpenForge,
  onOpenCollection,
  onOpenInfo,
  onDeploy,
}) => {
  const loadout = resolveLoadout(saveData);
  const bossRushUnlocked = saveData.clearedDans.length >= 9;
  const weakFacts = getWeakFacts(saveData.factStats);

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto py-3 px-1 flex flex-col justify-between gap-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left Column: Hero + Mode Selection + Primary CTA */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-3">
          <div className="text-center lg:text-left py-2 px-2">
            <div className="text-[11px] tracking-[0.26em] text-[#E5B24C] font-bold">
              <RubyText kanji="和風紅蓮討伐" reading="わふうぐれんとうばつ" showRuby={saveData.showRuby} />
            </div>
            <h1 className="font-wafu text-4xl sm:text-5xl font-extrabold tracking-[0.18em] text-[#FFF7E2] drop-shadow-[0_0_20px_rgba(217,43,43,0.7)] mt-1">
              <RubyText kanji="九九斬" reading="くくざん" showRuby={saveData.showRuby} />
            </h1>
            <p className="text-xs text-[#D8C7A3] mt-1.5">
              修行制覇 {saveData.clearedDans.length}/9段 · 累計討伐 {saveData.totalKoAllTime}体 · 苦手九九 {weakFacts.length}問
            </p>
          </div>

          <div className="space-y-2">
            {/* Mode 1: Shugyo */}
            <button
              type="button"
              onClick={() => onSelectMode('shugyo')}
              className={`w-full px-4 py-3 rounded-xl text-left flex items-center justify-between gap-3 border transition cursor-pointer ${
                selectedMode === 'shugyo'
                  ? 'bg-gradient-to-r from-[#381318] via-[#1B131E] to-[#111522] border-[#FFD166] shadow-[0_0_20px_rgba(217,43,43,0.28)]'
                  : 'bg-[#101420]/95 border-[#2E3854] hover:border-[#E5B24C]/60'
              }`}
            >
              <div>
                <div className="font-wafu font-extrabold text-lg text-[#FFF7E2]">
                  <RubyText kanji="修行" reading="しゅぎょう" showRuby={saveData.showRuby} />の
                  <RubyText kanji="道" reading="みち" showRuby={saveData.showRuby} />
                </div>
                <div className="text-[11px] text-[#D8C7A3]">
                  1〜9の段ごとの修練 · 強敵「主」討伐で宝物＆武器解放
                </div>
              </div>
              <span className="text-xs font-black text-[#FFD166] shrink-0">
                {saveData.clearedDans.length}/9 制覇
              </span>
            </button>

            {/* Mode 2: Hyakki */}
            <button
              type="button"
              onClick={() => onSelectMode('hyakki')}
              className={`w-full px-4 py-3 rounded-xl text-left flex items-center justify-between gap-3 border transition cursor-pointer ${
                selectedMode === 'hyakki'
                  ? 'bg-gradient-to-r from-[#381318] via-[#1B131E] to-[#111522] border-[#FFD166] shadow-[0_0_20px_rgba(217,43,43,0.28)]'
                  : 'bg-[#101420]/95 border-[#2E3854] hover:border-[#E5B24C]/60'
              }`}
            >
              <div>
                <div className="font-wafu font-extrabold text-lg text-[#FFF7E2]">
                  <RubyText kanji="百鬼夜行" reading="ひゃっきやこう" showRuby={saveData.showRuby} />
                </div>
                <div className="text-[11px] text-[#C8D0E6]">
                  全段から出題の60秒勝負 · 連撃で昇格ボス出現・ランキング
                </div>
              </div>
              <span className="text-xs font-bold text-[#E5C17A] shrink-0">60秒勝負</span>
            </button>

            {/* Mode 3: Nigate (Weakness Training) */}
            <button
              type="button"
              onClick={() => onSelectMode('nigate')}
              className={`w-full px-4 py-3 rounded-xl text-left flex items-center justify-between gap-3 border transition cursor-pointer ${
                selectedMode === 'nigate'
                  ? 'bg-gradient-to-r from-[#14292B] via-[#131C26] to-[#111522] border-[#7CF6FF] shadow-[0_0_18px_rgba(124,246,255,0.2)]'
                  : 'bg-[#101420]/95 border-[#2E3854] hover:border-[#7CF6FF]/60'
              }`}
            >
              <div>
                <div className="font-wafu font-extrabold text-lg text-[#FFF7E2]">
                  <RubyText kanji="苦手克服" reading="にがてこくふく" showRuby={saveData.showRuby} /> · 弱点斬り
                </div>
                <div className="text-[11px] text-[#B5BFD9]">
                  間違えやすい九九や時間がかかった問題を集中して練習
                </div>
              </div>
              <span className="text-xs font-bold text-[#7CF6FF] shrink-0">
                {weakFacts.length > 0 ? `弱点 ${weakFacts.length}問` : '全段特訓'}
              </span>
            </button>

            {/* Mode 4: Boss Rush */}
            <button
              type="button"
              disabled={!bossRushUnlocked}
              onClick={() => bossRushUnlocked && onSelectMode('bossrush')}
              className={`w-full px-4 py-3 rounded-xl text-left flex items-center justify-between gap-3 border transition ${
                !bossRushUnlocked
                  ? 'bg-[#0D1019] border-[#22283A] opacity-60 cursor-not-allowed'
                  : selectedMode === 'bossrush'
                  ? 'bg-gradient-to-r from-[#450E13] via-[#241016] to-[#111522] border-[#FF4D42] shadow-[0_0_22px_rgba(255,77,66,0.3)] cursor-pointer'
                  : 'bg-[#101420]/95 border-[#2E3854] hover:border-[#FF4D42]/60 cursor-pointer'
              }`}
            >
              <div>
                <div className={`font-wafu font-extrabold text-lg ${bossRushUnlocked ? 'text-[#FFD166]' : 'text-[#7A829C]'}`}>
                  {bossRushUnlocked ? 'ボスラッシュ' : '🔒 ボスラッシュ'}
                </div>
                <div className="text-[11px] text-[#9AA5C4]">
                  {bossRushUnlocked
                    ? '1〜9の主を連続討伐！全撃破で神域ボス「天照皇龍」降臨'
                    : `修行で1〜9の段の主を全討伐で解放（現在 ${saveData.clearedDans.length}/9段）`}
                </div>
              </div>
              <span className="text-xs font-black text-[#FFD166] shrink-0">
                {bossRushUnlocked ? '出陣可能' : '未解放'}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={onDeploy}
            className="w-full py-3.5 rounded-xl bg-gradient-to-b from-[#FF3D38] to-[#A81212] text-white font-wafu font-extrabold text-2xl tracking-[0.22em] border-2 border-[#FFD166] shadow-[0_5px_0_#4E0606,0_0_24px_rgba(217,43,43,0.45)] active:translate-y-0.5 transition cursor-pointer"
          >
            <RubyText kanji="出陣" reading="しゅつじん" showRuby={saveData.showRuby} />する
          </button>
        </div>

        {/* Right Column: Dan Grid + Quick Settings + Forge Preview */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          {/* Dan Selector (or Mode Briefing) */}
          <div className="bg-[#0E111A]/95 border border-[#E5B24C]/40 rounded-xl p-3.5 space-y-2.5">
            {selectedMode === 'shugyo' ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#FFD166]">
                    <RubyText kanji="段" reading="だん" showRuby={saveData.showRuby} />をえらぶ
                  </span>
                  <span className="text-[11px] text-[#B5BFD9]">
                    舞台：{DAN_STAGE_INFO[selectedDan]?.title}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => {
                    const cleared = saveData.clearedDans.includes(d);
                    const active = selectedDan === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => onSelectDan(d)}
                        className={`py-2 px-2.5 rounded-lg text-xs font-black border flex items-center justify-between transition cursor-pointer ${
                          active
                            ? 'bg-[#361217] text-[#FFF7E2] border-[#FFD166]'
                            : 'bg-[#141929] text-[#C8D0E6] border-[#2E3854] hover:border-[#E5B24C]/60'
                        }`}
                      >
                        <span>{d}の段</span>
                        <span className={`text-[11px] ${cleared ? 'text-[#FFD166]' : 'text-[#6E7896]'}`}>
                          {cleared ? '★' : '未'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="space-y-1.5">
                <div className="text-xs font-black text-[#FFD166]">出陣の案内</div>
                <p className="text-xs text-[#D8C7A3] leading-relaxed">
                  {selectedMode === 'hyakki'
                    ? '12連撃で中堅、22連撃で大将、32連撃で総大将ボスが降臨！一閃オート入力と奥義の使い分けが高得点のカギです。'
                    : selectedMode === 'nigate'
                    ? 'これまでに間違えた九九・時間がかかった九九を優先出題します。81マス習熟表と合わせて弱点を完全克服しましょう。'
                    : '1〜9の段の主をすべて連続撃破すると、最後に神域の主「天照皇龍」が降臨します。主を倒すたびに残り時間＋10秒！'}
                </p>
              </div>
            )}
          </div>

          {/* 1-Tap Battle Settings */}
          <div className="bg-[#0E111A]/95 border border-[#2E3854] rounded-xl p-3.5 space-y-2.5">
            <div className="text-xs font-black text-[#E5C17A]">出陣設定</div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#B5BFD9] font-bold">入力方式</span>
                <div className="flex bg-[#151A2B] p-0.5 rounded-lg border border-[#2E3854]">
                  <button
                    type="button"
                    onClick={() => onChangeInputMode('manual')}
                    className={`px-2.5 py-1 rounded-md font-black transition cursor-pointer ${
                      saveData.inputMode === 'manual' ? 'bg-[#D92B2B] text-white' : 'text-[#9AA5C4]'
                    }`}
                  >
                    手動「斬」
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeInputMode('auto')}
                    className={`px-2.5 py-1 rounded-md font-black transition cursor-pointer ${
                      saveData.inputMode === 'auto' ? 'bg-[#D92B2B] text-white' : 'text-[#9AA5C4]'
                    }`}
                  >
                    一閃オート
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-[#B5BFD9] font-bold">難易度</span>
                <div className="flex bg-[#151A2B] p-0.5 rounded-lg border border-[#2E3854]">
                  {(
                    [
                      { id: 'yasashii', label: 'やさしい' },
                      { id: 'futsuu', label: 'ふつう' },
                      { id: 'kensei', label: '剣聖' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeDifficulty(item.id)}
                      className={`px-2 py-1 rounded-md font-black transition cursor-pointer ${
                        saveData.difficulty === item.id ? 'bg-[#E5B24C] text-[#090A0F]' : 'text-[#9AA5C4]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-[#B5BFD9] font-bold">ふりがな</span>
                <button
                  type="button"
                  onClick={onToggleRuby}
                  className="px-3 py-1 rounded-lg font-black border border-[#3E4B70] bg-[#151A2B] text-[#FFF7E2] cursor-pointer"
                >
                  {saveData.showRuby ? '表示あり' : 'なし'}
                </button>
              </div>
            </div>
          </div>

          {/* Current 3-Part Loadout Card -> Jump to Forge */}
          <button
            type="button"
            onClick={onOpenForge}
            className="bg-[#121624] hover:bg-[#171C2E] border border-[#E5B24C]/55 rounded-xl p-3.5 text-left flex items-center gap-3 transition cursor-pointer"
          >
            <div
              className="relative w-12 h-12 rounded-full shrink-0 flex items-center justify-center"
              style={{
                border: `2.5px solid ${loadout.tsuba.tsubaBorder}`,
                boxShadow: `0 0 14px ${loadout.tsuba.tsubaGlow}`,
                background: '#0A0D16',
              }}
            >
              <TsubaPatternOverlay pattern={loadout.tsuba.svgPattern} color={loadout.tsuba.tsubaBorder} />
              <span className="font-wafu text-sm font-extrabold text-[#FFF7E2]">斬</span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-xs font-black text-[#FFD166] truncate">
                {loadout.sword.name} × {loadout.tsuba.name} × {loadout.saya.name}
              </div>
              <div className="text-[11px] text-[#D8C7A3] truncate mt-0.5">
                奥義：{loadout.tsuba.ougiName}（{loadout.ougiCost}連撃）
              </div>
            </div>

            <span className="text-[11px] font-black text-[#FFD166] shrink-0">鍛冶場へ →</span>
          </button>

          {/* Quick Bottom Links */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onOpenCollection}
              className="py-2 rounded-xl bg-[#151A29] hover:bg-[#1B2236] border border-[#384469] text-xs font-black text-[#FFD166] cursor-pointer"
            >
              九九81マス表・図鑑
            </button>
            <button
              type="button"
              onClick={onOpenInfo}
              className="py-2 rounded-xl bg-[#151A29] hover:bg-[#1B2236] border border-[#384469] text-xs font-black text-[#F5EFE2] cursor-pointer"
            >
              ランキング・ランク基準
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
