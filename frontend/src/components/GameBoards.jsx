import React, { useState, useEffect, useMemo } from 'react';
import { RotateCcw, Heart, Sparkles } from 'lucide-react';
import { SpringCard, SpringButton } from './SpringPrimitives';
import { speakText, playChime, unlockAudio } from '../lib/speech';

const BALLOON_COLORS = [
  'bg-rose-500 border-rose-700',
  'bg-amber-400 border-amber-600 text-slate-900',
  'bg-teal-500 border-teal-700',
  'bg-violet-500 border-violet-700',
  'bg-sky-500 border-sky-700'
];

export function BalloonPopGame({ spec, audioEnabled, onWin }) {
  const rounds = spec.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [popped, setPopped] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [done, setDone] = useState(false);

  const cur = rounds[roundIdx] || rounds[0];

  const handlePop = (item) => {
    unlockAudio();
    if (popped || done || !cur) return;
    if (item.label === cur.answer) {
      playChime('star', audioEnabled);
      speakText(`${item.label}!`, { rate: 0.9, enabled: audioEnabled });
      setPopped(true);
      setFeedback(`🎉 Pop! ${item.emoji} ${item.label}!`);
      setTimeout(() => {
        if (roundIdx + 1 < rounds.length) {
          setRoundIdx((r) => r + 1);
          setPopped(false);
          setFeedback('');
        } else {
          setDone(true);
          onWin('balloon-pop', 100, 3);
        }
      }, 750);
    } else {
      playChime('error', audioEnabled);
      setFeedback(`Try again! Look for ${cur.prompt}`);
    }
  };

  if (!cur) return null;

  return (
    <div className="rounded-3xl bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 dark:from-slate-800 dark:to-slate-900 p-5 sm:p-7 space-y-5 border border-[var(--border)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-white/90 dark:bg-slate-900 px-3.5 py-1 text-xs font-extrabold text-[#0d7377]">
          🎈 Balloon {Math.min(roundIdx + 1, rounds.length)} / {rounds.length}
        </span>
        <button
          type="button"
          onClick={() => speakText(cur.prompt, { rate: 0.9, enabled: audioEnabled })}
          className="rounded-full bg-[#132645] px-4 py-1.5 text-xs font-extrabold text-white"
        >
          🔊 Hear Prompt
        </button>
      </div>

      {done ? (
        <div className="py-8 text-center space-y-4">
          <p className="text-4xl">🎈🎉</p>
          <h3 className="font-serif-display text-2xl font-bold">All Balloons Popped! +3 ⭐</h3>
          <SpringButton
            onClick={() => {
              setRoundIdx(0);
              setPopped(false);
              setFeedback('');
              setDone(false);
            }}
            className="rounded-full bg-[#0d7377] px-6 py-2.5 text-sm font-extrabold text-white"
          >
            Play Again
          </SpringButton>
        </div>
      ) : (
        <>
          <div className="text-center">
            <h3 className="font-serif-display text-2xl sm:text-3xl font-extrabold text-[#132645] dark:text-white">
              {cur.prompt}
            </h3>
          </div>

          <div className="flex flex-wrap items-end justify-center gap-5 sm:gap-7 py-6 min-h-[190px]">
            {(cur.items || []).map((item, idx) => {
              const cls = BALLOON_COLORS[idx % BALLOON_COLORS.length];
              const isWinner = popped && item.label === cur.answer;
              return (
                <button
                  key={`${roundIdx}-${item.label}`}
                  type="button"
                  onClick={() => handlePop(item)}
                  style={{ animationDelay: `${idx * 180}ms` }}
                  className={`group flex flex-col items-center transition-all duration-300 ${
                    isWinner ? 'scale-125 opacity-0' : 'hover:-translate-y-2 active:scale-95 animate-bounce'
                  }`}
                >
                  <span
                    className={`flex h-24 w-20 sm:h-28 sm:w-24 flex-col items-center justify-center rounded-[50%_50%_46%_46%] border-b-4 text-white shadow-xl ${cls}`}
                  >
                    <span className="text-2xl sm:text-3xl">{item.emoji}</span>
                    <span className="text-lg sm:text-xl font-black tracking-wide">{item.label}</span>
                  </span>
                  <span className="h-7 w-0.5 bg-slate-500/70" />
                </button>
              );
            })}
          </div>

          {feedback && (
            <p className="text-center text-sm font-extrabold text-[#132645] dark:text-amber-300">{feedback}</p>
          )}
        </>
      )}
    </div>
  );
}

export function BasketCatchGame({ spec, audioEnabled, onWin }) {
  const rounds = spec.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [caughtIds, setCaughtIds] = useState([]);
  const [msg, setMsg] = useState('');
  const [finished, setFinished] = useState(false);

  const cur = rounds[roundIdx] || rounds[0];
  const needTotal = (cur?.items || []).filter((x) => x.match).length;

  const handleTap = (item) => {
    unlockAudio();
    if (finished || caughtIds.includes(item.id)) return;
    if (item.match) {
      playChime('success', audioEnabled);
      speakText(item.label, { rate: 0.9, enabled: audioEnabled });
      const next = [...caughtIds, item.id];
      setCaughtIds(next);
      setMsg(`✓ Put ${item.emoji} ${item.label} into basket!`);
      if (next.length >= needTotal) {
        setTimeout(() => {
          if (roundIdx + 1 < rounds.length) {
            setRoundIdx((r) => r + 1);
            setCaughtIds([]);
            setMsg('');
          } else {
            playChime('star', audioEnabled);
            setFinished(true);
            onWin('basket-catch', 100, 3);
          }
        }, 650);
      }
    } else {
      playChime('error', audioEnabled);
      setMsg(`Oops! ${item.emoji} ${item.label} stays outside the basket!`);
    }
  };

  if (!cur) return null;

  return (
    <div className="rounded-3xl bg-gradient-to-b from-amber-50 to-emerald-100 dark:from-slate-800 dark:to-slate-900 p-5 sm:p-6 space-y-5 border border-[var(--border)]">
      {finished ? (
        <div className="py-8 text-center space-y-4">
          <p className="text-4xl">🧺🌟</p>
          <h3 className="font-serif-display text-2xl font-bold">Picnic Basket Filled! +3 ⭐</h3>
          <SpringButton
            onClick={() => {
              setRoundIdx(0);
              setCaughtIds([]);
              setMsg('');
              setFinished(false);
            }}
            className="rounded-full bg-[#b8862b] px-6 py-2.5 text-sm font-extrabold text-white"
          >
            Play Again
          </SpringButton>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif-display text-lg sm:text-xl font-extrabold text-[#132645] dark:text-white">
              {cur.goal}
            </h3>
            <span className="rounded-full bg-white dark:bg-slate-900 px-3 py-1 text-xs font-extrabold text-emerald-700">
              {caughtIds.length} / {needTotal} Collected
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {(cur.items || []).map((item) => {
              const inBasket = caughtIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={inBasket}
                  onClick={() => handleTap(item)}
                  className={`rounded-2xl border-2 p-4 text-center transition ${
                    inBasket
                      ? 'border-dashed border-emerald-400 bg-emerald-50/50 opacity-40 scale-95'
                      : 'border-amber-300 bg-white dark:bg-slate-800 shadow-md hover:scale-105'
                  }`}
                >
                  <div className="text-4xl">{item.emoji}</div>
                  <p className="mt-1.5 text-sm font-extrabold">{item.label}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#8b5a2b] px-5 py-4 text-white text-center shadow-lg border-t-4 border-amber-300">
            <p className="text-xs font-extrabold text-amber-200 mb-2">🧺 INSIDE MY BASKET</p>
            <div className="flex justify-center gap-3 min-h-[34px]">
              {caughtIds.length === 0 ? (
                <span className="text-xs opacity-80">Tap matching pictures above!</span>
              ) : (
                caughtIds.map((id) => {
                  const found = cur.items.find((x) => x.id === id);
                  return (
                    <span key={id} className="text-2xl animate-bounce">
                      {found?.emoji}
                    </span>
                  );
                })
              )}
            </div>
          </div>

          {msg && <p className="text-center text-xs font-extrabold text-[#0d7377] dark:text-teal-300">{msg}</p>}
        </>
      )}
    </div>
  );
}

export function MemoryFlipGame({ spec, audioEnabled, onWin }) {
  const pairs = spec.pairs || [];
  const cards = useMemo(() => {
    const raw = [];
    pairs.forEach((p, idx) => {
      raw.push({ uid: `${p.id}-a-${idx}`, pairId: p.id, text: p.a });
      raw.push({ uid: `${p.id}-b-${idx}`, pairId: p.id, text: p.b });
    });
    for (let i = raw.length - 1; i > 0; i--) {
      const j = (i * 5 + 3) % (i + 1);
      [raw[i], raw[j]] = [raw[j], raw[i]];
    }
    return raw;
  }, [pairs]);

  const [flipped, setFlipped] = useState([]);
  const [solvedIds, setSolvedIds] = useState([]);
  const [moves, setMoves] = useState(0);

  const handleFlip = (uid) => {
    unlockAudio();
    if (flipped.length === 2 || flipped.includes(uid)) return;
    const card = cards.find((c) => c.uid === uid);
    if (!card || solvedIds.includes(card.pairId)) return;

    playChime('tap', audioEnabled);
    const next = [...flipped, uid];
    setFlipped(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      const c1 = cards.find((c) => c.uid === next[0]);
      const c2 = cards.find((c) => c.uid === next[1]);
      if (c1 && c2 && c1.pairId === c2.pairId) {
        playChime('success', audioEnabled);
        const updated = [...solvedIds, c1.pairId];
        setSolvedIds(updated);
        setFlipped([]);
        if (updated.length === pairs.length) {
          playChime('star', audioEnabled);
          onWin('memory-flip', 100, 3);
        }
      } else {
        setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-[#0d7377]">
          Matched: {solvedIds.length} / {pairs.length} • Moves: {moves}
        </span>
        <SpringButton
          onClick={() => {
            setFlipped([]);
            setSolvedIds([]);
            setMoves(0);
          }}
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] px-3 py-1.5 text-xs font-bold"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Board
        </SpringButton>
      </div>

      <div className={`grid gap-3 ${cards.length <= 6 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'}`}>
        {cards.map((c) => {
          const isOpen = flipped.includes(c.uid) || solvedIds.includes(c.pairId);
          const isSolved = solvedIds.includes(c.pairId);
          return (
            <button
              key={c.uid}
              type="button"
              onClick={() => handleFlip(c.uid)}
              className={`h-24 sm:h-28 rounded-2xl border-2 p-2 text-sm sm:text-base font-extrabold transition-all duration-300 ${
                isSolved
                  ? 'border-emerald-500 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-100'
                  : isOpen
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/40 text-[#132645] dark:text-white'
                  : 'border-[#132645] bg-[#132645] text-amber-300 shadow-md hover:scale-105'
              }`}
            >
              {isOpen ? c.text : '❓'}
            </button>
          );
        })}
      </div>

      {solvedIds.length === pairs.length && pairs.length > 0 && (
        <div className="rounded-2xl bg-emerald-600 p-4 text-center text-white font-extrabold text-sm">
          🎉 Memory Master! All pairs matched in {moves} moves! +3 ⭐
        </div>
      )}
    </div>
  );
}

export function WordTrainGame({ spec, audioEnabled, onWin }) {
  const words = spec.words || [];
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState([]);
  const [rolling, setRolling] = useState(false);

  const cur = words[idx] || words[0];
  const letters = useMemo(() => {
    if (!cur) return [];
    const arr = [...cur.word.split(''), cur.extra || 'S'].map((ch, i) => ({ id: `${ch}-${i}`, ch }));
    return arr.reverse();
  }, [cur]);

  const handleTapCar = (tile) => {
    unlockAudio();
    if (rolling || placed.some((p) => p.id === tile.id) || !cur) return;
    playChime('tap', audioEnabled);
    const next = [...placed, tile];
    setPlaced(next);
    if (next.length === cur.word.length) {
      const built = next.map((x) => x.ch).join('');
      if (built === cur.word) {
        playChime('star', audioEnabled);
        speakText(cur.word.toLowerCase(), { rate: 0.9, enabled: audioEnabled });
        setRolling(true);
        setTimeout(() => {
          setRolling(false);
          setPlaced([]);
          if (idx + 1 < words.length) {
            setIdx((n) => n + 1);
          } else {
            onWin('word-train', 100, 3);
            setIdx(0);
          }
        }, 1000);
      } else {
        playChime('error', audioEnabled);
        setTimeout(() => setPlaced([]), 450);
      }
    }
  };

  if (!cur) return null;

  return (
    <div className="overflow-hidden rounded-3xl bg-gradient-to-b from-amber-50 to-sky-50 dark:from-slate-800 dark:to-slate-900 p-5 sm:p-6 space-y-5 border border-[var(--border)]">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold text-[#132645] dark:text-amber-300">
          Word {idx + 1} of {words.length}
        </span>
        <button
          type="button"
          onClick={() => setPlaced([])}
          className="rounded-lg border border-[var(--border)] px-3 py-1 text-xs font-bold"
        >
          Clear Wagons
        </button>
      </div>

      <div className="text-center space-y-1">
        <div className="text-5xl">{cur.emoji}</div>
        <p className="text-sm font-bold text-[var(--muted)]">{cur.clue}</p>
      </div>

      {/* Train Track */}
      <div className={`flex flex-wrap items-center justify-center gap-2 rounded-2xl border-b-4 border-slate-500 bg-white/80 dark:bg-slate-800 p-4 transition-transform duration-700 ${rolling ? 'translate-x-12 scale-105' : ''}`}>
        <span className="text-3xl mr-1">🚂</span>
        {Array.from({ length: cur.word.length }, (_, k) => (
          <span
            key={k}
            className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#0d7377] bg-teal-50 dark:bg-teal-900/40 text-xl font-black text-[#132645] dark:text-white"
          >
            {placed[k]?.ch || '_'}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-2.5">
        {letters.map((tile) => {
          const used = placed.some((p) => p.id === tile.id);
          return (
            <SpringButton
              key={tile.id}
              disabled={used}
              onClick={() => handleTapCar(tile)}
              className={`h-12 w-12 rounded-2xl border-2 text-lg font-black ${
                used
                  ? 'opacity-30 border-slate-200'
                  : 'border-[#b8862b] bg-amber-100 dark:bg-amber-900/50 text-[#132645] dark:text-amber-200 shadow-md'
              }`}
            >
              {tile.ch}
            </SpringButton>
          );
        })}
      </div>
    </div>
  );
}

export function WordRainGame({ spec, audioEnabled, onWin }) {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [drops, setDrops] = useState([]);
  const pool = spec.drops || [];

  useEffect(() => {
    if (!running || lives <= 0 || score >= 75) return;
    const spawn = setInterval(() => {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (!pick) return;
      setDrops((prev) => [
        ...prev.slice(-6),
        { id: `${Date.now()}-${Math.random()}`, text: pick.text, good: pick.good, y: 0, x: 10 + Math.floor(Math.random() * 70) }
      ]);
    }, 1250);

    const tick = setInterval(() => {
      setDrops((prev) => prev.map((d) => ({ ...d, y: d.y + 3.2 })).filter((d) => d.y <= 92));
    }, 70);

    return () => {
      clearInterval(spawn);
      clearInterval(tick);
    };
  }, [running, lives, score, pool]);

  useEffect(() => {
    if (running && score >= 75) {
      setRunning(false);
      playChime('star', audioEnabled);
      onWin('word-rain', score, 3);
    } else if (running && lives <= 0) {
      setRunning(false);
    }
  }, [running, score, lives]);

  const handleCatch = (drop) => {
    unlockAudio();
    setDrops((prev) => prev.filter((d) => d.id !== drop.id));
    if (drop.good) {
      playChime('success', audioEnabled);
      setScore((s) => s + 15);
    } else {
      playChime('error', audioEnabled);
      setLives((l) => Math.max(0, l - 1));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-extrabold text-[#0d7377]">{spec.rule}</p>
        <div className="flex items-center gap-3 text-xs font-extrabold">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">Score: {score}/75</span>
          <span className="flex items-center gap-1 text-rose-600">
            {Array.from({ length: 3 }, (_, i) => (
              <Heart key={i} className={`h-4 w-4 ${i < lives ? 'fill-rose-500 text-rose-500' : 'text-slate-300'}`} />
            ))}
          </span>
        </div>
      </div>

      <div className="relative h-72 overflow-hidden rounded-3xl bg-gradient-to-b from-sky-600 via-sky-300 to-teal-200 border border-[var(--border)]">
        {!running ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center text-white bg-[#132645]/60">
            <h3 className="font-serif-display text-2xl font-bold">
              {score >= 75 ? '🎉 Rain Catcher Winner! +3 ⭐' : lives <= 0 ? 'Out of Hearts! Try Again!' : 'Catch Falling Words!'}
            </h3>
            <SpringButton
              onClick={() => {
                setScore(0);
                setLives(3);
                setDrops([]);
                setRunning(true);
              }}
              className="rounded-full bg-amber-500 px-7 py-2.5 text-sm font-extrabold text-white shadow-lg"
            >
              <Sparkles className="inline h-4 w-4 mr-1" /> {score >= 75 || lives <= 0 ? 'Play Again' : 'Start Rain Game'}
            </SpringButton>
          </div>
        ) : (
          drops.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => handleCatch(d)}
              style={{ top: `${d.y}%`, left: `${d.x}%` }}
              className="absolute -translate-x-1/2 rounded-full border-2 border-white bg-white/95 px-3.5 py-1.5 text-xs sm:text-sm font-extrabold text-[#132645] shadow-lg active:scale-95"
            >
              💧 {d.text}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
