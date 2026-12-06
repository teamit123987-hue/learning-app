import React, { useState } from 'react';
import { Volume2, RotateCcw, Sliders } from 'lucide-react';
import { SpringCard, SpringButton } from './SpringPrimitives';
import { speakText } from '../lib/speech';

export function VisualLabTab({ activeGrade, audioEnabled }) {
  const [labMode, setLabMode] = useState(
    activeGrade <= 3 ? 'tenframe' : activeGrade <= 6 ? 'fractions' : 'grapher'
  );

  // Ten-Frame Lab (Grades 1-3)
  const [tenCells, setTenCells] = useState([true, true, true, true, false, false, false, false, false, false]);
  const activeDots = tenCells.filter(Boolean).length;

  // Fraction Equivalence & Protractor (Grades 4-6)
  const [fracA, setFracA] = useState({ num: 1, den: 2 });
  const [fracB, setFracB] = useState({ num: 2, den: 4 });
  const [angleDeg, setAngleDeg] = useState(60);

  // Linear Function Grapher y = mx + c (Grades 7-9)
  const [slopeM, setSlopeM] = useState(1);
  const [interceptC, setInterceptC] = useState(1);

  const angleType =
    angleDeg < 90 ? 'Acute Angle (< 90°)' : angleDeg === 90 ? 'Right Angle (90°)' : angleDeg < 180 ? 'Obtuse Angle (91°–179°)' : 'Straight Angle (180°)';

  return (
    <div className="space-y-5">
      {/* Lab Tool Selector */}
      <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377] flex items-center gap-1.5">
              <Sliders className="h-3.5 w-3.5" /> Interactive Cambridge Visual Lab
            </p>
            <h2 className="font-serif-display text-2xl font-bold">
              Touch, Slide & Discover Math Concepts
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'tenframe', label: '🧮 Ten-Frame (KG1–G3)' },
              { id: 'fractions', label: '🍕 Fractions & Angles (G4–6)' },
              { id: 'grapher', label: '📈 Linear Grapher (G7–9)' }
            ].map((t) => (
              <SpringButton
                key={t.id}
                onClick={() => setLabMode(t.id)}
                className={`rounded-full px-4 py-2 text-xs font-extrabold border transition ${
                  labMode === t.id
                    ? 'border-[#0d7377] bg-[#0d7377] text-white'
                    : 'border-[var(--border)] bg-[var(--surface-soft)]'
                }`}
              >
                {t.label}
              </SpringButton>
            ))}
          </div>
        </div>
      </SpringCard>

      {/* Tool 1: Interactive Ten-Frame Builder */}
      {labMode === 'tenframe' && (
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold">Tap Squares to Make 10!</h3>
              <p className="text-xs text-[var(--muted)]">
                Number Bond: <strong>{activeDots}</strong> filled + <strong>{10 - activeDots}</strong> empty = <strong>10</strong>
              </p>
            </div>
            <div className="flex gap-2">
              <SpringButton
                onClick={() => speakText(`${activeDots} plus ${10 - activeDots} equals 10`, { enabled: audioEnabled })}
                className="rounded-xl bg-[#0d7377] px-3 py-2 text-xs font-bold text-white flex items-center gap-1"
              >
                <Volume2 className="h-4 w-4" /> Hear Bond
              </SpringButton>
              <SpringButton
                onClick={() => setTenCells(Array(10).fill(false))}
                className="rounded-xl border border-[var(--border)] p-2"
              >
                <RotateCcw className="h-4 w-4" />
              </SpringButton>
            </div>
          </div>

          <div className="mx-auto max-w-md grid grid-cols-5 gap-3 rounded-3xl border-2 border-[#132645]/20 bg-[var(--surface-soft)] p-5">
            {tenCells.map((on, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setTenCells((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                className={`flex h-16 items-center justify-center rounded-2xl border-2 text-2xl transition ${
                  on
                    ? 'border-amber-500 bg-amber-400/25 shadow-sm scale-105'
                    : 'border-dashed border-slate-300 dark:border-slate-600'
                }`}
              >
                {on ? '🟡' : ''}
              </button>
            ))}
          </div>
        </SpringCard>
      )}

      {/* Tool 2: Equivalent Fraction Bar + Angle Slider */}
      {labMode === 'fractions' && (
        <div className="grid gap-5 md:grid-cols-2">
          <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-6 space-y-4">
            <h3 className="text-lg font-extrabold">Equivalent Fraction Comparator</h3>
            <p className="text-xs text-[var(--muted)]">
              Compare two bars visually! Are they equal?{' '}
              <strong className="text-[#0d7377] dark:text-teal-300">
                {Math.abs(fracA.num / fracA.den - fracB.num / fracB.den) < 0.001 ? 'YES — Equivalent! ✓' : 'Not equal yet'}
              </strong>
            </p>

            {[
              { label: 'Bar A', val: fracA, set: setFracA, color: 'bg-teal-600' },
              { label: 'Bar B', val: fracB, set: setFracB, color: 'bg-amber-500' }
            ].map((b) => (
              <div key={b.label} className="space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
                <div className="flex justify-between text-xs font-extrabold">
                  <span>{b.label}: {b.val.num}/{b.val.den}</span>
                  <span>{Math.round((b.val.num / b.val.den) * 100)}%</span>
                </div>
                <div className="flex h-9 overflow-hidden rounded-xl border border-slate-300">
                  {Array.from({ length: b.val.den }).map((_, idx) => (
                    <div key={idx} className={`flex-1 border-r last:border-r-0 border-white/40 ${idx < b.val.num ? b.color : 'bg-white dark:bg-slate-800'}`} />
                  ))}
                </div>
                <div className="flex gap-3 text-xs">
                  <label className="flex-1">
                    Top ({b.val.num})
                    <input
                      id={`frac-num-${b.label}`}
                      name={`fracNum-${b.label}`}
                      type="range"
                      min={1}
                      max={b.val.den}
                      value={b.val.num}
                      onChange={(e) => b.set({ ...b.val, num: Number(e.target.value) })}
                      className="w-full accent-[#0d7377]"
                    />
                  </label>
                  <label className="flex-1">
                    Parts ({b.val.den})
                    <input
                      id={`frac-den-${b.label}`}
                      name={`fracDen-${b.label}`}
                      type="range"
                      min={2}
                      max={10}
                      value={b.val.den}
                      onChange={(e) => {
                        const den = Number(e.target.value);
                        b.set({ den, num: Math.min(b.val.num, den) });
                      }}
                      className="w-full accent-[#0d7377]"
                    />
                  </label>
                </div>
              </div>
            ))}
          </SpringCard>

          <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-6 space-y-4">
            <h3 className="text-lg font-extrabold">Interactive Protractor & Angles</h3>
            <p className="text-sm font-extrabold text-[#0d7377] dark:text-teal-300">
              {angleDeg}° — {angleType}
            </p>
            <div className="flex justify-center py-2">
              <svg viewBox="0 0 240 140" className="w-64 h-36">
                <path d="M 30 120 A 90 90 0 0 1 210 120 Z" fill="#0d737715" stroke="#0d7377" strokeWidth="2" />
                <line x1="120" y1="120" x2="210" y2="120" stroke="#132645" strokeWidth="4" strokeLinecap="round" />
                <line
                  x1="120"
                  y1="120"
                  x2={120 + 86 * Math.cos((-angleDeg * Math.PI) / 180)}
                  y2={120 + 86 * Math.sin((-angleDeg * Math.PI) / 180)}
                  stroke="#b8862b"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="120" cy="120" r="5" fill="#132645" />
              </svg>
            </div>
            <input
              id="angle-protractor-slider"
              name="angleDeg"
              type="range"
              min={10}
              max={180}
              step={5}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
          </SpringCard>
        </div>
      )}

      {/* Tool 3: Linear Function Grapher y = mx + c */}
      {labMode === 'grapher' && (
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-6 grid gap-6 md:grid-cols-2 items-center">
          <div className="space-y-4">
            <h3 className="text-lg font-extrabold">Linear Equation Explorer: y = mx + c</h3>
            <div className="rounded-2xl bg-[#132645] px-5 py-4 text-center font-mono text-2xl font-extrabold text-amber-300">
              y = {slopeM}x {interceptC >= 0 ? `+ ${interceptC}` : `- ${Math.abs(interceptC)}`}
            </div>
            <label className="block text-xs font-bold">
              Gradient (m) = {slopeM}
              <input
                id="grapher-slope-slider"
                name="slopeM"
                type="range"
                min={-3}
                max={3}
                step={0.5}
                value={slopeM}
                onChange={(e) => setSlopeM(Number(e.target.value))}
                className="mt-1 w-full accent-[#0d7377]"
              />
            </label>
            <label className="block text-xs font-bold">
              y-intercept (c) = {interceptC}
              <input
                id="grapher-intercept-slider"
                name="interceptC"
                type="range"
                min={-4}
                max={4}
                step={1}
                value={interceptC}
                onChange={(e) => setInterceptC(Number(e.target.value))}
                className="mt-1 w-full accent-amber-600"
              />
            </label>
          </div>

          <div className="flex justify-center">
            <svg viewBox="-6 -6 12 12" className="h-64 w-64 rounded-2xl border border-[var(--border)] bg-white dark:bg-slate-900">
              {[-4, -2, 2, 4].map((v) => (
                <React.Fragment key={v}>
                  <line x1={v} y1={-6} x2={v} y2={6} stroke="#e2e8f0" strokeWidth="0.06" />
                  <line x1={-6} y1={v} x2={6} y2={v} stroke="#e2e8f0" strokeWidth="0.06" />
                </React.Fragment>
              ))}
              <line x1={-6} y1={0} x2={6} y2={0} stroke="#64748b" strokeWidth="0.12" />
              <line x1={0} y1={-6} x2={0} y2={6} stroke="#64748b" strokeWidth="0.12" />
              <line
                x1={-5}
                y1={-(slopeM * -5 + interceptC)}
                x2={5}
                y2={-(slopeM * 5 + interceptC)}
                stroke="#0d7377"
                strokeWidth="0.22"
              />
              <circle cx={0} cy={-interceptC} r="0.3" fill="#b8862b" />
            </svg>
          </div>
        </SpringCard>
      )}
    </div>
  );
}
