import React, { useCallback, useState } from 'react';
import {
  applyCompanionSelection,
  applyOutfitSelection,
  applyPlanetSelection,
  isPlanetUnlocked,
  loadSave,
} from './engine/saveStore.js';
import { soundEngine } from './engine/soundEngine.js';
import TopBar from './components/TopBar.jsx';
import MapScreen from './components/MapScreen.jsx';
import CollectionScreen from './components/CollectionScreen.jsx';
import BattleScreen from './components/BattleScreen.jsx';
import DojoScreen from './components/DojoScreen.jsx';
import EndlessScreen from './components/EndlessScreen.jsx';

export default function App() {
  const [save, setSave] = useState(() => loadSave());
  const [screen, setScreen] = useState(() =>
    typeof window !== 'undefined' && window.location.search.includes('endlessTest=')
      ? 'endless'
      : 'map'
  ); // 'map' | 'collection' | 'battle' | 'dojo' | 'endless'
  const [battleRunId, setBattleRunId] = useState(0);
  const [combo, setCombo] = useState(0);
  const [musicOn, setMusicOn] = useState(() => soundEngine.settings.music);
  const [sfxOn, setSfxOn] = useState(() => soundEngine.settings.sfx);

  const handleToggleMusic = useCallback(() => {
    soundEngine.unlock();
    const next = !musicOn;
    soundEngine.setMusic(next);
    setMusicOn(next);
  }, [musicOn]);

  const handleToggleSfx = useCallback(() => {
    soundEngine.unlock();
    const next = !sfxOn;
    soundEngine.setSfx(next);
    setSfxOn(next);
  }, [sfxOn]);

  const handleSelectPlanet = useCallback((planetNum) => {
    soundEngine.unlock();
    soundEngine.tap();
    if (isPlanetUnlocked(planetNum, save)) {
      setSave(applyPlanetSelection(planetNum));
    } else {
      // Allow inspecting locked card info without changing saved selectedPlanet
      setSave((prev) => ({ ...prev, selectedPlanet: planetNum }));
    }
  }, [save]);

  const handlePlayPlanet = useCallback((planetNum) => {
    soundEngine.unlock();
    soundEngine.tap();
    const latest = loadSave();
    const clamped = Math.min(50, Math.max(1, Math.floor(planetNum || 1)));
    const target = isPlanetUnlocked(clamped, latest)
      ? clamped
      : clamped >= 26
        ? latest.unlockedPlanetN4
        : latest.unlockedPlanet;
    const updated = applyPlanetSelection(target);
    setSave(updated);
    setCombo(0);
    setBattleRunId((n) => n + 1);
    setScreen('battle');
  }, []);

  const handleSelectOutfit = useCallback((outfitId) => {
    soundEngine.unlock();
    soundEngine.tap();
    setSave(applyOutfitSelection(outfitId));
  }, []);

  const handleSelectCompanion = useCallback((friendId) => {
    soundEngine.unlock();
    soundEngine.tap();
    setSave((prev) =>
      applyCompanionSelection(prev.companionId === friendId ? null : friendId)
    );
  }, []);

  const handleExitToMap = useCallback(() => {
    soundEngine.tap();
    soundEngine.setCombo(0);
    setCombo(0);
    setSave(loadSave());
    setScreen('map');
  }, []);

  const isAurora = save.selectedPlanet >= 26;
  const battleTitle = isAurora
    ? `Planet ${save.selectedPlanet} · N4 L26–${save.selectedPlanet}`
    : `Planet ${save.selectedPlanet} · Lesson 1–${save.selectedPlanet}`;

  return (
    <div className={`kb-shell kb-screen-${screen}${isAurora ? ' aurora-galaxy' : ''}`}>
      {/* Clean nebula starfield (v2: no satellite clutter) */}
      <div className="kb-starfield" aria-hidden="true">
        <span className="kb-star s1">✦</span>
        <span className="kb-star s2">✦</span>
        <span className="kb-star s3">★</span>
        <span className="kb-star s4">✦</span>
        <span className="kb-star s5">·</span>
        <span className="kb-star s6">·</span>
      </div>

      <TopBar
        save={save}
        screen={screen}
        musicOn={musicOn}
        sfxOn={sfxOn}
        combo={combo}
        battleTitle={battleTitle}
        onToggleMusic={handleToggleMusic}
        onToggleSfx={handleToggleSfx}
        onBack={handleExitToMap}
        onOpenCollection={() => {
          soundEngine.unlock();
          soundEngine.tap();
          setScreen('collection');
        }}
      />

      <main className="kb-main">
        {screen === 'map' ? (
          <MapScreen
            save={save}
            onSelectPlanet={handleSelectPlanet}
            onPlayPlanet={handlePlayPlanet}
            onOpenCollection={() => {
              soundEngine.unlock();
              soundEngine.tap();
              setScreen('collection');
            }}
            onOpenDojo={() => {
              soundEngine.unlock();
              soundEngine.tap();
              setSave(loadSave());
              setScreen('dojo');
            }}
            onOpenEndless={() => {
              soundEngine.unlock();
              soundEngine.tap();
              setSave(loadSave());
              setCombo(0);
              setScreen('endless');
            }}
          />
        ) : null}

        {screen === 'dojo' ? (
          <DojoScreen
            save={save}
            onSaveUpdated={setSave}
            onExitMap={handleExitToMap}
          />
        ) : null}

        {screen === 'endless' ? (
          <EndlessScreen
            save={save}
            onSaveUpdated={setSave}
            onExitMap={handleExitToMap}
            onComboChange={setCombo}
          />
        ) : null}

        {screen === 'collection' ? (
          <CollectionScreen
            save={save}
            onSelectOutfit={handleSelectOutfit}
            onSelectCompanion={handleSelectCompanion}
            onBack={handleExitToMap}
          />
        ) : null}

        {screen === 'battle' ? (
          <BattleScreen
            key={`${save.selectedPlanet}-${battleRunId}`}
            planet={save.selectedPlanet}
            save={save}
            onSaveUpdated={setSave}
            onExitMap={handleExitToMap}
            onPlayPlanet={handlePlayPlanet}
            onComboChange={setCombo}
            onToggleMusic={handleToggleMusic}
          />
        ) : null}
      </main>
    </div>
  );
}
