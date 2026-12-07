import React, { useState, useEffect, useMemo } from 'react';
import { animated, useSpring } from '@react-spring/web';
import { RotateCcw, Sparkles, Volume2, Zap, Anchor } from 'lucide-react';
import { SpringCard, SpringButton, SpringCelebrationBurst } from './SpringPrimitives';
import { api } from '../lib/api';
import { useI18n } from '../lib/i18n';
import { speakText, playChime, unlockAudio } from '../lib/speech';

function FloatingBubble({ children, selected, matched, onClick, index }) {
  const [hovered, setHovered] = useState(false);
  const floatSpring = useSpring({
    from: { y: 0 },
    to: async (next) => {
      while (!matched && !hovered) {
        await next({ y: index % 2 === 0 ? -4 : 4 });
        await next({ y: index % 2 === 0 ? 3 : -3 });
      }
    },
    config: { mass: 2, tension: 80, friction: 14 },
    pause: matched || hovered
  });

  if (matched) {
    return (
      <div className="flex h-16 items-center justify-center rounded-full border-2 border-dashed border-emerald-300 bg-emerald-50/40 dark:bg-emerald-950/30 text-xs font-extrabold text-emerald-600">
        ✓ Popped!
      </div>
    );
  }

  return (
    <animated.button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={floatSpring}
      className={`rounded-full border-2 px-4 py-3 text-sm font-extrabold shadow-md transition ${
        selected
          ? 'border-amber-500 bg-amber-100 dark:bg-amber-900/50 scale-105 ring-4 ring-amber-300/50 text-amber-950 dark:text-amber-100'
          : 'border-teal-300 bg-white dark:bg-slate-800 hover:border-[#0d7377] hover:scale-105'
      }`}
    >
      {children}
    </animated.button>
  );
}

export function GamesTab({ curriculum, activeGrade, audioEnabled, onGameSaved }) {
  const { isAr, tGrade } = useI18n();
  const [mode, setMode] = useState('bubbles'); // 'bubbles' | 'dhow' | 'sprint'
  const [burstKey, setBurstKey] = useState(0);

  const gameMeta = curriculum?.games || {};
  const easyNoTimer = Boolean(gameMeta.easyNoTimer);
  const pairs = gameMeta.bubblePairs || [];
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);

  const shuffledRight = useMemo(() => {
    const arr = [...pairs];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + activeGrade) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [pairs, activeGrade]);

  useEffect(() => {
    setMatchedIds([]);
    setSelectedLeft(null);
    setSelectedRight(null);
  }, [activeGrade]);

  const handlePickBubble = async (side, pairId) => {
    if (matchedIds.includes(pairId)) return;
    unlockAudio();
    playChime('tap', audioEnabled);
    const nextL = side === 'left' ? pairId : selectedLeft;
    const nextR = side === 'right' ? pairId : selectedRight;
    if (side === 'left') setSelectedLeft(pairId);
    if (side === 'right') setSelectedRight(pairId);

    if (nextL && nextR) {
      if (nextL === nextR) {
        playChime('success', audioEnabled);
        const updated = [...matchedIds, nextL];
        setMatchedIds(updated);
        setSelectedLeft(null);
        setSelectedRight(null);
        if (updated.length === pairs.length) {
          playChime('star', audioEnabled);
          setBurstKey((k) => k + 1);
          try {
            const res = await api.submitGame({ gameId: 'word-bubbles', grade: activeGrade, score: 100, starsEarned: 3 });
            if (res?.state) onGameSaved(res.state);
          } catch {
            // Offline safe
          }
        }
      } else {
        playChime('error', audioEnabled);
        setTimeout(() => {
          setSelectedLeft(null);
          setSelectedRight(null);
        }, 420);
      }
    }
  };

  // 2. Dhow Builder State
  const sequences = curriculum?.games?.builderSequences || [];
  const [seqIdx, setSeqIdx] = useState(0);
  const currentSeq = sequences[seqIdx] || { title: 'Order Steps', items: [] };
  const [deckItems, setDeckItems] = useState([]);
  const [sailed, setSailed] = useState(false);
  const [dhowMessage, setDhowMessage] = useState('');

  const scrambledItems = useMemo(() => {
    const copy = [...(currentSeq.items || [])];
    return copy.reverse();
  }, [currentSeq]);

  useEffect(() => {
    setDeckItems([]);
    setSailed(false);
    setDhowMessage('');
  }, [seqIdx, activeGrade]);

  const dhowSailSpring = useSpring({
    transform: sailed ? 'translateX(140px) rotate(-2deg)' : 'translateX(0px) rotate(0deg)',
    config: { mass: 1.5, tension: 120, friction: 16 }
  });

  const handleAddCrate = (item) => {
    if (sailed || deckItems.includes(item)) return;
    unlockAudio();
    playChime('tap', audioEnabled);
    setDeckItems((prev) => [...prev, item]);
    setDhowMessage('');
  };

  const handleSetSail = async () => {
    const isExact = JSON.stringify(deckItems) === JSON.stringify(currentSeq.items);
    if (isExact) {
      playChime('star', audioEnabled);
      setSailed(true);
      setBurstKey((k) => k + 1);
      setDhowMessage(isAr ? '⚓ أحسنت! الترتيب صحيح! +2 ⭐' : '⚓ Great job! Perfect order! +2 ⭐');
      try {
        const res = await api.submitGame({ gameId: 'dhow-builder', grade: activeGrade, score: 100, starsEarned: 2 });
        if (res?.state) onGameSaved(res.state);
      } catch {
        // Offline safe
      }
    } else {
      playChime('error', audioEnabled);
      setDhowMessage(isAr ? 'حاول مرة أخرى! أعد الترتيب واضغط تم!' : 'Not quite in order yet — click Reset and try again!');
    }
  };

  // 3. Unique Per-Class English Game Sprint / Calm Pop State
  const [sprintRunning, setSprintRunning] = useState(false);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintTime, setSprintTime] = useState(30);
  const [sprintAsked, setSprintAsked] = useState(0);
  const [sprintQ, setSprintQ] = useState(null);

  const generateSprintQ = () => {
    const customPool = gameMeta.sprintPool;
    const fallbackPool = [{ prompt: '☀️ "sun" starts with?', answer: 'S', options: ['S', 'A', 'B', 'M'] }];
    const pool = Array.isArray(customPool) && customPool.length > 0 ? customPool : fallbackPool;
    const item = pool[Math.floor(Math.random() * pool.length)];
    return {
      prompt: item.prompt,
      answer: item.answer,
      options: [...item.options].sort(() => Math.random() - 0.5)
    };
  };

  useEffect(() => {
    if (!sprintRunning || easyNoTimer) return;
    if (sprintTime <= 0) {
      setSprintRunning(false);
      api
        .submitGame({ gameId: 'fluency-sprint', grade: activeGrade, score: sprintScore, starsEarned: sprintScore >= 30 ? 3 : 1 })
        .then((res) => onGameSaved(res.state))
        .catch(() => {});
      return;
    }
    const t = setTimeout(() => setSprintTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sprintRunning, sprintTime, easyNoTimer]);

  const startSprint = () => {
    unlockAudio();
    playChime('step', audioEnabled);
    setSprintScore(0);
    setSprintAsked(0);
    setSprintTime(30);
    setSprintQ(generateSprintQ());
    setSprintRunning(true);
  };

  const answerSprint = async (opt) => {
    if (!sprintRunning || !sprintQ) return;
    let nextScore = sprintScore;
    if (opt === sprintQ.answer) {
      playChime('success', audioEnabled);
      nextScore = sprintScore + 10;
      setSprintScore(nextScore);
    } else {
      playChime('error', audioEnabled);
    }
    const nextAsked = sprintAsked + 1;
    setSprintAsked(nextAsked);

    if (easyNoTimer && nextAsked >= 5) {
      setSprintRunning(false);
      playChime('star', audioEnabled);
      setBurstKey((k) => k + 1);
      try {
        const res = await api.submitGame({ gameId: 'kg1-calm-pop', grade: -1, score: nextScore, starsEarned: 2 });
        if (res?.state) onGameSaved(res.state);
      } catch {
        // Offline safe
      }
      return;
    }
    setSprintQ(generateSprintQ());
  };

  return (
    <div className="space-y-5">
      <SpringCelebrationBurst triggerKey={burstKey} />

      {/* 3 Game Switcher Cards */}
      <div className="grid gap-3 md:grid-cols-3">
        {[
          {
            id: 'bubbles',
            icon: '🔵',
            badge: gameMeta.badge || tGrade(activeGrade),
            title: isAr ? 'فقاعات المطابقة العائمة' : (gameMeta.mode1Title || 'Floating Word Match'),
            desc: isAr ? 'طابق الأزواج الصحيحة' : (gameMeta.mode1Desc || 'Pop matching pairs'),
            activeBg: 'bg-[#0d7377]'
          },
          {
            id: 'dhow',
            icon: easyNoTimer ? '🚂' : '⛵',
            badge: isAr ? 'الترتيب' : (easyNoTimer ? 'EASY ORDER' : 'ORDERING'),
            title: isAr ? 'ترتيب الكلمات والجمل' : (gameMeta.mode2Title || 'Order Builder'),
            desc: isAr ? 'رتّب البطاقات بالترتيب الصحيح!' : (gameMeta.mode2Desc || 'Order items cleanly!'),
            activeBg: 'bg-[#132645]'
          },
          {
            id: 'sprint',
            icon: easyNoTimer ? '🌟' : '⚡',
            badge: tGrade(activeGrade),
            title: isAr ? (easyNoTimer ? 'لعبة الصور اللطيفة' : 'تحدي الإنجليزية السريع') : (gameMeta.mode3Title || 'English Quick Pop'),
            desc: isAr ? (easyNoTimer ? 'بدون توقيت • خذ وقتك!' : 'تحدي ٣٠ ثانية') : (gameMeta.mode3Desc || 'Quick English challenge'),
            activeBg: 'bg-[#8f1d21]'
          }
        ].map((g) => {
          const active = mode === g.id;
          return (
            <SpringCard
              key={g.id}
              onClick={() => setMode(g.id)}
              className={`cursor-pointer rounded-3xl p-4 transition ${
                active ? `${g.activeBg} text-white shadow-lg` : 'card-elevated hover:border-[#0d7377]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{g.icon}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-[var(--muted)]'}`}>
                  {g.badge}
                </span>
              </div>
              <h3 className="mt-2 text-base font-extrabold">{g.title}</h3>
              <p className={`text-xs ${active ? 'text-white/85' : 'text-[var(--muted)]'}`}>{g.desc}</p>
            </SpringCard>
          );
        })}
      </div>

      {/* Mode 1: Floating Match Bubbles */}
      {mode === 'bubbles' && (
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold">
                🔵 {isAr ? 'فقاعات الكلمات الإنجليزية العائمة' : (gameMeta.mode1Title || 'Floating English Word Bubbles')}
              </h2>
              <p className="text-xs text-[var(--muted)]">
                {isAr
                  ? 'اضغط على البطاقة الزرقاء ثم على المطابقة الذهبية!'
                  : (gameMeta.mode1Desc || 'Tap a blue bubble, then tap its matching gold bubble!')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-3.5 py-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-200">
                ✨ {matchedIds.length}/{pairs.length} {isAr ? 'أزواج' : 'Pairs'}
              </span>
              <SpringButton
                onClick={() => {
                  setMatchedIds([]);
                  setSelectedLeft(null);
                  setSelectedRight(null);
                }}
                className="rounded-full bg-[#0d7377] p-2 text-white"
                aria-label="Restart bubbles game"
              >
                <RotateCcw className="h-4 w-4" />
              </SpringButton>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-b from-sky-100/70 via-cyan-50/70 to-amber-100/50 dark:from-slate-800 dark:to-slate-900 p-5 border border-[var(--border)]">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <p className="text-center text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  🔵 {isAr ? 'الفقاعات' : 'Match Cards'}
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {pairs.map((p, i) => (
                    <FloatingBubble
                      key={`l-${p.id}`}
                      index={i}
                      matched={matchedIds.includes(p.id)}
                      selected={selectedLeft === p.id}
                      onClick={() => handlePickBubble('left', p.id)}
                    >
                      {p.emoji} {p.left}
                    </FloatingBubble>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-center text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  🟠 {isAr ? 'الإجابات' : 'Answers'}
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {shuffledRight.map((p, i) => (
                    <FloatingBubble
                      key={`r-${p.id}`}
                      index={i + 1}
                      matched={matchedIds.includes(p.id)}
                      selected={selectedRight === p.id}
                      onClick={() => handlePickBubble('right', p.id)}
                    >
                      {p.right}
                    </FloatingBubble>
                  ))}
                </div>
              </div>
            </div>

            {matchedIds.length === pairs.length && pairs.length > 0 && (
              <div className="mt-5 rounded-2xl bg-emerald-600 p-4 text-center text-white font-extrabold text-sm shadow">
                🎉 All bubbles popped! You earned +3 Golden Stars!
              </div>
            )}
          </div>
        </SpringCard>
      )}

      {/* Mode 2: Dhow Order Builder */}
      {mode === 'dhow' && (
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold">⛵ Dhow Order Builder ({seqIdx + 1}/{sequences.length})</h2>
              <p className="text-xs font-semibold text-[#0d7377] dark:text-teal-300">{currentSeq.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <SpringButton
                onClick={() => speakText(currentSeq.title, { enabled: audioEnabled })}
                className="rounded-xl bg-[#0d7377] p-2 text-white"
              >
                <Volume2 className="h-4 w-4" />
              </SpringButton>
              <SpringButton
                onClick={() => {
                  setDeckItems([]);
                  setSailed(false);
                  setDhowMessage('');
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] px-3 py-2 text-xs font-bold"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset crates
              </SpringButton>
              <SpringButton
                onClick={() => setSeqIdx((i) => (i + 1) % Math.max(1, sequences.length))}
                className="rounded-xl bg-[#132645] px-3 py-2 text-xs font-bold text-white"
              >
                Next Puzzle
              </SpringButton>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-b from-sky-100/80 to-teal-500/20 dark:from-slate-800 dark:to-teal-950/60 p-6 border border-[var(--border)] space-y-6 overflow-hidden">
            {/* Available Crates */}
            <div className="flex flex-wrap justify-center gap-2.5">
              {scrambledItems.map((item) => {
                const used = deckItems.includes(item);
                return (
                  <SpringButton
                    key={item}
                    disabled={used}
                    onClick={() => handleAddCrate(item)}
                    className={`rounded-xl border-2 px-4 py-2 text-sm font-extrabold shadow-sm ${
                      used
                        ? 'border-slate-300 bg-slate-200/50 text-slate-400 opacity-40'
                        : 'border-amber-400 bg-amber-50 dark:bg-amber-900/40 text-amber-950 dark:text-amber-100 hover:bg-amber-100'
                    }`}
                  >
                    📦 {item}
                  </SpringButton>
                );
              })}
            </div>

            {/* Animated Dhow Boat Deck */}
            <animated.div style={dhowSailSpring} className="mx-auto max-w-xl text-center">
              <div className="mx-auto mb-1 text-3xl">⛵</div>
              <div className="rounded-b-3xl rounded-t-lg bg-[#8b5a2b] px-5 py-4 text-white shadow-lg border-t-4 border-amber-300">
                {deckItems.length === 0 ? (
                  <p className="text-xs font-bold text-amber-100">
                    <Anchor className="inline h-3.5 w-3.5 mr-1" /> Tap crates above in the right order to load the deck!
                  </p>
                ) : (
                  <div className="flex flex-wrap justify-center gap-2">
                    {deckItems.map((item, i) => (
                      <span key={i} className="rounded-lg bg-amber-100 px-3 py-1 text-xs font-extrabold text-[#132645]">
                        {i + 1}. {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </animated.div>

            <div className="text-center space-y-2">
              <SpringButton
                disabled={deckItems.length !== currentSeq.items.length || sailed}
                onClick={handleSetSail}
                className="rounded-full bg-[#0d7377] px-7 py-2.5 text-sm font-extrabold text-white shadow-md disabled:opacity-40"
              >
                ✨ Set Sail! ⛵
              </SpringButton>
              {dhowMessage && <p className="text-xs font-extrabold text-[#0d7377] dark:text-teal-300">{dhowMessage}</p>}
            </div>
          </div>
        </SpringCard>
      )}

      {/* Mode 3: Class-Specific Speed Sprint OR Calm KG1 Pop */}
      {mode === 'sprint' && (
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-6 text-center space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" /> {isAr ? `لعبة ${tGrade(activeGrade)}` : `${gameMeta.mode3Title || 'English Quick Pop'} (${tGrade(activeGrade)})`}
            </h2>
            <div className="flex items-center gap-3 text-sm font-extrabold">
              <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-amber-800 dark:text-amber-200">
                {isAr ? 'النقاط' : 'Score'}: {sprintScore}
              </span>
              {easyNoTimer ? (
                <span className="rounded-full bg-emerald-100 dark:bg-emerald-900/40 px-3 py-1 text-emerald-700 dark:text-emerald-200">
                  {isAr ? `السؤال ${Math.min(5, sprintAsked + 1)}/5` : `Card ${Math.min(5, sprintAsked + 1)}/5 • No Rush`}
                </span>
              ) : (
                <span className="rounded-full bg-rose-100 dark:bg-rose-900/40 px-3 py-1 text-rose-700 dark:text-rose-200">
                  ⏱ {sprintTime}s
                </span>
              )}
            </div>
          </div>

          {!sprintRunning ? (
            <div className="py-8 space-y-4">
              <p className="text-sm text-[var(--muted)]">
                {sprintTime === 0 || (easyNoTimer && sprintAsked >= 5)
                  ? `🌟 Well done! Score: ${sprintScore}!`
                  : easyNoTimer
                  ? 'Tap the matching sound or picture word — take all the time you need!'
                  : (gameMeta.mode3Desc || 'Answer quick English challenges in 30 seconds!')}
              </p>
              <SpringButton
                onClick={startSprint}
                className="rounded-full bg-[#8f1d21] px-8 py-3 text-sm font-extrabold text-white shadow-lg"
              >
                <Sparkles className="inline h-4 w-4 mr-1.5" />
                {sprintTime === 0 || (easyNoTimer && sprintAsked >= 5)
                  ? (isAr ? 'العب مرة أخرى' : 'Play Again')
                  : easyNoTimer
                  ? (isAr ? 'ابدأ اللعب 🌟' : 'Start Playing 🌟')
                  : (isAr ? 'ابدأ التحدي' : 'Start 30s Sprint')}
              </SpringButton>
            </div>
          ) : sprintQ ? (
            <div className="py-4 space-y-6">
              <div className="mx-auto inline-block rounded-3xl bg-[#132645] px-8 py-5 text-2xl sm:text-3xl font-black text-white shadow-xl">
                {sprintQ.prompt}
              </div>
              <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
                {sprintQ.options.map((opt) => (
                  <SpringButton
                    key={opt}
                    onClick={() => answerSprint(opt)}
                    className="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface-soft)] py-4 px-3 text-lg font-extrabold hover:border-[#0d7377]"
                  >
                    {opt}
                  </SpringButton>
                ))}
              </div>
            </div>
          ) : null}
        </SpringCard>
      )}
    </div>
  );
}
