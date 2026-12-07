import React from 'react';

export function MathVisuals({ visual }) {
  if (!visual) return null;

  if (visual.kind === 'englishCard') {
    return (
      <div className="my-3 inline-flex items-center gap-3.5 rounded-2xl border-2 border-[#0d7377]/30 bg-teal-50/70 dark:bg-slate-800 px-5 py-3.5 shadow-xs">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white dark:bg-slate-900 text-2xl shadow-xs">
          {visual.emoji || '📖'}
        </span>
        <div className="min-w-0 text-left">
          {visual.badge && (
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0d7377] dark:text-teal-300">
              {visual.badge}
            </p>
          )}
          <p className="font-serif-display text-xl font-extrabold text-[#132645] dark:text-white">
            {visual.word}
          </p>
          {visual.hint && <p className="text-xs font-semibold text-[var(--muted)]">{visual.hint}</p>}
        </div>
      </div>
    );
  }

  if (visual.kind === 'phonicsTiles') {
    return (
      <div className="my-3 inline-flex flex-col gap-2 rounded-2xl border-2 border-amber-300/60 bg-amber-50/70 dark:bg-slate-800 px-5 py-3.5 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-2xl mr-1">{visual.emoji || '🔤'}</span>
          {(visual.letters || []).map((ch, idx) => (
            <span
              key={idx}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#132645] text-lg font-black text-amber-300 shadow"
            >
              {ch}
            </span>
          ))}
        </div>
        {visual.hint && <span className="text-xs font-bold text-[var(--muted)]">{visual.hint}</span>}
      </div>
    );
  }

  if (visual.kind === 'sentenceFocus') {
    return (
      <div className="my-3 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-base font-bold">
        {(visual.parts || []).map((part, idx) => (
          <span
            key={idx}
            className={
              idx === visual.highlightIndex
                ? 'rounded-lg bg-amber-200 dark:bg-amber-800/70 px-2.5 py-0.5 font-extrabold text-[#132645] dark:text-amber-100 underline decoration-[#0d7377] decoration-2'
                : 'text-[var(--ink)]'
            }
          >
            {part}
          </span>
        ))}
      </div>
    );
  }

  if (visual.kind === 'dotGrid') {
    const count = Math.max(0, Math.min(20, Number(visual.count) || 0));
    const emoji = visual.emoji || '⭐';
    const slots = Array.from({ length: count <= 10 ? 10 : 20 });
    return (
      <div className="my-3 inline-flex flex-col gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        <div className="grid grid-cols-5 gap-2">
          {slots.map((_, idx) => (
            <div
              key={idx}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xl transition-transform ${
                idx < count
                  ? 'border-amber-300 bg-amber-50 dark:bg-amber-900/30 shadow-xs'
                  : 'border-dashed border-slate-300/80 dark:border-slate-600'
              }`}
            >
              {idx < count ? emoji : ''}
            </div>
          ))}
        </div>
        <span className="text-center text-[11px] font-semibold text-[var(--muted)]">Ten-Frame Counter Grid</span>
      </div>
    );
  }

  if (visual.kind === 'additionBlocks') {
    const a = Math.min(12, Number(visual.a) || 0);
    const b = Math.min(12, Number(visual.b) || 0);
    return (
      <div className="my-3 flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex flex-wrap gap-1.5 max-w-[170px]">
            {Array.from({ length: a }).map((_, i) => (
              <span key={i} className="h-6 w-6 rounded-md bg-teal-600 shadow-xs" />
            ))}
          </div>
          <span className="text-xs font-bold text-teal-700 dark:text-teal-300">{a}</span>
        </div>
        <span className="text-2xl font-extrabold text-[var(--muted)]">+</span>
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex flex-wrap gap-1.5 max-w-[170px]">
            {Array.from({ length: b }).map((_, i) => (
              <span key={i} className="h-6 w-6 rounded-md bg-amber-500 shadow-xs" />
            ))}
          </div>
          <span className="text-xs font-bold text-amber-600 dark:text-amber-300">{b}</span>
        </div>
      </div>
    );
  }

  if (visual.kind === 'numberLineJump') {
    const min = Number(visual.min ?? 0);
    const max = Number(visual.max ?? 20);
    const start = Number(visual.start ?? 5);
    const end = start + Number(visual.jump ?? 0);
    const span = Math.max(1, max - min);
    const pct = (val) => Math.max(4, Math.min(96, ((val - min) / span) * 92 + 4));
    const sx = pct(start);
    const ex = pct(end);
    const midX = (sx + ex) / 2;

    return (
      <div className="my-3 w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        <svg viewBox="0 0 360 88" className="w-full h-22 overflow-visible">
          <line x1="14" y1="56" x2="346" y2="56" stroke="currentColor" strokeWidth="2.5" className="text-slate-400" />
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
            const val = Math.round(min + t * span);
            const x = 14 + t * 332;
            return (
              <g key={i}>
                <line x1={x} y1="50" x2={x} y2="62" stroke="currentColor" strokeWidth="2" className="text-slate-400" />
                <text x={x} y="78" textAnchor="middle" className="fill-[var(--muted)] text-[10px] font-bold">
                  {val}
                </text>
              </g>
            );
          })}
          <path
            d={`M ${(sx / 100) * 340 + 10} 52 Q ${(midX / 100) * 340 + 10} 12 ${(ex / 100) * 340 + 10} 52`}
            fill="none"
            stroke="#0d7377"
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />
          <circle cx={(sx / 100) * 340 + 10} cy="56" r="5" fill="#b8862b" />
          <text x={(sx / 100) * 340 + 10} y="44" textAnchor="middle" className="fill-amber-600 text-[10px] font-extrabold">
            {start}
          </text>
        </svg>
      </div>
    );
  }

  if (visual.kind === 'baseTen') {
    const tens = Math.min(9, Number(visual.tens) || 0);
    const ones = Math.min(9, Number(visual.ones) || 0);
    return (
      <div className="my-3 flex flex-wrap items-end gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        <div>
          <div className="flex gap-1.5">
            {Array.from({ length: tens }).map((_, i) => (
              <div key={i} className="h-16 w-3 rounded-sm bg-teal-600 border border-teal-800/30" />
            ))}
          </div>
          <p className="mt-1 text-center text-xs font-bold text-teal-700 dark:text-teal-300">{tens} Tens</p>
        </div>
        <div>
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: ones }).map((_, i) => (
              <div key={i} className="h-3.5 w-3.5 rounded-xs bg-amber-500 border border-amber-700/30" />
            ))}
          </div>
          <p className="mt-1 text-center text-xs font-bold text-amber-600 dark:text-amber-300">{ones} Ones</p>
        </div>
      </div>
    );
  }

  if (visual.kind === 'arrayDots') {
    const rows = Math.min(8, Math.max(1, Number(visual.rows) || 2));
    const cols = Math.min(10, Math.max(1, Number(visual.cols) || 3));
    return (
      <div className="my-3 inline-flex flex-col gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex gap-1.5">
            {Array.from({ length: cols }).map((__, c) => (
              <span key={c} className="h-4 w-4 rounded-full bg-indigo-500 shadow-xs" />
            ))}
          </div>
        ))}
        <span className="mt-1 text-[11px] font-semibold text-[var(--muted)]">
          {rows} rows × {cols} columns
        </span>
      </div>
    );
  }

  if (visual.kind === 'fractionCompare') {
    const den = Math.max(2, Math.min(12, Number(visual.den) || 4));
    const num = Math.max(0, Math.min(den, Number(visual.num) || 1));
    return (
      <div className="my-3 w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        <div className="flex h-10 w-full overflow-hidden rounded-xl border-2 border-[#132645]/30">
          {Array.from({ length: den }).map((_, i) => (
            <div
              key={i}
              className={`flex-1 border-r last:border-r-0 border-[#132645]/20 ${
                i < num ? 'bg-teal-600' : 'bg-white dark:bg-slate-800'
              }`}
            />
          ))}
        </div>
        <p className="mt-2 text-center text-xs font-bold text-[var(--muted)]">
          {num} shaded out of {den} equal parts
        </p>
      </div>
    );
  }

  if (visual.kind === 'rectangleMeasure') {
    const w = Number(visual.width) || 6;
    const h = Number(visual.height) || 4;
    return (
      <div className="my-3 inline-flex flex-col items-center rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-5">
        <div className="relative flex h-24 w-44 items-center justify-center rounded-lg border-2 border-teal-700 bg-teal-500/15">
          <span className="text-xs font-bold text-teal-800 dark:text-teal-200">{w} × {h} Rectangle</span>
          <span className="absolute -top-5 text-xs font-extrabold text-[var(--ink)]">{w} cm</span>
          <span className="absolute -right-11 text-xs font-extrabold text-[var(--ink)]">{h} cm</span>
        </div>
      </div>
    );
  }

  if (visual.kind === 'percentBar') {
    const pct = Math.max(0, Math.min(100, Number(visual.percent) || 50));
    const total = Number(visual.total) || 100;
    return (
      <div className="my-3 w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        <div className="flex justify-between text-xs font-bold text-[var(--muted)] mb-1">
          <span>0%</span>
          <span>Target: {pct}% of {total}</span>
          <span>100%</span>
        </div>
        <div className="h-6 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <div className="h-full bg-amber-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>
    );
  }

  if (visual.kind === 'balanceScale') {
    return (
      <div className="my-3 w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 rounded-xl border-2 border-teal-600 bg-teal-50 dark:bg-teal-900/30 px-3 py-2 text-center font-mono text-sm font-bold">
            {visual.left}
          </div>
          <span className="text-xl font-black text-amber-600">=</span>
          <div className="flex-1 rounded-xl border-2 border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-center font-mono text-sm font-bold">
            {visual.right}
          </div>
        </div>
        <div className="mx-auto mt-1 h-2 w-10 rounded-b-full bg-slate-400" />
      </div>
    );
  }

  if (visual.kind === 'coordPoint') {
    const x = Number(visual.x) || 2;
    const y = Number(visual.y) || 4;
    return (
      <div className="my-3 inline-flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        <svg viewBox="0 0 130 130" className="h-28 w-28 rounded-lg bg-white dark:bg-slate-800 border border-[var(--border)]">
          {[25, 50, 75, 100].map((pos) => (
            <React.Fragment key={pos}>
              <line x1={pos} y1="10" x2={pos} y2="115" stroke="#cbd5e1" strokeWidth="0.8" />
              <line x1="15" y1={pos} x2="120" y2={pos} stroke="#cbd5e1" strokeWidth="0.8" />
            </React.Fragment>
          ))}
          <line x1="15" y1="110" x2="120" y2="110" stroke="#0d7377" strokeWidth="2" />
          <line x1="15" y1="110" x2="15" y2="10" stroke="#0d7377" strokeWidth="2" />
          <circle cx={Math.min(112, 15 + x * 14)} cy={Math.max(16, 110 - y * 8)} r="4.5" fill="#b8862b" />
        </svg>
        <div className="text-xs font-semibold text-[var(--muted)]">
          Coordinate Grid<br />
          <span className="font-mono text-sm font-bold text-[var(--ink)]">
            x = {x}
          </span>
        </div>
      </div>
    );
  }

  if (visual.kind === 'shapeCard') {
    const shape = visual.shape || 'triangle';
    return (
      <div className="my-3 inline-flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
        <svg viewBox="0 0 100 100" className="h-24 w-24">
          {shape === 'circle' && <circle cx="50" cy="50" r="36" fill="#14b8a633" stroke="#0d7377" strokeWidth="4" />}
          {shape === 'square' && <rect x="18" y="18" width="64" height="64" rx="4" fill="#b8862b33" stroke="#b8862b" strokeWidth="4" />}
          {shape === 'triangle' && <polygon points="50,14 86,82 14,82" fill="#13264522" stroke="#132645" strokeWidth="4" />}
          {shape === 'hexagon' && (
            <polygon points="50,12 84,31 84,69 50,88 16,69 16,31" fill="#14b8a633" stroke="#0d7377" strokeWidth="4" />
          )}
        </svg>
      </div>
    );
  }

  return null;
}
