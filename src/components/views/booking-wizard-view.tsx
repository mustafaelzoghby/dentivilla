"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MessageCircle,
  Search,
} from "lucide-react";
import { TREATMENTS } from "@/lib/clinic-data";
import { CLINIC } from "@/lib/site-config";
import { generateRefCode, saveBooking } from "@/lib/booking-store";
import { useApp } from "@/components/providers/app-provider";
import { TreatmentIcon } from "@/components/treatment-icon";
import { FdiToothChart } from "@/components/fdi-tooth-chart";

const TIME_SLOTS = [
  "2:00 PM",
  "2:45 PM",
  "3:30 PM",
  "4:15 PM",
  "5:00 PM",
  "5:45 PM",
  "6:30 PM",
  "7:15 PM",
  "8:00 PM",
  "8:45 PM",
  "9:15 PM",
];

function getNextAvailableDates(count = 10): string[] {
  const result: string[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (result.length < count) {
    d.setDate(d.getDate() + 1);
    // Clinic is closed on Fridays (5)
    if (d.getDay() !== 5) {
      result.push(d.toISOString().split("T")[0]);
    }
  }
  return result;
}

export function BookingWizardView() {
  const { isAr } = useApp();
  const params = useSearchParams();
  const initialTreatment = params.get("treatment");
  const validInitial = TREATMENTS.some((t) => t.slug === initialTreatment)
    ? (initialTreatment as string)
    : TREATMENTS[0].slug;

  const dates = useMemo(() => getNextAvailableDates(10), []);

  const [step, setStep] = useState(1);
  const [treatmentSlug, setTreatmentSlug] = useState(validInitial);
  const [selectedTeeth, setSelectedTeeth] = useState<number[]>([]);
  const [date, setDate] = useState(dates[0]);
  const [timeSlot, setTimeSlot] = useState("5:00 PM");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState("");
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const treatment = TREATMENTS.find((t) => t.slug === treatmentSlug) || TREATMENTS[0];
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;

  const steps = [
    { n: 1, en: "Treatment", ar: "العلاج" },
    { n: 2, en: "Teeth", ar: "الأسنان" },
    { n: 3, en: "Date & Time", ar: "الموعد" },
    { n: 4, en: "Your Details", ar: "بياناتك" },
    { n: 5, en: "Review", ar: "تأكيد" },
  ];

  const handleNext = () => {
    setError("");
    if (step === 4) {
      if (fullName.trim().length < 2) {
        setError(isAr ? "من فضلك اكتب اسمك بالكامل." : "Please enter your full name.");
        return;
      }
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 13) {
        setError(
          isAr
            ? "من فضلك أدخل رقم موبايل مصري صحيح."
            : "Please enter a valid mobile number (e.g. 01XXXXXXXXX)."
        );
        return;
      }
      if (!consent) {
        setError(
          isAr
            ? "يرجى الموافقة على سياسة الخصوصية لإتمام الحجز."
            : "Please accept the privacy policy to continue."
        );
        return;
      }
    }
    setStep((s) => Math.min(5, s + 1));
  };

  const handleConfirm = () => {
    const refCode = generateRefCode();
    saveBooking({
      refCode,
      treatmentSlug: treatment.slug,
      treatmentTitleEn: treatment.titleEn,
      treatmentTitleAr: treatment.titleAr,
      teeth: selectedTeeth,
      date,
      timeSlot,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      notes: notes.trim() || undefined,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    });
    setConfirmedRef(refCode);
  };

  const formatDate = (iso: string) => {
    const dt = new Date(`${iso}T12:00:00`);
    return dt.toLocaleDateString(isAr ? "ar-EG" : "en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  };

  if (confirmedRef) {
    return (
      <div className="mx-auto max-w-[760px] px-5 py-16 sm:px-8">
        <div className="rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] p-8 text-center shadow-md sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--teal)]/12 text-[var(--teal)]">
            <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
          </div>
          <h1 className="font-display mt-5 text-3xl font-semibold text-[var(--forest)] sm:text-4xl">
            {isAr ? "تم حجز موعدك بنجاح!" : "Your Visit is Reserved!"}
          </h1>
          <p className="mt-3 text-sm text-[var(--muted)] sm:text-base">
            {isAr
              ? "احتفظ بالكود المرجعي أدناه لمتابعة حالة حجزك أو تعديله في أي وقت."
              : "Keep the reference code below to check your booking status or reschedule anytime."}
          </p>

          <div className="mx-auto mt-7 inline-block rounded-2xl border border-dashed border-[var(--gold)] bg-[var(--gold-soft)] px-8 py-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
              {isAr ? "الكود المرجعي" : "Reference Code"}
            </p>
            <p className="mt-1 font-mono text-3xl font-extrabold tracking-wider text-[var(--forest)]" dir="ltr">
              {confirmedRef}
            </p>
          </div>

          <div className="mt-8 space-y-2 rounded-2xl bg-[var(--bg)] p-5 text-start text-sm">
            <p>
              <span className="text-[var(--muted)]">{isAr ? "العلاج: " : "Treatment: "}</span>
              <strong className="text-[var(--forest)]">
                {isAr ? treatment.titleAr : treatment.titleEn}
              </strong>
            </p>
            <p>
              <span className="text-[var(--muted)]">{isAr ? "الموعد: " : "Date & Time: "}</span>
              <strong className="text-[var(--forest)]">
                {formatDate(date)} · {timeSlot}
              </strong>
            </p>
            <p>
              <span className="text-[var(--muted)]">{isAr ? "المريض: " : "Patient: "}</span>
              <strong className="text-[var(--forest)]">
                {fullName} (<span dir="ltr">{phone}</span>)
              </strong>
            </p>
            {selectedTeeth.length > 0 && (
              <p>
                <span className="text-[var(--muted)]">{isAr ? "الأسنان: " : "Teeth (FDI): "}</span>
                <strong className="text-[var(--forest)]" dir="ltr">
                  {selectedTeeth.join(", ")}
                </strong>
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={`/booking/status?ref=${confirmedRef}&phone=${encodeURIComponent(phone)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--teal-hover)]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "عرض حالة الحجز" : "View Booking Status"}</span>
            </Link>
            <a
              href={`https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(
                `Hello Dentivilla, my booking reference is ${confirmedRef} (${treatment.titleEn}, ${date} at ${timeSlot}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1e9e5a] px-6 py-3 text-sm font-semibold text-white hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "تأكيد عبر واتساب" : "Confirm via WhatsApp"}</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10">
        <div className="mb-3 inline-flex items-center gap-3">
          <span className="h-[2px] w-7 bg-[var(--gold)]" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            {isAr ? "الحجز الإلكتروني" : "Online Booking"}
          </span>
        </div>
        <h1 className="font-display text-3xl font-semibold text-[var(--forest)] sm:text-5xl">
          {isAr ? "احجز زيارتك في دقيقتين" : "Book Your Visit in 2 Minutes"}
        </h1>
        <p className="mt-3 max-w-xl text-sm text-[var(--muted)] sm:text-base">
          {isAr
            ? "بدون إنشاء حساب. اختر العلاج والأسنان والموعد المناسب وسيتواصل فريقنا لتأكيد الزيارة."
            : "No account required. Your selected time is instantly reserved, then confirmed by our clinic team."}
        </p>
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] shadow-md">
        {/* Progress Stepper */}
        <div className="no-scrollbar overflow-x-auto border-b border-[var(--border-color)] bg-[var(--surface-muted)]/55 px-4 py-4 sm:px-7">
          <ol className="flex min-w-[460px] items-center justify-between gap-2">
            {steps.map((s) => {
              const done = s.n < step;
              const current = s.n === step;
              return (
                <li key={s.n} className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={s.n > step}
                    onClick={() => s.n < step && setStep(s.n)}
                    className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      current
                        ? "bg-[var(--surface)] text-[var(--forest)] shadow-xs ring-1 ring-[var(--border-color)]"
                        : done
                        ? "cursor-pointer text-[var(--teal)] hover:bg-[var(--surface)]/70"
                        : "cursor-default text-[var(--muted)]/70"
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                        done
                          ? "bg-[var(--teal)] text-white"
                          : current
                          ? "bg-[var(--forest)] text-white"
                          : "bg-[var(--border-color)]/70 text-[var(--muted)]"
                      }`}
                    >
                      {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : s.n}
                    </span>
                    <span>{isAr ? s.ar : s.en}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Step Content */}
        <div className="p-6 sm:p-9">
          {step === 1 && (
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--forest)]">
                {isAr ? "ما الخدمة التي ترغب في حجزها؟" : "Select your treatment"}
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {isAr
                  ? "تُحدد التكلفة النهائية في خطة مكتوبة بعد الفحص الإكلينيكي."
                  : "Final pricing is always confirmed in writing after examination."}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {TREATMENTS.map((t) => {
                  const active = t.slug === treatmentSlug;
                  return (
                    <button
                      key={t.slug}
                      type="button"
                      onClick={() => setTreatmentSlug(t.slug)}
                      className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-start transition-all ${
                        active
                          ? "border-[var(--teal)] bg-[var(--teal)]/8 ring-1 ring-[var(--teal)]"
                          : "border-[var(--border-color)] bg-[var(--surface)] hover:border-[var(--teal)]/45"
                      }`}
                    >
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          active ? "bg-[var(--teal)] text-white" : "bg-[var(--forest)]/8 text-[var(--forest)]"
                        }`}
                      >
                        <TreatmentIcon name={t.icon} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-[var(--forest)]">
                          {isAr ? t.titleAr : t.titleEn}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.durationMin} {isAr ? "دقيقة" : "min"}
                          </span>
                          <span className="font-semibold text-[var(--forest)]">
                            {isAr ? "من " : "From "}
                            {t.startingPriceEgp.toLocaleString()} {isAr ? "ج.م" : "EGP"}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--forest)]">
                {isAr ? "أي الأسنان تحتاج إلى عناية؟" : "Which teeth need attention?"}
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {isAr
                  ? "حدد سنًا أو أكثر من المخطط التفاعلي لمساعدة الفريق في تجهيز الفحص المناسب (أو تخطَّ الخطوة إذا كنت غير متأكد)."
                  : "Select one or more teeth using the interactive FDI chart — this loads instantly so we can prepare your diagnostic setup."}
              </p>
              <div className="mt-6">
                <FdiToothChart selected={selectedTeeth} onChange={setSelectedTeeth} />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--forest)]">
                  {isAr ? "اختر اليوم والوقت المناسبين" : "Choose your preferred date & time"}
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {isAr
                    ? "مواعيد العمل: السبت إلى الخميس من 2 م حتى 10 م (الجمعة مغلق)."
                    : "Clinic hours: Saturday to Thursday, 2 PM – 10 PM (closed Fridays)."}
                </p>
              </div>

              <div>
                <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--forest)]">
                  <Calendar className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
                  {isAr ? "الأيام المتاحة" : "Available Dates"}
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {dates.map((iso) => {
                    const active = iso === date;
                    return (
                      <button
                        key={iso}
                        type="button"
                        onClick={() => setDate(iso)}
                        className={`cursor-pointer rounded-2xl border px-3 py-3 text-center text-xs font-semibold transition-colors ${
                          active
                            ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                            : "border-[var(--border-color)] bg-[var(--bg)] text-[var(--forest)] hover:border-[var(--teal)]"
                        }`}
                      >
                        {formatDate(iso)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--forest)]">
                  <Clock className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
                  {isAr ? "المواعيد المتاحة" : "Available Time Slots"}
                </p>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6" dir="ltr">
                  {TIME_SLOTS.map((slot) => {
                    const active = slot === timeSlot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`cursor-pointer whitespace-nowrap rounded-full border py-2.5 text-xs font-semibold transition-colors ${
                          active
                            ? "border-[var(--forest)] bg-[var(--forest)] text-white"
                            : "border-[var(--border-color)] bg-[var(--bg)] text-[var(--forest)] hover:border-[var(--teal)]"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--forest)]">
                  {isAr ? "بيانات التواصل" : "Your contact details"}
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {isAr
                    ? "تُستخدم هذه البيانات فقط لتأكيد موعدك الطبي."
                    : "Used strictly to confirm your appointment and check your status."}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--forest)]">
                    {isAr ? "الاسم بالكامل *" : "Full Name *"}
                  </label>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={isAr ? "الاسم الثلاثي" : "e.g. Sarah Ahmed"}
                    className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--teal)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--forest)]">
                    {isAr ? "رقم الموبايل / واتساب *" : "Mobile / WhatsApp Number *"}
                  </label>
                  <input
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--teal)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--forest)]">
                  {isAr ? "البريد الإلكتروني (اختياري)" : "Email Address (optional)"}
                </label>
                <input
                  dir="ltr"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--forest)]">
                  {isAr ? "ملاحظات للطبيب (اختياري)" : "Notes for Dr. Mohamed (optional)"}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isAr
                      ? "مثال: حساسية، ألم محدد، أو توتر من طبيب الأسنان..."
                      : "e.g. Tooth sensitivity, dental anxiety, or questions..."
                  }
                  className="w-full resize-none rounded-2xl border border-[var(--border-color)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[var(--muted)]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[var(--teal)]"
                />
                <span>
                  {isAr ? "أوافق على " : "I agree to the "}
                  <Link href="/privacy" className="font-semibold text-[var(--teal)] underline">
                    {isAr ? "سياسة الخصوصية وحماية البيانات" : "Privacy & Data Protection Policy"}
                  </Link>
                  .
                </span>
              </label>

              {error && (
                <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-2.5 text-xs font-semibold text-red-700 dark:text-red-300">
                  {error}
                </p>
              )}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--forest)]">
                  {isAr ? "مراجعة بيانات الحجز" : "Review your reservation"}
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {isAr
                    ? "تأكد من صحة التفاصيل قبل تأكيد الحجز."
                    : "Double-check your details before confirming."}
                </p>
              </div>

              <div className="grid gap-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg)] p-6 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "العلاج" : "Treatment"}</p>
                  <p className="mt-0.5 font-bold text-[var(--forest)]">
                    {isAr ? treatment.titleAr : treatment.titleEn}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "المدة التقديرية" : "Estimated Duration"}</p>
                  <p className="mt-0.5 font-bold text-[var(--forest)]">
                    {treatment.durationMin} {isAr ? "دقيقة" : "minutes"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "التاريخ والوقت" : "Date & Time"}</p>
                  <p className="mt-0.5 font-bold text-[var(--forest)]">
                    {formatDate(date)} · {timeSlot}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "الأسنان المحددة (FDI)" : "Selected Teeth (FDI)"}</p>
                  <p className="mt-0.5 font-bold text-[var(--forest)]" dir={selectedTeeth.length ? "ltr" : undefined}>
                    {selectedTeeth.length > 0
                      ? selectedTeeth.join(", ")
                      : isAr
                      ? "فحص عام"
                      : "General exam"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "الاسم" : "Patient Name"}</p>
                  <p className="mt-0.5 font-bold text-[var(--forest)]">{fullName}</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "رقم الموبايل" : "Mobile Number"}</p>
                  <p className="mt-0.5 font-bold text-[var(--forest)]" dir="ltr">
                    {phone}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-color)] bg-[var(--surface-muted)]/40 px-6 py-4 sm:px-9">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => {
              setError("");
              setStep((s) => Math.max(1, s - 1));
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <BackArrow className="h-4 w-4" aria-hidden="true" />
            <span>{isAr ? "السابق" : "Back"}</span>
          </button>

          {step < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--teal)] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
            >
              <span>{step === 2 && selectedTeeth.length === 0 ? (isAr ? "تخطي واستمرار" : "Skip & Continue") : isAr ? "التالي" : "Continue"}</span>
              <NextArrow className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--forest)] px-8 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:opacity-90"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "تأكيد الحجز الآن" : "Confirm Booking"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
