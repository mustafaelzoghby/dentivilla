"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2, Clock } from "lucide-react";
import type { Treatment } from "@/lib/clinic-data";
import { useApp } from "@/components/providers/app-provider";
import { TreatmentIcon } from "@/components/treatment-icon";

export function TreatmentDetailView({ treatment }: { treatment: Treatment }) {
  const { isAr } = useApp();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/treatments"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--teal)] hover:underline"
      >
        <BackArrow className="h-4 w-4" aria-hidden="true" />
        <span>{isAr ? "الرجوع إلى جميع العلاجات" : "Back to all treatments"}</span>
      </Link>

      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--forest)]/10 text-[var(--forest)]">
              <TreatmentIcon name={treatment.icon} className="h-5 w-5" />
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--gold)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {treatment.durationMin} {isAr ? "دقيقة للجلسة" : "min session"}
            </span>
          </div>

          <h1 className="font-display text-3xl font-semibold text-[var(--forest)] sm:text-5xl">
            {isAr ? treatment.titleAr : treatment.titleEn}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {isAr ? treatment.overviewAr : treatment.overviewEn}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href={`/booking?treatment=${treatment.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--teal)] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--teal-hover)]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "احجز هذا العلاج الآن" : "Book This Treatment"}</span>
            </Link>
            <div className="rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-5 py-2.5 text-sm">
              <span className="text-[var(--muted)]">{isAr ? "يبدأ من " : "Starting from "}</span>
              <strong className="font-bold text-[var(--forest)]">
                {treatment.startingPriceEgp.toLocaleString()} {isAr ? "ج.م" : "EGP"}
              </strong>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] shadow-md">
          <img
            src={treatment.image}
            alt={isAr ? treatment.titleAr : treatment.titleEn}
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-7 shadow-sm">
          <h2 className="font-display text-2xl font-semibold text-[var(--forest)]">
            {isAr ? "لماذا يختار المرضى هذا الإجراء؟" : "Key Clinical Benefits"}
          </h2>
          <ul className="mt-5 space-y-3.5">
            {(isAr ? treatment.benefitsAr : treatment.benefitsEn).map((b, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--fg)]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-7 shadow-sm">
          <h2 className="font-display text-2xl font-semibold text-[var(--forest)]">
            {isAr ? "كيف تتم خطوات العلاج؟" : "How Your Visit Works"}
          </h2>
          <ol className="mt-5 space-y-4">
            {(isAr ? treatment.stepsAr : treatment.stepsEn).map((s, i) => (
              <li key={i} className="flex items-start gap-3.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--forest)] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm leading-relaxed text-[var(--fg)]">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
