import React, { useState } from 'react';
import { SAYAS, SWORDS, TSUBAS } from '../data/catalog';
import { SaveData } from '../types/game';
import { resolveLoadout } from '../utils/storage';
import { TsubaPatternOverlay } from './YokaiArt';

interface ForgeScreenProps {
  saveData: SaveData;
  onEquipSword: (id: string) => void;
  onEquipTsuba: (id: string) => void;
  onEquipSaya: (id: string) => void;
  onBack: () => void;
}

export const ForgeScreen: React.FC<ForgeScreenProps> = ({
  saveData,
  onEquipSword,
  onEquipTsuba,
  onEquipSaya,
  onBack,
}) => {
  const [tab, setTab] = useState<'sword' | 'tsuba' | 'saya'>('sword');
  const loadout = resolveLoadout(saveData);

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto py-3 space-y-3">
      {/* Live Combination Preview Card */}
      <div className="bg-[#0E111A]/95 border border-[#E5B24C]/65 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4">
        <div
          className="relative w-24 h-24 rounded-full shrink-0 flex items-center justify-center"
          style={{
            background: 'radial-gradient(circle at center, #1B2133 0%, #07090F 100%)',
            border: `3.5px solid ${loadout.tsuba.tsubaBorder}`,
            boxShadow: `0 0 22px ${loadout.tsuba.tsubaGlow}, inset 0 0 14px ${loadout.tsuba.tsubaGlow}`,
          }}
        >
          <TsubaPatternOverlay pattern={loadout.tsuba.svgPattern} color={loadout.tsuba.tsubaBorder} />
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center font-wafu text-xl font-extrabold text-white"
            style={{
              background: `radial-gradient(circle at 35% 30%, ${loadout.tsuba.zanTop}, ${loadout.tsuba.zanMid})`,
              border: `2px solid ${loadout.tsuba.tsubaBorder}`,
            }}
          >
            斬
          </div>
        </div>

        <div className="flex-1 space-y-1.5 text-center sm:text-left">
          <div className="text-[11px] font-bold text-[#E5C17A]">
            {loadout.sword.name} × {loadout.tsuba.name} × {loadout.saya.name}
          </div>
          <div className="font-wafu text-xl font-extrabold text-[#FFD166]">
            奥義：{loadout.tsuba.ougiName}
          </div>
          <p className="text-xs text-[#F5EFE2] leading-relaxed">
            {loadout.tsuba.ougiDesc}
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-x-3 gap-y-1 text-[11px] text-[#7CF6FF] pt-0.5">
            <span>必要連撃：{loadout.ougiCost}</span>
            <span>·</span>
            <span>奥義威力：{loadout.ougiPowerTotal}</span>
            <span>·</span>
            <span>粒子：{loadout.saya.visualTheme}</span>
          </div>
          <div className="text-[11px] text-[#C8D0E6]">
            刀身スキル：{loadout.sword.skillDesc} ／ 鞘効果：{loadout.saya.effectDesc}
          </div>
        </div>
      </div>

      {/* Category Switch Tabs */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setTab('sword')}
          className={`py-2.5 rounded-xl text-xs font-black border transition cursor-pointer ${
            tab === 'sword'
              ? 'bg-[#D92B2B] text-white border-[#FFD166]'
              : 'bg-[#141929] text-[#B5BFD9] border-[#2E3854]'
          }`}
        >
          刀身（スキル）
        </button>
        <button
          type="button"
          onClick={() => setTab('tsuba')}
          className={`py-2.5 rounded-xl text-xs font-black border transition cursor-pointer ${
            tab === 'tsuba'
              ? 'bg-[#D92B2B] text-white border-[#FFD166]'
              : 'bg-[#141929] text-[#B5BFD9] border-[#2E3854]'
          }`}
        >
          鍔（奥義・紋様）
        </button>
        <button
          type="button"
          onClick={() => setTab('saya')}
          className={`py-2.5 rounded-xl text-xs font-black border transition cursor-pointer ${
            tab === 'saya'
              ? 'bg-[#D92B2B] text-white border-[#FFD166]'
              : 'bg-[#141929] text-[#B5BFD9] border-[#2E3854]'
          }`}
        >
          鞘（粒子・回転）
        </button>
      </div>

      {/* Item List */}
      <div className="space-y-2 max-h-[50dvh] overflow-y-auto pr-1">
        {tab === 'sword' &&
          SWORDS.map((sw) => {
            const unlocked = saveData.unlockedSwords.includes(sw.id);
            const equipped = saveData.equippedSword === sw.id;
            return (
              <div
                key={sw.id}
                className={`rounded-xl p-3 border flex items-center justify-between gap-3 ${
                  equipped ? 'bg-[#261419] border-[#FFD166]' : 'bg-[#121624] border-[#2E3854]'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-black ${unlocked ? 'text-[#FFF7E2]' : 'text-[#6E7896]'}`}>
                      {unlocked ? sw.name : `🔒 ${sw.name}`}
                    </span>
                    <span className="text-[10px] text-[#E5C17A]">{sw.attr}</span>
                  </div>
                  <div className="text-xs text-[#B5BFD9]">{unlocked ? sw.skillDesc : sw.unlockHint}</div>
                </div>
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => onEquipSword(sw.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-black shrink-0 cursor-pointer ${
                      equipped
                        ? 'bg-[#E5B24C] text-[#090A0F]'
                        : 'bg-[#222B45] text-[#FFF7E2] border border-[#4E5E8C]'
                    }`}
                  >
                    {equipped ? '装備中' : '装備する'}
                  </button>
                ) : (
                  <span className="text-[11px] text-[#6E7896] shrink-0">未解放</span>
                )}
              </div>
            );
          })}

        {tab === 'tsuba' &&
          TSUBAS.map((tb) => {
            const unlocked = saveData.unlockedTsubas.includes(tb.id);
            const equipped = saveData.equippedTsuba === tb.id;
            return (
              <div
                key={tb.id}
                className={`rounded-xl p-3 border flex items-center justify-between gap-3 ${
                  equipped ? 'bg-[#261419] border-[#FFD166]' : 'bg-[#121624] border-[#2E3854]'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full inline-block" style={{ background: tb.tsubaBorder }} />
                    <span className={`text-sm font-black ${unlocked ? 'text-[#FFF7E2]' : 'text-[#6E7896]'}`}>
                      {unlocked ? tb.name : `🔒 ${tb.name}`}
                    </span>
                    <span className="text-[10px] text-[#FFD166]">奥義：{tb.ougiName}</span>
                  </div>
                  <div className="text-xs text-[#B5BFD9]">{unlocked ? tb.ougiDesc : tb.unlockHint}</div>
                </div>
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => onEquipTsuba(tb.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-black shrink-0 cursor-pointer ${
                      equipped
                        ? 'bg-[#E5B24C] text-[#090A0F]'
                        : 'bg-[#222B45] text-[#FFF7E2] border border-[#4E5E8C]'
                    }`}
                  >
                    {equipped ? '装備中' : '装備する'}
                  </button>
                ) : (
                  <span className="text-[11px] text-[#6E7896] shrink-0">未解放</span>
                )}
              </div>
            );
          })}

        {tab === 'saya' &&
          SAYAS.map((sy) => {
            const unlocked = saveData.unlockedSayas.includes(sy.id);
            const equipped = saveData.equippedSaya === sy.id;
            return (
              <div
                key={sy.id}
                className={`rounded-xl p-3 border flex items-center justify-between gap-3 ${
                  equipped ? 'bg-[#261419] border-[#FFD166]' : 'bg-[#121624] border-[#2E3854]'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full inline-block" style={{ background: sy.trailTint }} />
                    <span className={`text-sm font-black ${unlocked ? 'text-[#FFF7E2]' : 'text-[#6E7896]'}`}>
                      {unlocked ? sy.name : `🔒 ${sy.name}`}
                    </span>
                    <span className="text-[10px] text-[#7CF6FF]">{sy.visualTheme}</span>
                  </div>
                  <div className="text-xs text-[#B5BFD9]">{unlocked ? sy.effectDesc : sy.unlockHint}</div>
                </div>
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => onEquipSaya(sy.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-black shrink-0 cursor-pointer ${
                      equipped
                        ? 'bg-[#E5B24C] text-[#090A0F]'
                        : 'bg-[#222B45] text-[#FFF7E2] border border-[#4E5E8C]'
                    }`}
                  >
                    {equipped ? '装備中' : '装備する'}
                  </button>
                ) : (
                  <span className="text-[11px] text-[#6E7896] shrink-0">未解放</span>
                )}
              </div>
            );
          })}
      </div>

      <button
        type="button"
        onClick={onBack}
        className="w-full py-3 rounded-xl bg-[#192033] text-[#F5EFE2] font-bold text-sm border border-[#E5B24C]/60 cursor-pointer"
      >
        出陣メニューへもどる
      </button>
    </main>
  );
};
