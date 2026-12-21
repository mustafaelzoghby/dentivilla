"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarCheck } from "lucide-react";
import { BEFORE_AFTER_CASES } from "@/lib/clinic-data";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { useApp } from "@/components/providers/app-provider";

const FILTERS = [
  { id: "all", en: "All Cases", ar: "كل الحالات" },
  { id: "smile-makeover", en: "Smile Design", ar: "تصميم الابتسامة" },
  { id: "whitening", en: "Whitening", ar: "تبييض الأسنان" },
  { id: "veneers", en: "Veneers", ar: "فينيرز البورسلين" },
] as const;

export function CasesView() {
  const { isAr } = useApp();
  const [filter, setFilter] = useState<string>("all");

  const visible =
    filter === "all"
      ? BEFORE_AFTER_CASES
      : BEFORE_AFTER_CASES.filter((c) => c.category === filter);

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            {isAr ? "معرض قبل وبعد" : "Before & After Gallery"}
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold text-[var(--forest)] sm:text-5xl">
            {isAr
              ? "اسحب المقارنة لمشاهدة التوازن الطبيعي"
              : "Drag the slider to compare natural results"}
          </h1>
          <p className="mt-3 text-sm text-[var(--muted)] sm:text-base">
            {isAr
              ? "نماذج بصرية توضيحية لمحاكاة التفتيح وتنسيق الدرجة اللونية. يمكنك تحريك الفاصل بالماوس أو اللمس أو الأسهم."
              : "Illustrative visual simulations showing tone harmonization and brightening. Drag with mouse, touch, or keyboard arrows."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                filter === f.id
                  ? "bg-[var(--forest)] text-white"
                  : "border border-[var(--border-color)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--forest)]"
              }`}
            >
              {isAr ? f.ar : f.en}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-10">
        {visible.map((c, idx) => (
          <article
            key={c.id}
            className="grid items-center gap-8 rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-sm sm:p-8 lg:grid-cols-[1.25fr_0.75fr]"
          >
            <BeforeAfterSlider item={c} priority={idx === 0} />
            <div>
              <div className="mb-3 flex flex-wrap gap-2">
                {(isAr ? c.tagsAr : c.tagsEn).map((tag) => (
                  <span
                    key={tag}
                    className="whitespace-nowrap rounded-full bg-[var(--forest)]/8 px-3 py-1 text-xs font-semibold text-[var(--forest)]"
                  >
                    {tag}
                  </span>
                ))}
                <span className="whitespace-nowrap rounded-full bg-[var(--gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--gold)]">
                  {isAr ? c.durationAr : c.durationEn}
                </span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-[var(--forest)]">
                {isAr ? c.titleAr : c.titleEn}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                {isAr ? c.summaryAr : c.summaryEn}
              </p>
              <Link
                href={`/booking?treatment=${c.category}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>{isAr ? "احجز استشارة مشابهة" : "Book Similar Consultation"}</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
