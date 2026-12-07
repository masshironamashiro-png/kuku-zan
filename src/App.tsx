import React, { useCallback, useEffect, useState } from 'react';
import { BattleArena } from './components/BattleArena';
import { CollectionScreen } from './components/CollectionScreen';
import { ForgeScreen } from './components/ForgeScreen';
import { RankingScreen } from './components/RankingScreen';
import { ResultScreen } from './components/ResultScreen';
import { RubyText } from './components/RubyText';
import { TitleMenu } from './components/TitleMenu';
import {
  BattleResultSummary,
  DifficultyLevel,
  GameMode,
  InputMode,
  SaveData,
  ScreenId,
} from './types/game';
import { soundEngine } from './utils/audio';
import { loadSaveData, persistSaveData } from './utils/storage';

export default function App() {
  const [saveData, setSaveData] = useState<SaveData>(() => loadSaveData());
  const [screen, setScreen] = useState<ScreenId>('title');
  const [selectedMode, setSelectedMode] = useState<GameMode>('shugyo');
  const [selectedDan, setSelectedDan] = useState<number>(1);
  const [lastResult, setLastResult] = useState<BattleResultSummary | null>(null);
  const [battleNonce, setBattleNonce] = useState<number>(0);

  useEffect(() => {
    soundEngine.setEnabled(saveData.soundEnabled);
  }, [saveData.soundEnabled]);

  const updateSaveData = useCallback((updater: (prev: SaveData) => SaveData) => {
    setSaveData((prev) => {
      const next = updater(prev);
      persistSaveData(next);
      return next;
    });
  }, []);

  const handleToggleSound = () => {
    updateSaveData((prev) => {
      const nextSound = !prev.soundEnabled;
      soundEngine.setEnabled(nextSound);
      return { ...prev, soundEnabled: nextSound };
    });
  };

  const startBattle = (overrideMode?: GameMode, overrideDan?: number) => {
    if (overrideMode) setSelectedMode(overrideMode);
    if (overrideDan) setSelectedDan(overrideDan);
    setBattleNonce((n) => n + 1);
    setScreen('battle');
  };

  const handleGoHome = () => {
    soundEngine.stopBgm();
    setScreen('title');
  };

  return (
    <div className="min-h-dvh flex flex-col px-3 py-2 max-w-6xl mx-auto">
      {/* Clean 3-Zone Top Bar */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-4 bg-[#0E111A]/95 px-3.5 py-2 rounded-xl border border-[#E5B24C]/65">
        <button
          type="button"
          onClick={handleGoHome}
          className="font-wafu font-extrabold text-base sm:text-lg tracking-wider text-[#FFF6DE] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RubyText kanji="九九斬" reading="くくざん" showRuby={saveData.showRuby} />
        </button>

        <nav className="flex items-center gap-3 sm:gap-5 text-xs font-bold text-[#D8C7A3]">
          <button
            type="button"
            onClick={() => {
              soundEngine.stopBgm();
              setScreen('forge');
            }}
            className={`whitespace-nowrap shrink-0 hover:text-[#FFD166] transition cursor-pointer ${
              screen === 'forge' ? 'text-[#FFD166] underline underline-offset-4' : ''
            }`}
          >
            鍛冶・装備
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.stopBgm();
              setScreen('collection');
            }}
            className={`whitespace-nowrap shrink-0 hover:text-[#FFD166] transition cursor-pointer ${
              screen === 'collection' ? 'text-[#FFD166] underline underline-offset-4' : ''
            }`}
          >
            図鑑・81表
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.stopBgm();
              setScreen('info');
            }}
            className={`whitespace-nowrap shrink-0 hover:text-[#FFD166] transition cursor-pointer ${
              screen === 'info' ? 'text-[#FFD166] underline underline-offset-4' : ''
            }`}
          >
            記録・基準
          </button>
        </nav>

        <button
          type="button"
          onClick={handleToggleSound}
          className="text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-[#1A2033] text-[#F5EFE2] border border-[#3E4B70] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {saveData.soundEnabled ? '🔊 音・BGM' : '🔇 消音'}
        </button>
      </header>

      {screen === 'title' && (
        <TitleMenu
          selectedMode={selectedMode}
          selectedDan={selectedDan}
          saveData={saveData}
          onSelectMode={setSelectedMode}
          onSelectDan={setSelectedDan}
          onChangeInputMode={(mode: InputMode) =>
            updateSaveData((prev) => ({ ...prev, inputMode: mode }))
          }
          onChangeDifficulty={(diff: DifficultyLevel) =>
            updateSaveData((prev) => ({ ...prev, difficulty: diff }))
          }
          onToggleRuby={() =>
            updateSaveData((prev) => ({ ...prev, showRuby: !prev.showRuby }))
          }
          onOpenForge={() => setScreen('forge')}
          onOpenCollection={() => setScreen('collection')}
          onOpenInfo={() => setScreen('info')}
          onDeploy={() => startBattle()}
        />
      )}

      {screen === 'battle' && (
        <BattleArena
          key={battleNonce}
          mode={selectedMode}
          dan={selectedDan}
          saveData={saveData}
          onUpdateSaveData={updateSaveData}
          onFinish={(summary) => {
            setLastResult(summary);
            setScreen('result');
          }}
          onRetreat={handleGoHome}
        />
      )}

      {screen === 'result' && lastResult && (
        <ResultScreen
          result={lastResult}
          saveData={saveData}
          onRetry={() => startBattle()}
          onHome={handleGoHome}
        />
      )}

      {screen === 'forge' && (
        <ForgeScreen
          saveData={saveData}
          onEquipSword={(id) => updateSaveData((prev) => ({ ...prev, equippedSword: id }))}
          onEquipTsuba={(id) => updateSaveData((prev) => ({ ...prev, equippedTsuba: id }))}
          onEquipSaya={(id) => updateSaveData((prev) => ({ ...prev, equippedSaya: id }))}
          onBack={handleGoHome}
        />
      )}

      {screen === 'collection' && (
        <CollectionScreen
          saveData={saveData}
          onStartDanPractice={(dan) => startBattle('shugyo', dan)}
          onBack={handleGoHome}
        />
      )}

      {screen === 'info' && (
        <RankingScreen saveData={saveData} onBack={handleGoHome} />
      )}
    </div>
  );
}
