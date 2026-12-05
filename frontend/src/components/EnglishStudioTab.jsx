import React, { useState, useEffect } from 'react';
import { Volume2, Headphones, BookOpen, Pencil, RotateCcw, CheckCircle2 } from 'lucide-react';
import { SpringCard, SpringButton, SpringCelebrationBurst } from './SpringPrimitives';
import { api } from '../lib/api';
import { speakText, playChime } from '../lib/speech';

export function EnglishStudioTab({ curriculum, activeGrade, arabicHints, audioEnabled, onAwardSaved }) {
  const eng = curriculum?.english;
  const [subTab, setSubTab] = useState('listening'); // 'listening' | 'reading' | 'spelling' | 'writing'
  const [burstKey, setBurstKey] = useState(0);

  // Listening
  const [showScript, setShowScript] = useState(false);
  const [listenPicked, setListenPicked] = useState('');

  // Word Spelling
  const targetWord = eng?.spellingWord?.word || 'FORT';
  const [placedLetters, setPlacedLetters] = useState([]);
  const [spellingSolved, setSpellingSolved] = useState(false);

  // Writing
  const [essay, setEssay] = useState('');
  const [writingSaved, setWritingSaved] = useState(false);

  const scrambled = [...targetWord].reverse();

  useEffect(() => {
    setListenPicked('');
    setShowScript(false);
    setPlacedLetters([]);
    setSpellingSolved(false);
    setEssay('');
    setWritingSaved(false);
  }, [activeGrade]);

  if (!eng) return null;

  const handleListeningAnswer = async (choice) => {
    setListenPicked(choice);
    if (choice === eng.listeningAnswer) {
      playChime('star', audioEnabled);
      setBurstKey((k) => k + 1);
      const res = await api.awardStar({ stars: 2, activityKey: `eng-listen-g${activeGrade}` });
      onAwardSaved(res.state);
    } else {
      playChime('error', audioEnabled);
    }
  };

  const handlePickTile = async (letter, idx) => {
    if (spellingSolved || placedLetters.some((x) => x.idx === idx)) return;
    const next = [...placedLetters, { letter, idx }];
    setPlacedLetters(next);
    if (next.length === targetWord.length) {
      const built = next.map((x) => x.letter).join('');
      if (built === targetWord) {
        playChime('star', audioEnabled);
        setSpellingSolved(true);
        setBurstKey((k) => k + 1);
        const res = await api.awardStar({ stars: 2, activityKey: `eng-spell-g${activeGrade}` });
        onAwardSaved(res.state);
      } else {
        playChime('error', audioEnabled);
      }
    }
  };

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;

  const handleCheckWriting = async () => {
    if (wordCount < 5) return;
    playChime('star', audioEnabled);
    setWritingSaved(true);
    setBurstKey((k) => k + 1);
    const res = await api.awardStar({ stars: 2, activityKey: `eng-write-g${activeGrade}` });
    onAwardSaved(res.state);
  };

  return (
    <div className="space-y-5">
      <SpringCelebrationBurst triggerKey={burstKey} />

      {/* 4 Sub-Tab Studio Switcher matching reference L·R·S·W */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { id: 'listening', icon: Headphones, title: 'Listening', desc: 'Hear & answer', bg: 'bg-[#0d7377]' },
          { id: 'reading', icon: BookOpen, title: 'Reading', desc: 'Story & vocabulary', bg: 'bg-[#132645]' },
          { id: 'spelling', icon: SparklesIcon, title: 'Word Tiles', desc: 'Build key words', bg: 'bg-[#b8862b]' },
          { id: 'writing', icon: Pencil, title: 'Writing', desc: 'Guided sentences', bg: 'bg-[#8f1d21]' }
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <SpringCard
              key={t.id}
              onClick={() => setSubTab(t.id)}
              className={`cursor-pointer rounded-2xl p-4 flex items-center gap-3 transition ${
                active ? `${t.bg} text-white shadow-lg` : 'card-elevated hover:border-[#0d7377]'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <div>
                <p className="text-sm font-extrabold">{t.title}</p>
                <p className={`text-[11px] ${active ? 'text-white/85' : 'text-[var(--muted)]'}`}>{t.desc}</p>
              </div>
            </SpringCard>
          );
        })}
      </div>

      {/* Sub-Tab 1: Listening */}
      {subTab === 'listening' && (
        <div className="grid gap-5 md:grid-cols-2">
          <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-6 text-center space-y-4">
            <div className="flex justify-between items-center">
              <span className="rounded-full bg-teal-50 dark:bg-teal-900/40 px-3 py-1 text-xs font-extrabold text-[#0d7377] dark:text-teal-200">
                🎧 {eng.stage}
              </span>
              <button
                type="button"
                onClick={() => setShowScript((s) => !s)}
                className="rounded-lg border border-[var(--border)] px-3 py-1 text-xs font-bold"
              >
                {showScript ? 'Hide Text' : 'Show Text'}
              </button>
            </div>
            <div className="text-5xl py-2">🎙️</div>
            <h3 className="font-serif-display text-xl font-bold">Listen & Answer</h3>
            <div className="flex justify-center gap-3">
              <SpringButton
                onClick={() => speakText(eng.listeningPrompt, { rate: 1.0, enabled: audioEnabled })}
                className="rounded-xl bg-[#0d7377] px-5 py-2.5 text-sm font-extrabold text-white flex items-center gap-2"
              >
                <Volume2 className="h-4 w-4" /> Play Audio
              </SpringButton>
              <SpringButton
                onClick={() => speakText(eng.listeningPrompt, { rate: 0.72, enabled: audioEnabled })}
                className="rounded-xl bg-amber-100 dark:bg-amber-900/40 px-4 py-2.5 text-sm font-extrabold text-amber-800 dark:text-amber-200"
              >
                🐢 Slow
              </SpringButton>
            </div>
            {showScript && (
              <p className="rounded-2xl bg-[var(--surface-soft)] border border-[var(--border)] p-3.5 text-xs font-semibold italic">
                “{eng.listeningPrompt}”
              </p>
            )}
          </SpringCard>

          <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-6 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377]">Listening Check</p>
            <h4 className="font-serif-display text-xl font-bold">{eng.listeningQuestion}</h4>
            <div className="space-y-2.5">
              {eng.listeningChoices.map((c, idx) => {
                const picked = listenPicked === c;
                const right = c === eng.listeningAnswer;
                return (
                  <SpringButton
                    key={c}
                    onClick={() => handleListeningAnswer(c)}
                    className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold flex items-center gap-3 ${
                      picked && right
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : picked && !right
                        ? 'border-rose-400 bg-rose-50 text-rose-700'
                        : 'border-[var(--border)] bg-[var(--surface-soft)]'
                    }`}
                  >
                    <span className="rounded bg-black/10 px-2 py-0.5 text-xs font-extrabold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{c}</span>
                  </SpringButton>
                );
              })}
            </div>
          </SpringCard>
        </div>
      )}

      {/* Sub-Tab 2: Reading */}
      {subTab === 'reading' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <SpringCard hoverLift={false} className="lg:col-span-7 rounded-3xl card-elevated p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif-display text-2xl font-bold">{eng.passageTitle}</h3>
              <div className="flex gap-2">
                <SpringButton
                  onClick={() => speakText(eng.sentences.join(' '), { rate: 1.0, enabled: audioEnabled })}
                  className="rounded-xl bg-[#132645] px-4 py-2 text-xs font-bold text-white flex items-center gap-1.5"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Read Aloud
                </SpringButton>
                <SpringButton
                  onClick={() => speakText(eng.sentences.join(' '), { rate: 0.72, enabled: audioEnabled })}
                  className="rounded-xl bg-amber-100 dark:bg-amber-900/40 px-3 py-2 text-xs font-bold text-amber-800 dark:text-amber-200"
                >
                  🐢 Slow
                </SpringButton>
              </div>
            </div>
            <div className="space-y-3">
              {eng.sentences.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4"
                >
                  <p className="text-sm font-medium leading-relaxed">{s}</p>
                  <button
                    type="button"
                    onClick={() => speakText(s, { enabled: audioEnabled })}
                    className="shrink-0 rounded-xl bg-teal-100 dark:bg-teal-900/50 p-2 text-[#0d7377] dark:text-teal-300"
                    aria-label={`Read sentence ${i + 1}`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </SpringCard>

          <SpringCard hoverLift={false} className="lg:col-span-5 rounded-3xl card-elevated p-6 space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377]">Story Vocabulary</p>
            {eng.vocab.map((v) => (
              <button
                key={v.word}
                type="button"
                onClick={() => speakText(`${v.word}. ${v.def}`, { enabled: audioEnabled })}
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 text-left hover:border-[#0d7377]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold">
                    {v.word} {arabicHints && <span className="text-xs text-[#0d7377] ml-1.5">{v.arabic}</span>}
                  </span>
                  <Volume2 className="h-4 w-4 text-[#0d7377]" />
                </div>
                <p className="mt-1 text-xs text-[var(--muted)]">{v.def}</p>
              </button>
            ))}
          </SpringCard>
        </div>
      )}

      {/* Sub-Tab 3: Word Tiles Spelling */}
      {subTab === 'spelling' && (
        <SpringCard hoverLift={false} className="mx-auto max-w-xl rounded-3xl card-elevated p-6 text-center space-y-5">
          <div className="flex justify-between items-center">
            <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-extrabold text-amber-800 dark:text-amber-200">
              ✍️ Spell the Word
            </span>
            <SpringButton
              onClick={() => setPlacedLetters([])}
              className="rounded-xl border border-[var(--border)] p-2"
              aria-label="Reset letters"
            >
              <RotateCcw className="h-4 w-4" />
            </SpringButton>
          </div>
          <div className="text-5xl">{eng.spellingWord.emoji}</div>
          <p className="text-base font-extrabold">{eng.spellingWord.clue}</p>
          {arabicHints && <p className="text-xs font-bold text-[#0d7377]">{eng.spellingWord.arabic}</p>}

          <div className="flex justify-center gap-2.5">
            {Array.from({ length: targetWord.length }).map((_, i) => (
              <div
                key={i}
                className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-xl font-black"
              >
                {placedLetters[i]?.letter || '_'}
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2.5">
            {scrambled.map((ch, idx) => {
              const used = placedLetters.some((x) => x.idx === idx);
              return (
                <SpringButton
                  key={`${ch}-${idx}`}
                  disabled={used || spellingSolved}
                  onClick={() => handlePickTile(ch, idx)}
                  className="h-12 w-12 rounded-xl border-2 border-amber-400 bg-amber-50 dark:bg-amber-900/40 text-lg font-black disabled:opacity-35"
                >
                  {ch}
                </SpringButton>
              );
            })}
          </div>

          {spellingSolved && (
            <p className="text-sm font-extrabold text-emerald-600 flex items-center justify-center gap-1.5">
              <CheckCircle2 className="h-5 w-5" /> Awesome spelling! +2 ⭐
            </p>
          )}
        </SpringCard>
      )}

      {/* Sub-Tab 4: Guided Writing */}
      {subTab === 'writing' && (
        <SpringCard hoverLift={false} className="mx-auto max-w-2xl rounded-3xl card-elevated p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif-display text-xl font-bold">Guided Cambridge Writing</h3>
              <p className="text-sm text-[var(--muted)] mt-1">{eng.writingPrompt}</p>
            </div>
            <SpringButton
              onClick={() => speakText(eng.writingPrompt, { enabled: audioEnabled })}
              className="rounded-xl bg-[#0d7377] p-2.5 text-white"
            >
              <Volume2 className="h-4 w-4" />
            </SpringButton>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-[var(--muted)]">Key words:</span>
            {eng.writingKeywords.map((kw) => (
              <span key={kw} className="rounded-lg bg-amber-100 dark:bg-amber-900/40 px-2.5 py-1 font-bold text-amber-900 dark:text-amber-200">
                {kw}
              </span>
            ))}
          </div>
          <textarea
            id="english-writing-textarea"
            name="englishWriting"
            rows={4}
            value={essay}
            onChange={(e) => setEssay(e.target.value)}
            placeholder="Write your English sentences here (at least 5 words)..."
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 text-sm outline-none focus:border-[#0d7377]"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">Words: {wordCount} / 5+</span>
            <SpringButton
              disabled={wordCount < 5 || writingSaved}
              onClick={handleCheckWriting}
              className="rounded-xl bg-[#132645] px-5 py-2.5 text-xs font-extrabold text-white disabled:opacity-45"
            >
              {writingSaved ? '✓ Saved (+2 ⭐)' : 'Check Writing (+2 ⭐)'}
            </SpringButton>
          </div>
        </SpringCard>
      )}
    </div>
  );
}

function SparklesIcon(props) {
  return <span {...props}>🔤</span>;
}
