import React from 'react';
import { BattleResultSummary, SaveData } from '../types/game';
import { RubyText } from './RubyText';

interface ResultScreenProps {
  result: BattleResultSummary;
  saveData: SaveData;
  onRetry: () => void;
  onHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  saveData,
  onRetry,
  onHome,
}) => {
  const modeLabel =
    result.mode === 'shugyo'
      ? `修行：${result.dan}の段${
          result.bossDefeatedInShugyo
            ? '（強敵・主討伐達成！）'
            : result.bossSpawned
            ? '（あと一歩及ばず…！）'
            : ''
        }`
      : result.mode === 'bossrush'
      ? `ボスラッシュ${result.divineBossDefeated ? '（神域の主 撃破！）' : ''}`
      : result.mode === 'nigate'
      ? '苦手克服・弱点斬り'
      : '百鬼夜行';

  return (
    <main className="flex-1 w-full max-w-xl mx-auto py-4 flex flex-col justify-between gap-4">
      <div className="bg-[#0E111A]/95 border border-[#E5B24C]/55 rounded-2xl p-5 text-center space-y-3">
        <div className="text-xs font-bold text-[#B5BFD9]">{modeLabel}</div>

        <div className="py-1">
          <div className="font-wafu text-6xl font-extrabold text-[#FFD166] drop-shadow-[0_0_18px_rgba(229,178,76,0.7)]">
            {result.rank}
          </div>
          <div className="text-base font-black text-[#FFF7E2] mt-1">{result.rankTitle}</div>
        </div>

        <div className="text-xs font-black px-3.5 py-2.5 rounded-xl bg-[#241612] border border-[#E5B24C] text-[#FFD166]">
          {result.rewardsEarned.length > 0
            ? `獲得：${result.rewardsEarned.join(' ／ ')}`
            : '今回の新規獲得はありません（条件達成で獲得）'}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="bg-[#121726] border border-[#2F3A59] rounded-xl p-2.5">
            <div className="text-[11px] text-[#9AA5C4]">
              <RubyText kanji="討伐数" reading="とうばつすう" showRuby={saveData.showRuby} />
            </div>
            <div className="text-xl font-black text-[#FFF7E2] tabular-nums">{result.ko}</div>
          </div>
          <div className="bg-[#121726] border border-[#2F3A59] rounded-xl p-2.5">
            <div className="text-[11px] text-[#9AA5C4]">
              <RubyText kanji="正答率" reading="せいとうりつ" showRuby={saveData.showRuby} />
            </div>
            <div className="text-xl font-black text-[#6BE6FF] tabular-nums">{result.acc}%</div>
          </div>
          <div className="bg-[#121726] border border-[#2F3A59] rounded-xl p-2.5">
            <div className="text-[11px] text-[#9AA5C4]">
              <RubyText kanji="最大連撃" reading="さいだいれんげき" showRuby={saveData.showRuby} />
            </div>
            <div className="text-xl font-black text-[#FFD166] tabular-nums">{result.maxCombo}</div>
          </div>
        </div>
      </div>

      <div className="bg-[#0E111A]/95 border border-[#2E3854] rounded-2xl p-4 space-y-2">
        <div className="text-xs font-black text-[#E5B24C]">まちがえた九九（読み方つき復習）</div>
        {result.mistakes.length === 0 ? (
          <div className="text-xs font-bold text-[#7CF6FF]">誤答なし！見事な太刀筋です。</div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {result.mistakes.map((m, idx) => (
              <div
                key={idx}
                className="px-2.5 py-1.5 rounded-lg bg-[#291014] border border-[#9C2525] text-xs font-bold text-[#FF8C82]"
              >
                {m.a} × {m.b} = <span className="text-[#FFD166]">{m.ans}</span>
                <span className="text-[#E5C17A] ml-1.5">（{m.reading}）</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={onRetry}
          className="py-3.5 rounded-xl bg-[#D92B2B] text-white font-black text-sm border border-[#FFD166] cursor-pointer"
        >
          もういちど<RubyText kanji="出陣" reading="しゅつじん" showRuby={saveData.showRuby} />
        </button>
        <button
          type="button"
          onClick={onHome}
          className="py-3.5 rounded-xl bg-[#192033] text-[#F5EFE2] font-bold text-sm border border-[#495782] cursor-pointer"
        >
          <RubyText kanji="出陣" reading="しゅつじん" showRuby={saveData.showRuby} />メニューへ
        </button>
      </div>
    </main>
  );
};
