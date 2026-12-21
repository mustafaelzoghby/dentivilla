"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { TREATMENTS } from "@/lib/clinic-data";
import { useApp } from "@/components/providers/app-provider";
import { TreatmentIcon } from "@/components/treatment-icon";

export function TreatmentsView() {
  const { isAr } = useApp();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
          {isAr ? "خدماتنا المتخصصة" : "Dental Treatments"}
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold text-[var(--forest)] sm:text-5xl">
          {isAr
            ? "علاجات تحفظ أسنانك وتجمّل ابتسامتك"
            : "Precision care tailored to your natural smile"}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
          {isAr
            ? "جميع العلاجات تبدأ بكشف شامل وخطة مكتوبة توضح السعر الثابت بالجنيه المصري والمدة المتوقعة قبل أي خطوة."
            : "Every procedure begins with an unhurried consultation and a written fixed-price plan in EGP before treatment starts."}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TREATMENTS.map((t) => (
          <article
            key={t.slug}
            className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--teal)]/45 hover:shadow-md"
          >
            <div>
              <div className="relative h-40 w-full overflow-hidden bg-[var(--surface-muted)]">
                <img
                  src={t.image}
                  alt={isAr ? t.titleAr : t.titleEn}
                  className="h-full w-full object-cover"
                />
                <span className="absolute end-3 top-3 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[var(--surface)]/92 px-2.5 py-1 text-xs font-semibold text-[var(--forest)] backdrop-blur-sm">
                  <Clock className="h-3 w-3 text-[var(--teal)]" aria-hidden="true" />
                  {t.durationMin} {isAr ? "د" : "min"}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--forest)]/8 text-[var(--forest)]">
                  <TreatmentIcon name={t.icon} className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-[var(--forest)]">
                  {isAr ? t.titleAr : t.titleEn}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {isAr ? t.shortAr : t.shortEn}
                </p>
              </div>
            </div>

            <div className="border-t border-[var(--border-color)] p-5 pt-4">
              <p className="mb-3 text-xs text-[var(--muted)]">
                {isAr ? "يبدأ من " : "From "}
                <strong className="text-sm font-bold text-[var(--forest)]">
                  {t.startingPriceEgp.toLocaleString()} {isAr ? "ج.م" : "EGP"}
                </strong>
              </p>
              <div className="flex items-center gap-2">
                <Link
                  href={`/treatments/${t.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-[var(--border-color)] py-2 text-xs font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <span>{isAr ? "التفاصيل" : "Details"}</span>
                  <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={`/booking?treatment=${t.slug}`}
                  className="flex-1 rounded-full bg-[var(--teal)] py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
                >
                  {isAr ? "احجز" : "Book"}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Consultation Banner */}
      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-[#0c4f4d] p-8 text-white sm:flex-row sm:items-center sm:p-10">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            {isAr
              ? "مش متأكد أنهي علاج مناسب لحالتك؟"
              : "Not sure which treatment fits your smile best?"}
          </h2>
          <p className="mt-2 text-sm text-[#cfe3e1] sm:text-base">
            {isAr
              ? "ابدأ بكشف شامل وخطة مكتوبة واضحة تشرح كل الخيارات والتكلفة بدون أي التزام."
              : "Start with a comprehensive consultation and receive a clear, pressure-free written plan."}
          </p>
        </div>
        <Link
          href="/booking?treatment=consultation"
          className="shrink-0 whitespace-nowrap rounded-full bg-[#c99e52] px-7 py-3.5 text-sm font-bold text-[#072625] transition-colors hover:bg-[#d8b068]"
        >
          {isAr ? "احجز كشف شامل" : "Book Consultation"}
        </Link>
      </div>
    </div>
  );
}
