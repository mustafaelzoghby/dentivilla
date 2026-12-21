"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Search,
} from "lucide-react";
import { CLINIC } from "@/lib/site-config";
import { BEFORE_AFTER_CASES, TREATMENTS, WHY_US } from "@/lib/clinic-data";
import { useApp } from "@/components/providers/app-provider";
import { TreatmentIcon } from "@/components/treatment-icon";
import { SpecialOffersCarousel } from "@/components/special-offers-carousel";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { FaqAccordion } from "@/components/faq-accordion";

export function HomePageClient() {
  const { isAr } = useApp();
  const [caseIndex, setCaseIndex] = useState(0);
  const featuredTreatments = TREATMENTS.filter((t) => t.featured);
  const activeCase = BEFORE_AFTER_CASES[caseIndex];
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="clinic-hero-gradient">
      {/* 1. HERO */}
      <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--gold)]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
                {isAr ? "دينتيفيلا · مدينة نصر، القاهرة" : "DENTIVILLA · NASR CITY"}
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.14] tracking-tight text-[var(--forest)] sm:text-5xl lg:text-[3.3rem]">
              {isAr ? (
                <>
                  ابتسامة تشبهك فعلًا،
                  <span className="mt-1 block text-[var(--gold)]">في أفضل أيامك.</span>
                </>
              ) : (
                <>
                  A smile that looks like you,
                  <span className="mt-1 block text-[var(--gold)]">on your best day.</span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {isAr
                ? `طب أسنان تجميلي وترميمي يحافظ على أسنانك الطبيعية بإشراف ${CLINIC.doctorNameAr}. تشخيص رقمي دقيق، وخطة علاج مكتوبة بتكلفة ثابتة قبل أي إجراء.`
                : `Conservative aesthetic and restorative dentistry that protects your natural enamel, led by ${CLINIC.doctorName}. Magnified digital diagnostics and an upfront written plan before any treatment begins.`}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--teal)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(23,127,124,0.28)] transition-colors hover:bg-[var(--teal-hover)] sm:text-[15px]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>{isAr ? "احجز زيارتك الآن" : "Book your visit"}</span>
              </Link>
              <a
                href={isAr ? CLINIC.whatsappUrlAr : CLINIC.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--forest)] transition-colors hover:border-[var(--teal)] hover:bg-[var(--surface-muted)] sm:text-[15px]"
              >
                <MessageCircle className="h-4 w-4 text-[#1e9e5a]" aria-hidden="true" />
                <span>{isAr ? "تواصل واتساب" : "WhatsApp us"}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[var(--muted)] sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
                {isAr ? "مفتوح حتى 10 م (السبت – الخميس)" : "Open until 10 PM, Sat – Thu"}
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
                {isAr ? "ميكروسكوب وتصوير رقمي" : "Microscope & digital imaging"}
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
                {isAr ? "خطة مكتوبة قبل أي علاج" : "Written plan before any treatment"}
              </span>
            </div>

            <Link
              href="/booking/status"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--teal)] underline-offset-4 hover:underline"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "متابعة حالة حجز حالي" : "Check existing booking status"}</span>
            </Link>
          </motion.div>

          {/* Doctor Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mx-auto w-full max-w-[440px]"
          >
            <div className="overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] p-3 shadow-[0_24px_64px_rgba(12,79,77,0.12)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[var(--surface-muted)]">
                <img
                  src="/images/doctor-portrait.jpg"
                  alt={isAr ? CLINIC.doctorNameAr : CLINIC.doctorName}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#072625]/88 via-[#072625]/35 to-transparent p-5 pt-16 text-white">
                  <p className="font-display text-lg font-semibold leading-tight">
                    {isAr ? CLINIC.doctorNameAr : CLINIC.doctorName}
                  </p>
                  <p className="mt-1 text-xs text-[#d6e8e6]">
                    {isAr ? CLINIC.doctorTitleAr : CLINIC.doctorTitle}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#f0d188]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {isAr ? "ميديكال سنتر 3، مدينة نصر" : "Medical Center 3, Nasr City"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED TREATMENTS */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              {isAr ? "خدمات العيادة" : "Clinic Services"}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--forest)] sm:text-4xl">
              {isAr ? "ماذا نعالج في دينتيفيلا" : "What we treat"}
            </h2>
          </div>
          <Link
            href="/treatments"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[var(--teal)] hover:underline"
          >
            <span>{isAr ? "عرض جميع العلاجات (8)" : "View All Treatments (8)"}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTreatments.map((item) => (
            <article
              key={item.slug}
              className="group flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--teal)]/45 hover:shadow-md"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--forest)]/8 text-[var(--forest)]">
                    <TreatmentIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[var(--gold-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--gold)]">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {item.durationMin} {isAr ? "دقيقة" : "min"}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[var(--forest)]">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {isAr ? item.shortAr : item.shortEn}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border-color)] pt-4">
                <p className="mb-3 text-xs font-medium text-[var(--muted)]">
                  {isAr ? "يبدأ من " : "From "}
                  <span className="text-sm font-bold text-[var(--forest)]">
                    {item.startingPriceEgp.toLocaleString()} {isAr ? "ج.م" : "EGP"}
                  </span>
                </p>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/treatments/${item.slug}`}
                    className="flex-1 rounded-full border border-[var(--border-color)] py-2 text-center text-xs font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    {isAr ? "التفاصيل" : "Details"}
                  </Link>
                  <Link
                    href={`/booking?treatment=${item.slug}`}
                    className="flex-1 rounded-full bg-[var(--teal)] py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
                  >
                    {isAr ? "احجز الآن" : "Book Now"}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 3. SPECIAL OFFERS CAROUSEL */}
        <div className="mt-12">
          <SpecialOffersCarousel />
        </div>
      </section>

      {/* 4. ABOUT DOCTOR & PHILOSOPHY */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              {isAr ? "عن الطبيب" : "About the Doctor"}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--forest)] sm:text-4xl">
              {isAr ? CLINIC.doctorNameAr : CLINIC.doctorName}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {isAr
                ? "نؤمن في دينتيفيلا بأن أجمل ابتسامة هي التي تبدو طبيعية وتشبه صاحبها، وليست نسخًا متكررة. نبدأ كل حالة بالاستماع الجيد وتشخيص دقيق تحت التكبير، مع احترام بنية أسنانك الطبيعية."
                : "At Dentivilla, great dentistry starts by listening carefully and protecting what is already healthy. Every plan combines magnified digital diagnostics with calm, unrushed clinical precision."}
            </p>

            <ul className="mt-6 grid gap-3 text-sm text-[var(--fg)] sm:grid-cols-2">
              {(isAr
                ? [
                    "تجميل وترميم تحفظي للأسنان",
                    "تصميم الابتسامة الرقمي المسبق",
                    "تشخيص بالأشعة ثلاثية الأبعاد CBCT",
                    "تواصل واضح وخطة مكتوبة قبل العلاج",
                  ]
                : [
                    "Conservative aesthetic & restorative care",
                    "Digital Smile Design preview before prep",
                    "3D CBCT & magnified root diagnostics",
                    "Clear, pressure-free written treatment plans",
                  ]
              ).map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--forest)] px-6 py-3 text-sm font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--forest)] hover:text-white"
            >
              <span>
                {isAr
                  ? "اعرف أكثر عن الطبيب وفلسفة العيادة"
                  : "Learn More About the Doctor & Philosophy"}
              </span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Dark Teal Philosophy Card */}
          <div className="overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[#0c4f4d] text-white shadow-[0_24px_60px_rgba(12,79,77,0.18)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src="/images/ceramic-teeth.jpg"
                alt={
                  isAr
                    ? "فلسفة دينتيفيلا في الحفاظ على الأسنان الطبيعية"
                    : "Porcelain ceramic tooth models representing Dentivilla philosophy"
                }
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c4f4d] via-[#0c4f4d]/20 to-transparent" />
            </div>
            <div className="p-7 pt-2 sm:p-9 sm:pt-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5c989]">
                {isAr ? "فلسفة دينتيفيلا" : "Dentivilla Philosophy"}
              </p>
              <blockquote className="font-display mt-3 text-2xl font-medium leading-snug text-white sm:text-[1.7rem]">
                {isAr
                  ? "«نحن لا نصنع ابتسامات متشابهة ومكررة؛ بل نساعد ابتسامتك الحقيقية والطبيعية على الظهور.»"
                  : "“We don't create repetitive smiles; we help your true, natural smile emerge.”"}
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BEFORE & AFTER SLIDER CAROUSEL */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              {isAr ? "النتائج التجميلية" : "Clinical Results"}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--forest)] sm:text-4xl">
              {isAr ? "حالات حقيقية، وإضاءة طبيعية" : "Real light, natural balance"}
            </h2>
          </div>
          <Link
            href="/cases"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[var(--teal)] hover:underline"
          >
            <span>{isAr ? "مشاهدة معرض الحالات كاملًا" : "View More Cases in Gallery"}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid items-center gap-8 rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-sm sm:p-8 lg:grid-cols-[1.25fr_0.75fr]">
          <BeforeAfterSlider item={activeCase} priority />

          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {(isAr ? activeCase.tagsAr : activeCase.tagsEn).map((tag) => (
                  <span
                    key={tag}
                    className="whitespace-nowrap rounded-full bg-[var(--forest)]/8 px-3 py-1 text-xs font-semibold text-[var(--forest)]"
                  >
                    {tag}
                  </span>
                ))}
                <span className="whitespace-nowrap rounded-full bg-[var(--gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--gold)]">
                  {isAr ? activeCase.durationAr : activeCase.durationEn}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[var(--forest)]">
                {isAr ? activeCase.titleAr : activeCase.titleEn}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                {isAr ? activeCase.summaryAr : activeCase.summaryEn}
              </p>

              {/* FIXED: Single clean disclaimer — no duplicate sentences */}
              <p className="mt-4 text-xs text-[var(--muted)]/85">
                {isAr
                  ? "محاكاة بصرية توضيحية — تختلف النتائج الفعلية حسب طبيعة كل حالة بعد الكشف."
                  : "Illustrative visual preview. Actual results vary by individual clinical case."}
              </p>
            </div>

            <div className="space-y-4">
              {/* Case Switcher Pills */}
              <div className="flex flex-wrap gap-2">
                {BEFORE_AFTER_CASES.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCaseIndex(idx)}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      idx === caseIndex
                        ? "bg-[var(--forest)] text-white"
                        : "bg-[var(--surface-muted)] text-[var(--muted)] hover:text-[var(--forest)]"
                    }`}
                  >
                    {isAr ? `حالة ${idx + 1}` : `Case ${idx + 1}`}
                  </button>
                ))}
              </div>

              {/* Controls — FIXED: whitespace-nowrap prevents "3 of" / "3" wrapping */}
              <div className="flex items-center gap-3" dir="ltr">
                <button
                  type="button"
                  onClick={() =>
                    setCaseIndex((i) => (i - 1 + BEFORE_AFTER_CASES.length) % BEFORE_AFTER_CASES.length)
                  }
                  aria-label={isAr ? "الحالة السابقة" : "Previous case"}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="whitespace-nowrap rounded-full bg-[var(--surface-muted)] px-3.5 py-1.5 text-xs font-bold tabular-nums text-[var(--forest)]">
                  {isAr
                    ? `${caseIndex + 1} من ${BEFORE_AFTER_CASES.length}`
                    : `${caseIndex + 1} of ${BEFORE_AFTER_CASES.length}`}
                </span>
                <button
                  type="button"
                  onClick={() => setCaseIndex((i) => (i + 1) % BEFORE_AFTER_CASES.length)}
                  aria-label={isAr ? "الحالة التالية" : "Next case"}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY DENTIVILLA */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            {isAr ? "لماذا دينتيفيلا؟" : "Why Dentivilla?"}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--forest)] sm:text-4xl">
            {isAr
              ? "رعاية أسنان تحمي ما لديك بالفعل"
              : "Dentistry that protects what you already have"}
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((card, i) => (
            <div
              key={i}
              className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm"
            >
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--teal)]/10 text-[var(--teal)]">
                <TreatmentIcon name={card.icon} className="h-6 w-6" />
              </span>
              <h3 className="text-base font-bold text-[var(--forest)]">
                {isAr ? card.titleAr : card.titleEn}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                {isAr ? card.descAr : card.descEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="mx-auto max-w-[960px] px-5 py-16 sm:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            {isAr ? "قبل أن تبدأ" : "Before You Begin"}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--forest)] sm:text-4xl">
            {isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
          </h2>
        </div>
        <FaqAccordion />
      </section>

      {/* 8. VISIT US */}
      <section className="mx-auto max-w-[1280px] px-5 pb-4 pt-12 sm:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            {isAr ? "تفضل بزيارتنا" : "Visit Us"}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--forest)] sm:text-4xl">
            {isAr
              ? "جاهز لابتسامة صحية وواثقة؟"
              : "Ready for a Healthy, Confident Smile?"}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Card 1: Online Booking */}
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-7 shadow-sm">
            <div>
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--teal)]/10 text-[var(--teal)]">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-[var(--forest)]">
                {isAr ? "حجز مباشر أونلاين" : "Direct Online Booking"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {isAr
                  ? "احجز في دقيقتين بدون حساب. اختر العلاج والسن والموعد المناسب لك فورًا."
                  : "Reserve your slot in 2 minutes with no account required. Pick your treatment, teeth, and time."}
              </p>
            </div>
            <Link
              href="/booking"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[var(--teal)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
            >
              {isAr ? "ابدأ الحجز الآن" : "Book Appointment"}
            </Link>
          </div>

          {/* Card 2: Phone & WhatsApp */}
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-7 shadow-sm">
            <div>
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1e9e5a]/10 text-[#1e9e5a]">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-[var(--forest)]">
                {isAr ? "الهاتف وواتساب" : "Phone & WhatsApp"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {isAr
                  ? "عندك استفسار قبل الزيارة؟ كلمنا أو ابعتلنا رسالة مباشرة على واتساب."
                  : "Have a quick question before visiting? Call or send us a WhatsApp message directly."}
              </p>
              <a
                href={CLINIC.phoneHref}
                dir="ltr"
                className="mt-4 inline-flex items-center gap-2 text-lg font-bold text-[var(--forest)] hover:text-[var(--teal)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {CLINIC.phoneDisplay}
              </a>
            </div>
            <a
              href={isAr ? CLINIC.whatsappUrlAr : CLINIC.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-full border border-[var(--border-color)] px-5 py-3 text-sm font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)]"
            >
              {isAr ? "محادثة واتساب" : "Chat on WhatsApp"}
            </a>
          </div>

          {/* Card 3: Location & Hours (FIXED Google Maps link!) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-7 shadow-sm">
            <div>
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gold-soft)] text-[var(--gold)]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-[var(--forest)]">
                {isAr ? "العنوان ومواعيد العمل" : "Location & Hours"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {isAr ? CLINIC.addressAr : CLINIC.addressEn}
              </p>
              <p className="mt-3 text-sm font-semibold text-[var(--forest)]">
                {isAr ? CLINIC.hoursDaysAr : CLINIC.hoursDaysEn} ·{" "}
                <span className="whitespace-nowrap">
                  {isAr ? CLINIC.hoursTimeAr : CLINIC.hoursTimeEn}
                </span>
              </p>
            </div>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-color)] px-5 py-3 text-sm font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)]"
            >
              <span>{isAr ? "فتح الموقع على الخريطة" : "Open in Google Maps"}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
