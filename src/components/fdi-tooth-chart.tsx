"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";

const UPPER_TEETH = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const LOWER_TEETH = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

const TOOTH_LABELS: Record<number, { en: string; ar: string }> = {
  1: { en: "Central Incisor", ar: "قاطع مركزي" },
  2: { en: "Lateral Incisor", ar: "قاطع جانبي" },
  3: { en: "Canine", ar: "ناب" },
  4: { en: "First Premolar", ar: "ضاحك أول" },
  5: { en: "Second Premolar", ar: "ضاحك ثاني" },
  6: { en: "First Molar", ar: "ضرس أول" },
  7: { en: "Second Molar", ar: "ضرس ثاني" },
  8: { en: "Wisdom Tooth", ar: "ضرس العقل" },
};

function getToothName(fdi: number, isAr: boolean): string {
  const quad = Math.floor(fdi / 10);
  const pos = fdi % 10;
  const quadLabel = isAr
    ? quad === 1
      ? "علوي يمين"
      : quad === 2
      ? "علوي يسار"
      : quad === 3
      ? "سفلي يسار"
      : "سفلي يمين"
    : quad === 1
    ? "Upper Right"
    : quad === 2
    ? "Upper Left"
    : quad === 3
    ? "Lower Left"
    : "Lower Right";
  const type = TOOTH_LABELS[pos];
  return `${fdi} · ${quadLabel} ${isAr ? type?.ar : type?.en}`;
}

function ToothShape({
  fdi,
  selected,
  onToggle,
  onHover,
}: {
  fdi: number;
  selected: boolean;
  onToggle: (n: number) => void;
  onHover: (n: number | null) => void;
}) {
  const pos = fdi % 10;
  const isUpper = fdi < 30;
  const isMolar = pos >= 6;
  const isPremolar = pos === 4 || pos === 5;
  const width = isMolar ? 28 : isPremolar ? 22 : pos === 3 ? 20 : 19;
  const height = isMolar ? 30 : pos === 3 ? 32 : 28;

  return (
    <button
      type="button"
      onClick={() => onToggle(fdi)}
      onMouseEnter={() => onHover(fdi)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(fdi)}
      onBlur={() => onHover(null)}
      aria-pressed={selected}
      aria-label={`Tooth ${fdi}`}
      className="group relative flex cursor-pointer flex-col items-center gap-1 focus-visible:outline-none"
    >
      <span
        style={{ width, height }}
        className={`flex items-center justify-center border transition-all duration-150 ${
          isUpper ? "rounded-t-[45%] rounded-b-[28%]" : "rounded-b-[45%] rounded-t-[28%]"
        } ${
          selected
            ? "scale-105 border-[var(--teal)] bg-[var(--teal)] text-white shadow-[0_6px_16px_rgba(23,127,124,0.35)]"
            : "border-[var(--forest)]/25 bg-[var(--surface)] text-[var(--forest)] hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
        }`}
      >
        <span className="text-[9px] font-bold tabular-nums">{fdi}</span>
      </span>
    </button>
  );
}

export function FdiToothChart({
  selected,
  onChange,
}: {
  selected: number[];
  onChange: (next: number[]) => void;
}) {
  const { isAr } = useApp();
  const [hovered, setHovered] = useState<number | null>(null);

  const toggle = (n: number) => {
    if (selected.includes(n)) {
      onChange(selected.filter((item) => item !== n));
    } else {
      onChange([...selected, n].sort((a, b) => a - b));
    }
  };

  const applyPreset = (nums: number[]) => {
    onChange(Array.from(new Set(nums)).sort((a, b) => a - b));
  };

  return (
    <div className="space-y-6">
      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => applyPreset([13, 12, 11, 21, 22, 23])}
          className="cursor-pointer rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--forest)] transition-colors hover:border-[var(--teal)] hover:bg-[var(--surface-muted)]"
        >
          {isAr ? "الأمامية العلوية (6)" : "Upper Front (6)"}
        </button>
        <button
          type="button"
          onClick={() => applyPreset([43, 42, 41, 31, 32, 33])}
          className="cursor-pointer rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--forest)] transition-colors hover:border-[var(--teal)] hover:bg-[var(--surface-muted)]"
        >
          {isAr ? "الأمامية السفلية (6)" : "Lower Front (6)"}
        </button>
        <button
          type="button"
          onClick={() => applyPreset([14, 13, 12, 11, 21, 22, 23, 24, 44, 43, 42, 41, 31, 32, 33, 34])}
          className="cursor-pointer rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--forest)] transition-colors hover:border-[var(--teal)] hover:bg-[var(--surface-muted)]"
        >
          {isAr ? "الابتسامة الكاملة" : "Full Smile Zone"}
        </button>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--forest)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isAr ? "مسح التحديد" : "Clear all"}</span>
          </button>
        )}
      </div>

      {/* Instant Interactive Arch Diagram (replaces slow "Loading 3D jaw model...") */}
      <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--forest)]/[0.04] p-4 sm:p-7" dir="ltr">
        <div className="mb-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
          <span className="rounded-full bg-[var(--surface)] px-3 py-1 shadow-xs">
            {isAr ? "يمين المريض" : "Patient's Right"}
          </span>
          <span className="rounded-full bg-[var(--surface)] px-3 py-1 shadow-xs">
            {isAr ? "يسار المريض" : "Patient's Left"}
          </span>
        </div>

        <div className="no-scrollbar overflow-x-auto pb-2">
          <div className="mx-auto flex min-w-[490px] max-w-[680px] flex-col gap-6 py-2">
            {/* Upper Arch */}
            <div>
              <p className="mb-2 text-center text-xs font-bold uppercase tracking-widest text-[var(--forest)]">
                {isAr ? "الفك العلوي" : "Upper Arch"}
              </p>
              <div className="flex items-end justify-center gap-1.5 rounded-t-[3rem] border-t-2 border-[var(--gold)]/40 bg-[var(--surface)]/75 px-3 py-5 shadow-inner">
                {UPPER_TEETH.map((n) => (
                  <ToothShape
                    key={n}
                    fdi={n}
                    selected={selected.includes(n)}
                    onToggle={toggle}
                    onHover={setHovered}
                  />
                ))}
              </div>
            </div>

            {/* Midline hint / Active tooltip */}
            <div className="min-h-[28px] text-center">
              {hovered ? (
                <span className="inline-block rounded-full bg-[var(--forest)] px-4 py-1 text-xs font-semibold text-white">
                  {getToothName(hovered, isAr)}
                </span>
              ) : (
                <span className="text-xs font-medium text-[var(--muted)]">
                  {isAr
                    ? "اضغط على أي سن لتحديده أو إلغائه (اختياري)"
                    : "Click any tooth to select or deselect (optional — you can skip if unsure)"}
                </span>
              )}
            </div>

            {/* Lower Arch */}
            <div>
              <div className="flex items-start justify-center gap-1.5 rounded-b-[3rem] border-b-2 border-[var(--gold)]/40 bg-[var(--surface)]/75 px-3 py-5 shadow-inner">
                {LOWER_TEETH.map((n) => (
                  <ToothShape
                    key={n}
                    fdi={n}
                    selected={selected.includes(n)}
                    onToggle={toggle}
                    onHover={setHovered}
                  />
                ))}
              </div>
              <p className="mt-2 text-center text-xs font-bold uppercase tracking-widest text-[var(--forest)]">
                {isAr ? "الفك السفلي" : "Lower Arch"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Summary Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[var(--muted)]">
          {isAr ? "الأسنان المحددة:" : "Selected teeth:"}
        </span>
        {selected.length === 0 ? (
          <span className="text-xs text-[var(--muted)]">
            {isAr ? "لم يتم تحديد أسنان بعد (فحص عام)" : "None selected yet (general visit)"}
          </span>
        ) : (
          selected.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => toggle(n)}
              className="cursor-pointer rounded-full bg-[var(--teal)] px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-[var(--teal-hover)]"
              title={isAr ? "اضغط للإزالة" : "Click to remove"}
            >
              {n} ×
            </button>
          ))
        )}
      </div>
    </div>
  );
}
