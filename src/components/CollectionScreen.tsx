import React, { useState } from 'react';
import { BOSS_BY_DAN, SPECIAL_BOSSES, TREASURES, YOKAI_CATALOG, getKukuReading } from '../data/catalog';
import { SaveData } from '../types/game';
import { YokaiArt } from './YokaiArt';

interface CollectionScreenProps {
  saveData: SaveData;
  onStartDanPractice: (dan: number) => void;
  onBack: () => void;
}

export const CollectionScreen: React.FC<CollectionScreenProps> = ({
  saveData,
  onStartDanPractice,
  onBack,
}) => {
  const [tab, setTab] = useState<'mastery' | 'treasures' | 'yokai'>('mastery');
  const [selectedCell, setSelectedCell] = useState<{ a: number; b: number }>({ a: 7, b: 8 });

  const allYokaiEntries = [
    ...YOKAI_CATALOG.map((y) => ({ id: y.id, name: y.name, sub: `${y.rarity}／${y.hint}`, variant: y.variant })),
    ...Object.values(BOSS_BY_DAN).map((b) => ({ id: b.id, name: b.name, sub: `${b.sub}（HP ${b.maxHp}）`, variant: b.variant })),
    ...Object.values(SPECIAL_BOSSES).map((sb) => ({ id: sb.id, name: sb.name, sub: sb.sub, variant: sb.variant })),
  ];

  const seenCount = allYokaiEntries.filter((e) => saveData.seenYokaiIds.includes(e.id)).length;

  const selKey = `${selectedCell.a}x${selectedCell.b}`;
  const selStat = saveData.factStats[selKey];
  const selAcc = selStat && selStat.attempts > 0 ? Math.round((selStat.correct / selStat.attempts) * 100) : null;
  const selAvgSec =
    selStat && selStat.attempts > 0 ? (selStat.totalMs / selStat.attempts / 1000).toFixed(2) : null;

  let masteredCount = 0;
  for (let a = 1; a <= 9; a++) {
    for (let b = 1; b <= 9; b++) {
      const st = saveData.factStats[`${a}x${b}`];
      if (st && st.attempts > 0 && st.correct / st.attempts >= 0.9) {
        masteredCount++;
      }
    }
  }

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto py-3 space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setTab('mastery')}
          className={`py-2 rounded-xl text-xs font-black border cursor-pointer ${
            tab === 'mastery'
              ? 'bg-[#D92B2B] text-white border-[#FFD166]'
              : 'bg-[#141929] text-[#B5BFD9] border-[#2E3854]'
          }`}
        >
          九九81マス表
        </button>
        <button
          type="button"
          onClick={() => setTab('treasures')}
          className={`py-2 rounded-xl text-xs font-black border cursor-pointer ${
            tab === 'treasures'
              ? 'bg-[#D92B2B] text-white border-[#FFD166]'
              : 'bg-[#141929] text-[#B5BFD9] border-[#2E3854]'
          }`}
        >
          宝物図鑑 ({saveData.unlockedTreasures.length}/{TREASURES.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('yokai')}
          className={`py-2 rounded-xl text-xs font-black border cursor-pointer ${
            tab === 'yokai'
              ? 'bg-[#D92B2B] text-white border-[#FFD166]'
              : 'bg-[#141929] text-[#B5BFD9] border-[#2E3854]'
          }`}
        >
          妖怪図鑑 ({seenCount}/{allYokaiEntries.length})
        </button>
      </div>

      <div className="bg-[#0E111A]/95 border border-[#E5B24C]/45 rounded-2xl p-3.5 max-h-[66dvh] overflow-y-auto space-y-3">
        {tab === 'mastery' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-black text-[#FFD166]">
                習熟マス：{masteredCount} / 81（正答率90%以上）
              </span>
              <span className="text-[11px] text-[#9AA5C4]">
                金：得意 ／ 白：ふつう ／ 赤：苦手 ／ 暗：未挑戦
              </span>
            </div>

            <div className="grid grid-cols-9 gap-1">
              {Array.from({ length: 9 }).map((_, rIdx) => {
                const a = rIdx + 1;
                return Array.from({ length: 9 }).map((__, cIdx) => {
                  const b = cIdx + 1;
                  const st = saveData.factStats[`${a}x${b}`];
                  const acc = st && st.attempts > 0 ? st.correct / st.attempts : null;
                  const isSelected = selectedCell.a === a && selectedCell.b === b;

                  let cellStyle = 'bg-[#141826] border-[#252E47] text-[#6E7896]';
                  if (acc !== null) {
                    if (acc >= 0.9) {
                      cellStyle = 'bg-[#2E220D] border-[#E5B24C] text-[#FFD166]';
                    } else if (acc >= 0.7) {
                      cellStyle = 'bg-[#1D2438] border-[#5D6E9E] text-[#F5EFE2]';
                    } else {
                      cellStyle = 'bg-[#361116] border-[#D92B2B] text-[#FF8C82]';
                    }
                  }

                  return (
                    <button
                      key={`${a}x${b}`}
                      type="button"
                      onClick={() => setSelectedCell({ a, b })}
                      className={`py-1.5 rounded-md border text-[11px] font-black tabular-nums cursor-pointer transition ${cellStyle} ${
                        isSelected ? 'ring-2 ring-white scale-105 z-10' : ''
                      }`}
                    >
                      {a * b}
                    </button>
                  );
                });
              })}
            </div>

            <div className="bg-[#141929] border border-[#2E3854] rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-2">
              <div>
                <div className="text-base font-black text-[#FFF7E2]">
                  {selectedCell.a} × {selectedCell.b} = {selectedCell.a * selectedCell.b}
                  <span className="text-xs text-[#E5C17A] ml-2">
                    （{getKukuReading(selectedCell.a, selectedCell.b)}）
                  </span>
                </div>
                <div className="text-xs text-[#9AA5C4] mt-0.5">
                  {selStat && selStat.attempts > 0
                    ? `挑戦 ${selStat.attempts}回 · 正答率 ${selAcc}% · 平均 ${selAvgSec}秒`
                    : 'まだこの九九には挑戦していません'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onStartDanPractice(selectedCell.a)}
                className="px-3.5 py-2 rounded-lg bg-[#D92B2B] text-white text-xs font-black border border-[#FFD166] shrink-0 cursor-pointer"
              >
                {selectedCell.a}の段を修行する
              </button>
            </div>
          </>
        )}

        {tab === 'treasures' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {TREASURES.map((tr) => {
              const got = saveData.unlockedTreasures.includes(tr.id);
              return (
                <div
                  key={tr.id}
                  className={`rounded-xl p-3 border ${
                    got ? 'bg-[#221810] border-[#E5B24C]' : 'bg-[#101420] border-[#252E47] opacity-65'
                  }`}
                >
                  <div className="text-2xl">{got ? tr.icon : '？'}</div>
                  <div className="text-xs font-black text-[#FFF7E2] mt-1">{got ? tr.name : '未発見の宝物'}</div>
                  <div className="text-[10px] text-[#9AA5C4] mt-0.5">{tr.from}</div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'yokai' && (
          <>
            <div className="flex items-center justify-between text-xs font-bold text-[#FFD166]">
              <span>出会った妖怪：{seenCount} / {allYokaiEntries.length}</span>
              <span className="text-[#9AA5C4]">累計討伐：{saveData.totalKoAllTime}体</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {allYokaiEntries.map((entry) => {
                const seen = saveData.seenYokaiIds.includes(entry.id);
                const kills = saveData.yokaiKillCounts[entry.id] || 0;
                return (
                  <div
                    key={entry.id}
                    className={`rounded-xl p-2.5 border flex flex-col items-center text-center ${
                      seen ? 'bg-[#171D2E] border-[#E5B24C]/70' : 'bg-[#0E121D] border-[#232B45] opacity-60'
                    }`}
                  >
                    {seen ? (
                      <YokaiArt variant={entry.variant} sizeClass="w-20 h-20" />
                    ) : (
                      <div className="w-20 h-20 flex items-center justify-center text-2xl font-black text-[#6E7896]">
                        ？
                      </div>
                    )}
                    <div className="text-xs font-black text-[#FFF7E2] mt-1">{seen ? entry.name : '未遭遇'}</div>
                    <div className="text-[10px] text-[#9AA5C4] mt-0.5">{entry.sub}</div>
                    <div className="text-[10px] text-[#FFD166] mt-0.5">
                      {seen ? `撃破数：${kills}` : '未記録'}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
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
