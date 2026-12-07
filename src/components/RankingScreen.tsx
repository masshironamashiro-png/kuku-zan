import React, { useState } from 'react';
import { RANK_TABLE } from '../data/catalog';
import { RankingEntry, SaveData } from '../types/game';

interface RankingScreenProps {
  saveData: SaveData;
  onBack: () => void;
}

export const RankingScreen: React.FC<RankingScreenProps> = ({ saveData, onBack }) => {
  const [tab, setTab] = useState<'ranking' | 'guide'>('ranking');

  const renderRankingCard = (title: string, list: RankingEntry[]) => (
    <div className="bg-[#131826] border border-[#2E3854] rounded-xl p-3 space-y-1.5">
      <div className="text-sm font-black text-[#FFD166]">{title}</div>
      {list.length === 0 ? (
        <div className="text-xs text-[#7A829C]">まだ記録がありません</div>
      ) : (
        <div className="divide-y divide-[#222B45]">
          {list.slice(0, 6).map((r, idx) => (
            <div key={idx} className="flex items-center justify-between py-1.5 text-xs">
              <span>
                <strong className="text-[#FFF7E2]">{idx + 1}位</strong>{' '}
                <span className="text-[#FFD166] font-black">[{r.rank}]</span> 討伐 {r.ko}体
              </span>
              <span className="text-[#9AA5C4] tabular-nums">
                率{r.acc}% · 連{r.maxCombo} · {r.date}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto py-3 space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setTab('ranking')}
          className={`py-2.5 rounded-xl text-xs font-black border cursor-pointer ${
            tab === 'ranking'
              ? 'bg-[#D92B2B] text-white border-[#FFD166]'
              : 'bg-[#141929] text-[#B5BFD9] border-[#2E3854]'
          }`}
        >
          百鬼夜行・ボスラッシュ記録
        </button>
        <button
          type="button"
          onClick={() => setTab('guide')}
          className={`py-2.5 rounded-xl text-xs font-black border cursor-pointer ${
            tab === 'guide'
              ? 'bg-[#D92B2B] text-white border-[#FFD166]'
              : 'bg-[#141929] text-[#B5BFD9] border-[#2E3854]'
          }`}
        >
          ランク基準・遊び方
        </button>
      </div>

      <div className="bg-[#0E111A]/95 border border-[#E5B24C]/45 rounded-2xl p-3.5 max-h-[66dvh] overflow-y-auto space-y-3">
        {tab === 'ranking' ? (
          <>
            {renderRankingCard('百鬼夜行 ランキング', saveData.hyakkiRanking)}
            {renderRankingCard('ボスラッシュ ランキング', saveData.bossRushRanking)}
          </>
        ) : (
          <div className="space-y-2.5">
            {RANK_TABLE.map((item) => (
              <div
                key={item.rank}
                className="bg-[#131826] border border-[#2E3854] rounded-xl p-3 flex items-center gap-3"
              >
                <span className="font-wafu text-3xl font-extrabold text-[#FFD166] w-9 text-center shrink-0">
                  {item.rank}
                </span>
                <div>
                  <div className="text-sm font-black text-[#FFF7E2]">{item.title}</div>
                  <div className="text-xs text-[#9AA5C4] mt-0.5">{item.cond}</div>
                </div>
              </div>
            ))}

            <div className="bg-[#131826] border border-[#2E3854] rounded-xl p-3 space-y-1 text-xs text-[#C8D0E6]">
              <div className="font-black text-[#7CF6FF]">操作と奥義のヒント</div>
              <p>・一閃オートにすると、答えの桁が揃った瞬間に自動で斬撃が発動します。</p>
              <p>・PCでは数字キー（0〜9）、Enter（斬）、Backspace/C（けす）、Shift/O（奥義）が使えます。</p>
              <p>・鍛冶場で「刀身 × 鍔 × 鞘」を組み合わせると、奥義の種類や斬撃エフェクトが変わります。</p>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onBack}
        className="w-full py-3 rounded-xl bg-[#192033] text-[#F5EFE2] font-bold text-sm border border-[#E5B24C]/60 cursor-pointer"
      >
        もどる
      </button>
    </main>
  );
};
