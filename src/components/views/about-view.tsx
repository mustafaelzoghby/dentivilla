"use client";

import Link from "next/link";
import { CalendarCheck, CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import { CLINIC } from "@/lib/site-config";
import { WHY_US } from "@/lib/clinic-data";
import { useApp } from "@/components/providers/app-provider";
import { TreatmentIcon } from "@/components/treatment-icon";

export function AboutView() {
  const { isAr } = useApp();

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] p-3 shadow-md">
          <img
            src="/images/doctor-portrait.jpg"
            alt={isAr ? CLINIC.doctorNameAr : CLINIC.doctorName}
            className="aspect-[3/4] w-full rounded-[1.5rem] object-cover object-top"
          />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            {isAr ? "عن الطبيب" : "About the Doctor"}
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--forest)] sm:text-5xl">
            {isAr ? CLINIC.doctorNameAr : CLINIC.doctorName}
          </h1>
          <p className="mt-2 text-sm font-semibold text-[var(--teal)]">
            {isAr ? CLINIC.doctorTitleAr : CLINIC.doctorTitle}
          </p>

          <p className="mt-5 text-base leading-relaxed text-[var(--muted)]">
            {isAr
              ? "يجمع د. محمد ياسر الجبالي في عيادة دينتيفيلا بين الدقة الإكلينيكية والحس التجميلي الهادئ. يعتمد منهج العيادة على الاستماع للمريض أولًا، والتشخيص الرقمي المكبّر بالأشعة ثلاثية الأبعاد CBCT، وتقديم خطط تحفظية واضحة بتكلفة معلنة."
              : "Dr. Mohamed Yasser El-Gebaly founded Dentivilla around a simple clinical standard: listen first, diagnose with magnification and 3D CBCT clarity, and preserve healthy natural enamel whenever possible."}
          </p>

          <ul className="mt-6 space-y-3 text-sm text-[var(--fg)]">
            {(isAr
              ? [
                  "تخطيط رقمي مسبق لجميع حالات التجميل وزراعة الأسنان",
                  "أجهزة تعقيم أوروبية Class-B وأكياس معقمة فردية",
                  "خطة علاج مكتوبة وسعر ثابت بالجنيه المصري قبل البدء",
                  "أسلوب هادئ وصبور ومناسب جدًا للمرضى المتوترين",
                ]
              : [
                  "Digital planning for veneers, smile makeovers, and implants",
                  "European Class-B autoclave cycles & sealed single-use pouches",
                  "Written treatment plans with fixed EGP pricing upfront",
                  "Calm, unrushed chairside manner designed for anxious patients",
                ]
            ).map((line, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--teal)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "احجز استشارتك" : "Book a Consultation"}</span>
            </Link>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)]"
            >
              <MapPin className="h-4 w-4 text-[var(--gold)]" aria-hidden="true" />
              <span>{isAr ? "موقع العيادة" : "Clinic Location"}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Philosophy Banner */}
      <div className="mt-16 grid items-center overflow-hidden rounded-[2rem] bg-[#0c4f4d] text-white shadow-lg lg:grid-cols-2">
        <div className="p-8 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5c989]">
            {isAr ? "الاستماع أولًا، ثم تبدأ الرعاية" : "Listening First, Then Care Begins"}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold leading-snug">
            {isAr
              ? "«الابتسامة الجميلة لا تحتاج مبالغة، بل توازن ودقة واحترام لملامحك.»"
              : "“We don't create repetitive smiles; we help your true, natural smile emerge.”"}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#cce1df]">
            {isAr ? CLINIC.addressAr : CLINIC.addressEn}
          </p>
        </div>
        <div className="h-72 lg:h-full">
          <img
            src="/images/clinic-interior.jpg"
            alt={isAr ? "عيادة دينتيفيلا في مدينة نصر" : "Dentivilla clinic interior"}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* 4 Commitments */}
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_US.map((c, i) => (
          <div
            key={i}
            className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm"
          >
            <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--teal)]/10 text-[var(--teal)]">
              <TreatmentIcon name={c.icon} className="h-5 w-5" />
            </span>
            <h3 className="text-base font-bold text-[var(--forest)]">
              {isAr ? c.titleAr : c.titleEn}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {isAr ? c.descAr : c.descEn}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
