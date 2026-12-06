import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Palette,
  Volume2,
  CheckCircle2,
  Play,
  RotateCcw,
  Lock,
  Binary,
  Sliders,
  FileText,
  ExternalLink
} from 'lucide-react';
import { SpringCard, SpringButton, SpringCelebrationBurst } from './SpringPrimitives';
import { api, gradeLabel } from '../lib/api';
import { speakText, playChime } from '../lib/speech';

const ART_PALETTE = ['#132645', '#0d7377', '#b8862b', '#8f1d21', '#10b981', '#f59e0b', '#ec4899', '#ffffff'];

function mixColours(c1, c2) {
  if (c1 === c2) return { name: c1, hex: c1 === 'Red' ? '#dc2626' : c1 === 'Yellow' ? '#eab308' : '#2563eb' };
  const set = [c1, c2].sort().join('+');
  if (set === 'Red+Yellow') return { name: 'Orange 🧡 (Secondary)', hex: '#ea580c' };
  if (set === 'Blue+Yellow') return { name: 'Green 💚 (Secondary)', hex: '#16a34a' };
  if (set === 'Blue+Red') return { name: 'Purple 💜 (Secondary)', hex: '#7c3aed' };
  return { name: c1, hex: '#0d7377' };
}

export function ComputingArtTab({
  curriculum,
  activeGrade,
  initialMode = 'computing',
  arabicHints,
  audioEnabled,
  onAwardSaved
}) {
  const computing = curriculum?.computing;
  const art = curriculum?.art;
  const uploadedResources = curriculum?.uploadedResources || [];

  const [studioMode, setStudioMode] = useState(initialMode); // 'computing' | 'art'
  const [selectedStrandId, setSelectedStrandId] = useState(null);
  const [pickedChoice, setPickedChoice] = useState(null);
  const [solved, setSolved] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Interactive Computing widgets
  const [binaryVal, setBinaryVal] = useState(13);
  const [cipherInput, setCipherInput] = useState('IPS');
  const [gateA, setGateA] = useState(true);
  const [gateB, setGateB] = useState(false);

  // Interactive Art 0067 widgets
  const [paint1, setPaint1] = useState('Yellow');
  const [paint2, setPaint2] = useState('Blue');
  const [activeBrush, setActiveBrush] = useState('#0d7377');
  const [mosaic, setMosaic] = useState(() => Array(36).fill('#f8fafc'));
  const [mirrorSymmetry, setMirrorSymmetry] = useState(true);

  const activeModule = studioMode === 'computing' ? computing : art;
  const strands = activeModule?.strands || [];
  const activeStrand = strands.find((s) => s.id === selectedStrandId) || strands[0];

  useEffect(() => {
    setStudioMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setSelectedStrandId(null);
    setPickedChoice(null);
    setSolved(false);
  }, [activeGrade, studioMode]);

  if (!activeModule || !activeStrand) return null;

  const mixedPaint = mixColours(paint1, paint2);

  const caesarShift = (txt, shift = 3) =>
    txt
      .toUpperCase()
      .replace(/[A-Z]/g, (ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65));

  const numberCipher = (txt) =>
    txt
      .toUpperCase()
      .split('')
      .map((ch) => (ch >= 'A' && ch <= 'Z' ? ch.charCodeAt(0) - 64 : ch))
      .join('-');

  const handleTileClick = (idx) => {
    const next = [...mosaic];
    next[idx] = activeBrush;
    if (mirrorSymmetry) {
      const row = Math.floor(idx / 6);
      const col = idx % 6;
      const mirrorCol = 5 - col;
      next[row * 6 + mirrorCol] = activeBrush;
    }
    setMosaic(next);
  };

  const handleAnswerCheck = async (choice) => {
    setPickedChoice(choice);
    if (choice === activeStrand.check.answer) {
      playChime('star', audioEnabled);
      setSolved(true);
      setBurstKey((k) => k + 1);
      const res = await api.awardStar({
        stars: 2,
        activityKey: `${studioMode}-g${activeGrade}-${activeStrand.id}`
      });
      onAwardSaved(res.state);
    } else {
      playChime('error', audioEnabled);
    }
  };

  const tabResources = uploadedResources.filter((r) => r.target_tab === studioMode);

  return (
    <div className="space-y-5">
      <SpringCelebrationBurst triggerKey={burstKey} />

      {/* Top Mode Toggle: Cambridge Computing (0059 / 0860) vs Cambridge Art & Design (0067) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <SpringCard
          onClick={() => setStudioMode('computing')}
          className={`cursor-pointer rounded-2xl p-4 flex items-center gap-3.5 transition ${
            studioMode === 'computing' ? 'bg-[#132645] text-white shadow-lg' : 'card-elevated hover:border-[#0d7377]'
          }`}
        >
          <Cpu className="h-6 w-6 shrink-0 text-amber-300" />
          <div className="min-w-0">
            <p className="text-sm font-extrabold">
              Cambridge Computing ({Number(activeGrade) >= 7 ? '0860' : '0059'})
            </p>
            <p className={`text-xs truncate ${studioMode === 'computing' ? 'text-slate-300' : 'text-[var(--muted)]'}`}>
              Algorithms, Binary, Ciphers, Flowcharts &amp; Logic Gates
            </p>
          </div>
        </SpringCard>

        <SpringCard
          onClick={() => setStudioMode('art')}
          className={`cursor-pointer rounded-2xl p-4 flex items-center gap-3.5 transition ${
            studioMode === 'art' ? 'bg-[#8f1d21] text-white shadow-lg' : 'card-elevated hover:border-[#8f1d21]'
          }`}
        >
          <Palette className="h-6 w-6 shrink-0 text-amber-300" />
          <div className="min-w-0">
            <p className="text-sm font-extrabold">Cambridge Art &amp; Design (0067)</p>
            <p className={`text-xs truncate ${studioMode === 'art' ? 'text-rose-100' : 'text-[var(--muted)]'}`}>
              Experiencing, Making, Symmetry Mosaic &amp; Colour Mixing
            </p>
          </div>
        </SpringCard>
      </div>

      {/* Strand Switcher */}
      <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377]">{activeModule.stage}</p>
            <h2 className="font-serif-display text-xl sm:text-2xl font-bold mt-0.5">
              {studioMode === 'computing' ? `💻 ${gradeLabel(activeGrade)} Computing Lab` : `🎨 ${gradeLabel(activeGrade)} Art & Design Atelier`}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {strands.map((st) => (
              <SpringButton
                key={st.id}
                onClick={() => {
                  setSelectedStrandId(st.id);
                  setPickedChoice(null);
                  setSolved(false);
                }}
                className={`rounded-2xl border px-3.5 py-2 text-xs font-extrabold transition ${
                  activeStrand.id === st.id
                    ? 'border-[#0d7377] bg-[#0d7377] text-white shadow'
                    : 'border-[var(--border)] bg-[var(--surface-soft)]'
                }`}
              >
                {st.icon} {st.strand}
              </SpringButton>
            ))}
          </div>
        </div>
      </SpringCard>

      {/* Main Content Grid */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Interactive Sandbox (Computing Simulator OR Art Canvas) */}
        <SpringCard hoverLift={false} className="lg:col-span-7 rounded-3xl card-elevated p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="rounded-full bg-indigo-50 dark:bg-indigo-900/40 px-2.5 py-1 text-[11px] font-extrabold text-indigo-700 dark:text-indigo-200">
                Code: {activeStrand.cambridgeCode}
              </span>
              <h3 className="mt-2 font-serif-display text-xl font-bold">{activeStrand.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">{activeStrand.summary}</p>
              {arabicHints && activeStrand.arabicHint && (
                <p dir="rtl" className="mt-2 text-xs font-bold text-[#0d7377] dark:text-teal-300">
                  {activeStrand.arabicHint}
                </p>
              )}
            </div>
            <SpringButton
              onClick={() => speakText(`${activeStrand.title}. ${activeStrand.summary}`, { enabled: audioEnabled })}
              aria-label="Listen"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0d7377] text-white"
            >
              <Volume2 className="h-4 w-4" />
            </SpringButton>
          </div>

          {studioMode === 'computing' ? (
            <div className="space-y-4">
              {/* Interactive Binary & Bit Representation (0059 / 0860) */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377] flex items-center gap-1.5">
                    <Binary className="h-4 w-4" /> Interactive Binary Byte Explorer (5CS.03 / 8CS.05)
                  </span>
                  <span className="rounded-lg bg-[#132645] px-2.5 py-1 text-xs font-extrabold text-white">
                    Decimal = {binaryVal} | Binary = {binaryVal.toString(2).padStart(6, '0')}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={63}
                  value={binaryVal}
                  onChange={(e) => setBinaryVal(Number(e.target.value))}
                  className="w-full accent-[#0d7377]"
                />
                <div className="grid grid-cols-6 gap-1.5 text-center">
                  {[32, 16, 8, 4, 2, 1].map((place) => {
                    const bit = (binaryVal & place) > 0 ? 1 : 0;
                    return (
                      <button
                        key={place}
                        type="button"
                        onClick={() => setBinaryVal((v) => v ^ place)}
                        className={`rounded-xl border py-2 text-xs font-extrabold transition ${
                          bit ? 'border-[#0d7377] bg-[#0d7377] text-white' : 'border-[var(--border)] bg-[var(--surface)]'
                        }`}
                      >
                        <div className="text-[10px] opacity-75">{place}</div>
                        <div className="text-base">{bit}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cipher Encoder (3DC.05 / 4DC.06) + Logic Gate Simulator (7CS.06) */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 space-y-2">
                  <p className="text-xs font-extrabold text-[#132645] dark:text-amber-300 flex items-center gap-1">
                    <Lock className="h-3.5 w-3.5" /> Secret Cipher Encoder
                  </p>
                  <input
                    type="text"
                    maxLength={8}
                    value={cipherInput}
                    onChange={(e) => setCipherInput(e.target.value)}
                    placeholder="Type word..."
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold uppercase outline-none focus:border-[#0d7377]"
                  />
                  <p className="text-[11px] font-bold">Number Code (A=1): <span className="text-[#0d7377]">{numberCipher(cipherInput || 'IPS')}</span></p>
                  <p className="text-[11px] font-bold">Caesar (+3): <span className="text-[#8f1d21] dark:text-amber-300">{caesarShift(cipherInput || 'IPS', 3)}</span></p>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 space-y-2.5">
                  <p className="text-xs font-extrabold text-[#132645] dark:text-amber-300 flex items-center gap-1">
                    <Sliders className="h-3.5 w-3.5" /> Boolean Logic Gate Switchboard
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGateA((v) => !v)}
                      className={`flex-1 rounded-xl py-1.5 text-xs font-extrabold ${gateA ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}
                    >
                      A = {gateA ? '1' : '0'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setGateB((v) => !v)}
                      className={`flex-1 rounded-xl py-1.5 text-xs font-extrabold ${gateB ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}
                    >
                      B = {gateB ? '1' : '0'}
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-center text-[11px] font-extrabold">
                    <div className="rounded-lg bg-[var(--surface)] p-1.5">AND: {gateA && gateB ? '1 ✅' : '0'}</div>
                    <div className="rounded-lg bg-[var(--surface)] p-1.5">OR: {gateA || gateB ? '1 ✅' : '0'}</div>
                    <div className="rounded-lg bg-[var(--surface)] p-1.5">NOT A: {!gateA ? '1 ✅' : '0'}</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Interactive Cambridge 0067 Primary Colour Blender */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#8f1d21] dark:text-amber-300">
                  🎨 Primary Colour Mixing Lab (E.02 / M.01)
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={paint1}
                    onChange={(e) => setPaint1(e.target.value)}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold"
                  >
                    <option value="Red">🔴 Red</option>
                    <option value="Yellow">🟡 Yellow</option>
                    <option value="Blue">🔵 Blue</option>
                  </select>
                  <span className="font-extrabold">+</span>
                  <select
                    value={paint2}
                    onChange={(e) => setPaint2(e.target.value)}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold"
                  >
                    <option value="Red">🔴 Red</option>
                    <option value="Yellow">🟡 Yellow</option>
                    <option value="Blue">🔵 Blue</option>
                  </select>
                  <span className="font-extrabold">=</span>
                  <div
                    className="flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-extrabold text-white shadow"
                    style={{ backgroundColor: mixedPaint.hex }}
                  >
                    <span>{mixedPaint.name}</span>
                  </div>
                </div>
              </div>

              {/* Interactive Symmetry Mosaic / Pattern Studio */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-[#132645] dark:text-amber-300">
                    🖌️ Symmetry Mosaic Pattern Canvas (M.02)
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMirrorSymmetry((m) => !m)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                        mirrorSymmetry ? 'bg-[#0d7377] text-white' : 'border border-[var(--border)]'
                      }`}
                    >
                      Mirror: {mirrorSymmetry ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMosaic(Array(36).fill('#f8fafc'))}
                      className="rounded-lg border border-[var(--border)] p-1.5"
                      aria-label="Clear canvas"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {ART_PALETTE.map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setActiveBrush(col)}
                      className={`h-7 w-7 rounded-full border-2 transition ${
                        activeBrush === col ? 'scale-110 border-[#0d7377] ring-2 ring-[#0d7377]' : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: col }}
                      aria-label={`Select color ${col}`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-6 gap-1.5 max-w-[260px] mx-auto">
                  {mosaic.map((col, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleTileClick(idx)}
                      className="aspect-square rounded-lg border border-slate-300 transition hover:scale-105"
                      style={{ backgroundColor: col }}
                      aria-label={`Paint tile ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </SpringCard>

        {/* Right: Cambridge Knowledge Check + Uploaded Resources */}
        <SpringCard hoverLift={false} className="lg:col-span-5 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377]">
            Cambridge {activeModule.frameworkCode} Check
          </span>
          <h4 className="font-serif-display text-lg font-bold">{activeStrand.check.question}</h4>

          <div className="space-y-2.5">
            {activeStrand.check.choices.map((c, idx) => {
              const chosen = pickedChoice === c;
              const right = c === activeStrand.check.answer;
              return (
                <SpringButton
                  key={c}
                  onClick={() => handleAnswerCheck(c)}
                  className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-xs font-bold flex items-center gap-3 ${
                    chosen && right
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : chosen && !right
                      ? 'border-rose-400 bg-rose-50 text-rose-700'
                      : 'border-[var(--border)] bg-[var(--surface-soft)]'
                  }`}
                >
                  <span className="rounded bg-black/10 px-2 py-0.5 text-[11px] font-extrabold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{c}</span>
                </SpringButton>
              );
            })}
          </div>

          {solved && (
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
              <p className="font-extrabold flex items-center gap-1.5 mb-1">
                <CheckCircle2 className="h-4 w-4" /> Awesome work! (+2 ⭐ Saved)
              </p>
              <p>{activeStrand.check.explanation}</p>
            </div>
          )}

          {tabResources.length > 0 && (
            <div className="pt-2 border-t border-[var(--border)] space-y-2">
              <p className="text-xs font-extrabold uppercase text-[#0d7377]">Uploaded Class Files</p>
              {tabResources.map((r) => (
                <a
                  key={r.id}
                  href={r.file_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2 text-xs font-bold hover:border-[#0d7377]"
                >
                  <span className="truncate flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-[#0d7377]" /> {r.title}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              ))}
            </div>
          )}
        </SpringCard>
      </div>
    </div>
  );
}
