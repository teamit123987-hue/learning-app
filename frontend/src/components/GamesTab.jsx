import React, { useState, useEffect } from 'react';
import { SpringCard, SpringCelebrationBurst, SpringSlideQuestion, SpringTrailList } from './SpringPrimitives';
import { api } from '../lib/api';
import { useI18n } from '../lib/i18n';
import {
  BalloonPopGame,
  BasketCatchGame,
  MemoryFlipGame,
  WordTrainGame,
  WordRainGame
} from './GameBoards';
import {
  HangmanGame,
  WordSearchGame,
  TrackSwitchGame,
  WordScrambleGame,
  SentenceSurgeonGame
} from './GameBoardsUpper';

export function GamesTab({ curriculum, activeGrade, audioEnabled, onGameSaved }) {
  const { isAr, tGrade } = useI18n();
  const gameMeta = curriculum?.games || {};
  const modes = gameMeta.modes || [];
  const [selectedId, setSelectedId] = useState(modes[0]?.id || 'balloon-pop');
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    setSelectedId(modes[0]?.id || 'balloon-pop');
  }, [activeGrade, curriculum?.code]);

  const activeMode = modes.find((m) => m.id === selectedId) || modes[0];

  const handleGameWin = async (gameId, score = 100, starsEarned = 3) => {
    setBurstKey((k) => k + 1);
    try {
      const res = await api.submitGame({ gameId, grade: activeGrade, score, starsEarned });
      if (res?.state) onGameSaved(res.state);
    } catch {
      // Offline safe
    }
  };

  const renderBoard = () => {
    if (!activeMode) return null;
    switch (activeMode.engine) {
      case 'balloon-pop':
        return <BalloonPopGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      case 'basket-catch':
        return <BasketCatchGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      case 'memory-flip':
        return <MemoryFlipGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      case 'word-train':
        return <WordTrainGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      case 'word-rain':
        return <WordRainGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      case 'hangman':
        return <HangmanGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      case 'word-search':
        return <WordSearchGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      case 'track-switch':
        return <TrackSwitchGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      case 'word-scramble':
        return <WordScrambleGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      case 'sentence-surgeon':
        return <SentenceSurgeonGame spec={activeMode} audioEnabled={audioEnabled} onWin={handleGameWin} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-5">
      <SpringCelebrationBurst triggerKey={burstKey} />

      {/* 3 Class-Unique Game Switcher Cards */}
      <SpringTrailList
        items={modes}
        className="grid gap-3 md:grid-cols-3"
        renderItem={(m) => {
          const active = activeMode?.id === m.id;
          return (
            <SpringCard
              key={m.id}
              onClick={() => setSelectedId(m.id)}
              className={`cursor-pointer rounded-3xl p-4 transition ${
                active ? `${m.color} text-white shadow-lg` : 'card-elevated hover:border-[#0d7377]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{m.icon}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-[var(--muted)]'
                  }`}
                >
                  {gameMeta.badge || tGrade(activeGrade)}
                </span>
              </div>
              <h3 className="mt-2 text-base font-extrabold">{m.title}</h3>
              <p className={`text-xs ${active ? 'text-white/85' : 'text-[var(--muted)]'}`}>{m.desc}</p>
            </SpringCard>
          );
        }}
      />

      {/* Active Playable Game Arena */}
      {activeMode && (
        <SpringSlideQuestion itemKey={`${activeGrade}-${activeMode.id}`}>
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
            <div>
              <h2 className="text-lg font-extrabold flex items-center gap-2">
                <span>{activeMode.icon}</span>
                <span>{activeMode.title}</span>
              </h2>
              <p className="text-xs text-[var(--muted)]">{activeMode.desc}</p>
            </div>
            <span className="rounded-full bg-teal-50 dark:bg-teal-900/40 px-3 py-1 text-[11px] font-extrabold text-[#0d7377]">
              {isAr ? tGrade(activeGrade) : `${tGrade(activeGrade)} Game`}
            </span>
          </div>

          {renderBoard()}
        </SpringCard>
        </SpringSlideQuestion>
      )}
    </div>
  );
}
