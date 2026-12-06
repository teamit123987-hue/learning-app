import React, { useState, useEffect } from 'react';
import { X, ArrowRight, ChevronDown } from 'lucide-react';
import { SpringModal, SpringButton } from './SpringPrimitives';
import { coerceGrade } from '../lib/api';
import { useI18n } from '../lib/i18n';

export function SelectClassModal({ isOpen, onClose, gradesOverview, currentGrade, onSelectGrade }) {
  const { isAr, t, tGrade, tShortGrade } = useI18n();
  const [selected, setSelected] = useState(coerceGrade(currentGrade, 4));

  useEffect(() => {
    setSelected(coerceGrade(currentGrade, 4));
  }, [currentGrade, isOpen]);

  const handleContinue = () => {
    onSelectGrade(coerceGrade(selected, 4));
    onClose();
  };

  return (
    <SpringModal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="bg-[var(--surface)] text-[var(--ink)]">
        {/* Crisp Deep Teal Header matching uploaded Select Class UI screenshot */}
        <div className="flex items-center justify-between bg-[#0d7377] px-6 py-4 text-white">
          <h2 className="text-lg font-extrabold tracking-tight">{t('selectClassModalTitle')}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close select class"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#19a2a8] text-white transition hover:bg-[#22b8bd]"
          >
            <X className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Clean Body */}
        <div className="p-5 sm:p-6">
          <label htmlFor="cambridge-class-select" className="mb-2 block text-sm font-bold text-[var(--ink)]">
            {t('classDropdownLabel')}
          </label>
          <div className="relative">
            <select
              id="cambridge-class-select"
              name="cambridgeClass"
              value={selected}
              onChange={(e) => setSelected(coerceGrade(e.target.value, 4))}
              className="w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 pe-10 text-sm font-semibold text-[var(--ink)] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/20"
            >
              {(gradesOverview || []).map((g) => (
                <option key={g.grade} value={g.grade}>
                  {tGrade(g.grade)} — {g.band} ({g.cefr})
                </option>
              ))}
            </select>
            <ChevronDown className={`pointer-events-none absolute ${isAr ? 'left-3.5' : 'right-3.5'} top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]`} />
          </div>

          {/* Kid-friendly 1-tap Class Badges (KG1 - G9) */}
          <div className="mt-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
              {t('tapClassBadge')}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {(gradesOverview || []).map((g) => {
                const active = selected === g.grade;
                return (
                  <button
                    key={g.grade}
                    type="button"
                    onClick={() => setSelected(g.grade)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-bold transition ${
                      active
                        ? 'border-[#0d7377] bg-[#0d7377] text-white shadow-sm'
                        : 'border-[var(--border)] bg-[var(--surface-soft)] text-[var(--ink)] hover:border-[#0d7377]/60'
                    }`}
                  >
                    <span>{g.emoji}</span>
                    <span>{tShortGrade(g.grade)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions matching uploaded screenshot */}
          <div className="mt-6 flex items-center justify-end gap-3">
            <SpringButton
              onClick={onClose}
              className="rounded-full border border-[var(--border)] bg-white dark:bg-slate-800 px-5 py-2.5 text-sm font-bold text-[var(--ink)] hover:bg-slate-50"
            >
              {t('cancel')}
            </SpringButton>
            <SpringButton
              onClick={handleContinue}
              className="inline-flex items-center gap-2 rounded-full bg-[#0d7377] px-6 py-2.5 text-sm font-bold text-white shadow-md hover:bg-[#0a5c5f]"
            >
              <span>{t('continueBtn')}</span>
              <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
            </SpringButton>
          </div>
        </div>
      </div>
    </SpringModal>
  );
}
