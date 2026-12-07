import React, { useState, useEffect, useMemo } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { SpringButton } from './SpringPrimitives';
import { speakText, playChime, unlockAudio } from '../lib/speech';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function HangmanGame({ spec, audioEnabled, onWin }) {
  const puzzles = spec.puzzles || [];
  const [pIdx, setPIdx] = useState(0);
  const [guessed, setGuessed] = useState([]);
  const [wonCount, setWonCount] = useState(0);

  const cur = puzzles[pIdx] || puzzles[0];
  const word = String(cur?.word || 'STAR').toUpperCase();
  const wrongCount = guessed.filter((ch) => !word.includes(ch)).length;
  const maxWrong = 6;
  const isLost = wrongCount >= maxWrong;
  const isSolved = word.split('').every((ch) => guessed.includes(ch));

  const handleGuess = (ch) => {
    unlockAudio();
    if (guessed.includes(ch) || isLost || isSolved) return;
    const next = [...guessed, ch];
    setGuessed(next);
    if (word.includes(ch)) {
      playChime('success', audioEnabled);
      const allFound = word.split('').every((l) => next.includes(l));
      if (allFound) {
        playChime('star', audioEnabled);
        speakText(word.toLowerCase(), { rate: 0.9, enabled: audioEnabled });
        const nextWins = wonCount + 1;
        setWonCount(nextWins);
        onWin('hangman', nextWins * 100, 2);
      }
    } else {
      playChime('error', audioEnabled);
    }
  };

  if (!cur) return null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-[#0d7377]">
          Word {pIdx + 1} / {puzzles.length}
        </span>
        <div className="flex items-center gap-1">
          {Array.from({ length: maxWrong }, (_, i) => (
            <span key={i} className="text-base">{i < maxWrong - wrongCount ? '🏮' : '💨'}</span>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-[var(--surface-soft)] border border-[var(--border)] p-5 text-center space-y-3">
        <div className="text-3xl">{cur.emoji}</div>
        <p className="text-sm font-bold text-[var(--muted)]">{cur.clue}</p>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {word.split('').map((ch, i) => (
            <span
              key={i}
              className="flex h-11 w-9 sm:h-12 sm:w-10 items-center justify-center rounded-xl border-b-4 border-[#132645] bg-white dark:bg-slate-800 text-lg sm:text-xl font-black"
            >
              {guessed.includes(ch) || isLost ? ch : ''}
            </span>
          ))}
        </div>
      </div>

      {(isSolved || isLost) && (
        <div className={`rounded-2xl p-3.5 text-center text-sm font-extrabold text-white ${isSolved ? 'bg-emerald-600' : 'bg-rose-600'}`}>
          {isSolved ? `🎉 Solved "${word}"! +2 ⭐` : `Answer was "${word}"! Try the next puzzle!`}
          <div className="mt-2">
            <SpringButton
              onClick={() => {
                setGuessed([]);
                setPIdx((i) => (i + 1) % puzzles.length);
              }}
              className="rounded-full bg-white text-[#132645] px-5 py-1.5 text-xs font-extrabold"
            >
              Next Word →
            </SpringButton>
          </div>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-1.5">
        {ALPHABET.map((ch) => {
          const picked = guessed.includes(ch);
          const right = word.includes(ch);
          return (
            <button
              key={ch}
              type="button"
              disabled={picked || isSolved || isLost}
              onClick={() => handleGuess(ch)}
              className={`h-10 w-8 sm:w-9 rounded-lg text-xs font-extrabold transition ${
                picked && right
                  ? 'bg-emerald-600 text-white'
                  : picked && !right
                  ? 'bg-slate-200 dark:bg-slate-700 opacity-40'
                  : 'border border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]'
              }`}
            >
              {ch}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function WordSearchGame({ spec, audioEnabled, onWin }) {
  const grid = spec.grid || [];
  const placements = spec.placements || [];
  const [startCell, setStartCell] = useState(null);
  const [foundWords, setFoundWords] = useState([]);
  const [lockedCells, setLockedCells] = useState([]);

  const handleCellTap = (r, c) => {
    unlockAudio();
    const key = `${r}-${c}`;
    if (!startCell) {
      playChime('tap', audioEnabled);
      setStartCell({ r, c });
      return;
    }

    if (startCell.r === r && startCell.c === c) {
      setStartCell(null);
      return;
    }

    // Build straight-line cells horizontally or vertically between start & end
    const line = [];
    if (startCell.r === r) {
      const step = c > startCell.c ? 1 : -1;
      for (let x = startCell.c; x !== c + step; x += step) line.push(`${r}-${x}`);
    } else if (startCell.c === c) {
      const step = r > startCell.r ? 1 : -1;
      for (let y = startCell.r; y !== r + step; y += step) line.push(`${y}-${c}`);
    } else {
      playChime('error', audioEnabled);
      setStartCell(null);
      return;
    }

    const lineSig = line.join('|');
    const revSig = [...line].reverse().join('|');
    const match = placements.find(
      (pl) => !foundWords.includes(pl.word) && (pl.cells.join('|') === lineSig || pl.cells.join('|') === revSig)
    );

    if (match) {
      playChime('success', audioEnabled);
      speakText(match.word.toLowerCase(), { rate: 0.9, enabled: audioEnabled });
      const nextWords = [...foundWords, match.word];
      setFoundWords(nextWords);
      setLockedCells((prev) => [...prev, ...match.cells]);
      if (nextWords.length === placements.length) {
        playChime('star', audioEnabled);
        onWin('word-search', 100, 3);
      }
    } else {
      playChime('error', audioEnabled);
    }
    setStartCell(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold text-[var(--muted)]">
          Tap the <b>first letter</b> then the <b>last letter</b> of each hidden word!
        </p>
        <button
          type="button"
          onClick={() => {
            setStartCell(null);
            setFoundWords([]);
            setLockedCells([]);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1 text-xs font-bold"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {placements.map((pl) => {
          const ok = foundWords.includes(pl.word);
          return (
            <span
              key={pl.word}
              className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                ok ? 'bg-emerald-600 text-white line-through' : 'bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200'
              }`}
            >
              {ok ? '✓ ' : ''}{pl.word}
            </span>
          );
        })}
      </div>

      <div className="mx-auto max-w-sm space-y-1.5">
        {grid.map((row, r) => (
          <div key={r} className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}>
            {row.map((letter, c) => {
              const key = `${r}-${c}`;
              const isStart = startCell?.r === r && startCell?.c === c;
              const isLocked = lockedCells.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleCellTap(r, c)}
                  className={`aspect-square rounded-lg text-sm sm:text-base font-black transition ${
                    isLocked
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : isStart
                      ? 'bg-amber-400 text-slate-900 ring-2 ring-[#132645]'
                      : 'border border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {foundWords.length === placements.length && placements.length > 0 && (
        <div className="rounded-2xl bg-emerald-600 p-4 text-center text-white font-extrabold text-sm">
          🎉 Word Hunt Complete! All {placements.length} words uncovered! +3 ⭐
        </div>
      )}
    </div>
  );
}

export function TrackSwitchGame({ spec, audioEnabled, onWin }) {
  const cards = spec.cards || [];
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [done, setDone] = useState(false);

  const cur = cards[idx] || cards[0];

  const handleRoute = (side) => {
    unlockAudio();
    if (done || feedback || !cur) return;
    const isRight = side === cur.ans;
    const nextScore = isRight ? score + 20 : score;
    if (isRight) {
      playChime('success', audioEnabled);
      setScore(nextScore);
      setFeedback(`✓ Correct! ${cur.explain}`);
    } else {
      playChime('error', audioEnabled);
      setFeedback(`✕ Note: ${cur.explain}`);
    }

    setTimeout(() => {
      setFeedback('');
      if (idx + 1 < cards.length) {
        setIdx((i) => i + 1);
      } else {
        setDone(true);
        playChime('star', audioEnabled);
        onWin('track-switch', nextScore, nextScore >= 60 ? 3 : 2);
      }
    }, 1000);
  };

  if (!cur) return null;

  return (
    <div className="space-y-5 text-center">
      {done ? (
        <div className="py-8 space-y-4">
          <p className="text-4xl">🚂✨</p>
          <h3 className="font-serif-display text-2xl font-bold">Express Sorted! Score: {score} (+{score >= 60 ? 3 : 2} ⭐)</h3>
          <SpringButton
            onClick={() => {
              setIdx(0);
              setScore(0);
              setFeedback('');
              setDone(false);
            }}
            className="rounded-full bg-[#132645] px-6 py-2.5 text-sm font-extrabold text-white"
          >
            Play Again
          </SpringButton>
        </div>
      ) : (
        <>
          <div className="flex justify-between text-xs font-extrabold text-[var(--muted)]">
            <span>Track {idx + 1} / {cards.length}</span>
            <span className="text-[#0d7377]">Score: {score}</span>
          </div>

          <div className="rounded-3xl border-2 border-[#132645] bg-[#132645] p-6 text-white shadow-lg">
            <p className="text-lg sm:text-xl font-extrabold leading-relaxed">“{cur.text}”</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <SpringButton
              onClick={() => handleRoute('left')}
              className="rounded-2xl bg-[#0d7377] py-4 px-3 text-sm sm:text-base font-extrabold text-white shadow-md"
            >
              ⬅️ {spec.leftLabel}
            </SpringButton>
            <SpringButton
              onClick={() => handleRoute('right')}
              className="rounded-2xl bg-[#8f1d21] py-4 px-3 text-sm sm:text-base font-extrabold text-white shadow-md"
            >
              {spec.rightLabel} ➡️
            </SpringButton>
          </div>

          {feedback && (
            <p className="rounded-xl bg-amber-50 dark:bg-amber-900/30 p-3 text-xs font-extrabold text-[#132645] dark:text-amber-200">
              {feedback}
            </p>
          )}
        </>
      )}
    </div>
  );
}

export function WordScrambleGame({ spec, audioEnabled, onWin }) {
  const puzzles = spec.puzzles || [];
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState([]);
  const [msg, setMsg] = useState('');

  const cur = puzzles[idx] || puzzles[0];
  const scrambled = useMemo(() => {
    const arr = (cur?.word || '').split('').map((ch, i) => ({ id: `${ch}-${i}`, ch }));
    return arr.sort((a, b) => a.ch.localeCompare(b.ch));
  }, [cur]);

  const handleTile = (tile) => {
    unlockAudio();
    if (placed.some((p) => p.id === tile.id) || !cur) return;
    playChime('tap', audioEnabled);
    const next = [...placed, tile];
    setPlaced(next);
    if (next.length === cur.word.length) {
      if (next.map((x) => x.ch).join('') === cur.word) {
        playChime('star', audioEnabled);
        speakText(cur.word.toLowerCase(), { rate: 0.9, enabled: audioEnabled });
        setMsg(`✓ Spelled "${cur.word}"!`);
        setTimeout(() => {
          setPlaced([]);
          setMsg('');
          if (idx + 1 < puzzles.length) {
            setIdx((i) => i + 1);
          } else {
            onWin('word-scramble', 100, 3);
            setIdx(0);
          }
        }, 900);
      } else {
        playChime('error', audioEnabled);
        setMsg('Not quite! Reset and try another order.');
        setTimeout(() => {
          setPlaced([]);
          setMsg('');
        }, 600);
      }
    }
  };

  if (!cur) return null;

  return (
    <div className="space-y-5 text-center">
      <div className="flex justify-between items-center text-xs font-extrabold">
        <span className="text-[#0d7377]">Word {idx + 1} / {puzzles.length}</span>
        <button type="button" onClick={() => setPlaced([])} className="rounded-lg border border-[var(--border)] px-3 py-1">
          Clear
        </button>
      </div>
      <div className="space-y-1">
        <span className="text-4xl">{cur.emoji}</span>
        <p className="text-sm font-bold text-[var(--muted)]">{cur.clue}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 min-h-[52px] rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--surface-soft)] p-3">
        {placed.map((t) => (
          <span key={t.id} className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#132645] text-white font-black">
            {t.ch}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {scrambled.map((tile) => {
          const used = placed.some((p) => p.id === tile.id);
          return (
            <SpringButton
              key={tile.id}
              disabled={used}
              onClick={() => handleTile(tile)}
              className={`h-11 w-11 rounded-xl border-2 text-base font-black ${
                used ? 'opacity-30' : 'border-[#b8862b] bg-amber-50 dark:bg-amber-900/40'
              }`}
            >
              {tile.ch}
            </SpringButton>
          );
        })}
      </div>

      {msg && <p className="text-xs font-extrabold text-[#0d7377]">{msg}</p>}
    </div>
  );
}

export function SentenceSurgeonGame({ spec, audioEnabled, onWin }) {
  const cases = spec.cases || [];
  const [idx, setIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [healed, setHealed] = useState(false);

  const cur = cases[idx] || cases[0];

  const handleTapToken = (i) => {
    unlockAudio();
    if (healed || !cur) return;
    if (i === cur.badIdx) {
      playChime('success', audioEnabled);
      setSelectedIdx(i);
    } else {
      playChime('error', audioEnabled);
    }
  };

  const handleFixChoice = (opt) => {
    unlockAudio();
    if (!cur) return;
    if (opt === cur.answer) {
      playChime('star', audioEnabled);
      setHealed(true);
      setTimeout(() => {
        setSelectedIdx(null);
        setHealed(false);
        if (idx + 1 < cases.length) {
          setIdx((i) => i + 1);
        } else {
          onWin('sentence-surgeon', 100, 3);
          setIdx(0);
        }
      }, 1100);
    } else {
      playChime('error', audioEnabled);
    }
  };

  if (!cur) return null;

  return (
    <div className="space-y-5">
      <div className="flex justify-between text-xs font-extrabold">
        <span className="text-[#8f1d21] dark:text-amber-300">🩺 Case {idx + 1} / {cases.length}</span>
        <span className="text-[var(--muted)]">Tap the broken word/mark below!</span>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-5 justify-center">
        {(cur.tokens || []).map((tok, i) => {
          const isTarget = selectedIdx === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => handleTapToken(i)}
              className={`rounded-xl px-3 py-2 text-sm sm:text-base font-extrabold transition ${
                healed && i === cur.badIdx
                  ? 'bg-emerald-600 text-white'
                  : isTarget
                  ? 'bg-amber-400 text-slate-900 ring-2 ring-[#8f1d21]'
                  : 'border border-[var(--border)] bg-white dark:bg-slate-800 hover:border-[#8f1d21]'
              }`}
            >
              {healed && i === cur.badIdx ? cur.answer : tok}
            </button>
          );
        })}
      </div>

      {selectedIdx === cur.badIdx && !healed && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 dark:bg-amber-900/30 p-4 text-center space-y-2.5">
          <p className="text-xs font-extrabold uppercase text-amber-800 dark:text-amber-200">Pick the clean fix:</p>
          <div className="flex justify-center gap-3">
            {(cur.options || []).map((opt) => (
              <SpringButton
                key={opt}
                onClick={() => handleFixChoice(opt)}
                className="rounded-xl bg-[#132645] px-5 py-2 text-sm font-extrabold text-white"
              >
                {opt}
              </SpringButton>
            ))}
          </div>
        </div>
      )}

      {healed && (
        <p className="rounded-xl bg-emerald-100 dark:bg-emerald-900/40 p-3 text-center text-xs font-extrabold text-emerald-800 dark:text-emerald-200">
          ✓ Healed! {cur.explain}
        </p>
      )}
    </div>
  );
}
