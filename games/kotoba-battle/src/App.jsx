import React, { useCallback, useState } from 'react';
import {
  applyCompanionSelection,
  applyOutfitSelection,
  applyPlanetSelection,
  loadSave,
} from './engine/saveStore.js';
import { soundEngine } from './engine/soundEngine.js';
import TopBar from './components/TopBar.jsx';
import MapScreen from './components/MapScreen.jsx';
import CollectionScreen from './components/CollectionScreen.jsx';
import BattleScreen from './components/BattleScreen.jsx';

export default function App() {
  const [save, setSave] = useState(() => loadSave());
  const [screen, setScreen] = useState('map'); // 'map' | 'collection' | 'battle'
  const [battleNonce, setBattleNonce] = useState(0);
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
    if (planetNum <= save.unlockedPlanet) {
      setSave(applyPlanetSelection(planetNum));
    } else {
      // Allow inspecting locked card info without changing saved selectedPlanet
      setSave((prev) => ({ ...prev, selectedPlanet: planetNum }));
    }
  }, [save.unlockedPlanet]);

  const handlePlayPlanet = useCallback((planetNum) => {
    soundEngine.unlock();
    soundEngine.tap();
    const target = Math.min(loadSave().unlockedPlanet, Math.max(1, planetNum));
    const updated = applyPlanetSelection(target);
    setSave(updated);
    setCombo(0);
    setBattleNonce((n) => n + 1);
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

  return (
    <div className={`kb-shell kb-screen-${screen}`}>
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
        battleTitle={`Planet ${save.selectedPlanet} · Lesson 1–${save.selectedPlanet}`}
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
            key={`${save.selectedPlanet}-${battleNonce}`}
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
