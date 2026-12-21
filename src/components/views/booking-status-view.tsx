"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarCheck, CheckCircle2, MapPin, MessageCircle, Search } from "lucide-react";
import { DEMO_BOOKING, findBooking, type BookingRecord } from "@/lib/booking-store";
import { CLINIC } from "@/lib/site-config";
import { useApp } from "@/components/providers/app-provider";

export function BookingStatusView() {
  const { isAr } = useApp();
  const params = useSearchParams();
  const [refCode, setRefCode] = useState(params.get("ref") || "");
  const [phone, setPhone] = useState(params.get("phone") || "");
  const [result, setResult] = useState<BookingRecord | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const r = params.get("ref");
    const p = params.get("phone");
    if (r && p) {
      setResult(findBooking(r, p));
      setSearched(true);
    }
  }, [params]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(findBooking(refCode, phone));
    setSearched(true);
  };

  const tryDemo = () => {
    setRefCode(DEMO_BOOKING.refCode);
    setPhone(DEMO_BOOKING.phone);
    setResult(DEMO_BOOKING);
    setSearched(true);
  };

  return (
    <div className="mx-auto max-w-[720px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
          {isAr ? "متابعة الموعد" : "Reservation Lookup"}
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--forest)] sm:text-5xl">
          {isAr ? "استعلم عن حالة حجزك" : "Check Booking Status"}
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)] sm:text-base">
          {isAr
            ? "أدخل الكود المرجعي ورقم الموبايل المستخدم أثناء الحجز."
            : "Enter your booking reference code and the mobile number used when booking."}
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="space-y-4 rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--forest)]">
              {isAr ? "الكود المرجعي *" : "Reference Code *"}
            </label>
            <input
              required
              dir="ltr"
              value={refCode}
              onChange={(e) => setRefCode(e.target.value)}
              placeholder="DV-202601"
              className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg)] px-4 py-3 font-mono text-sm uppercase text-[var(--fg)] focus:border-[var(--teal)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--forest)]">
              {isAr ? "رقم الموبايل *" : "Mobile Number Used When Booking *"}
            </label>
            <input
              required
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01132081093"
              className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--teal)] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>{isAr ? "بحث عن الحجز" : "Check Status"}</span>
          </button>
          <button
            type="button"
            onClick={tryDemo}
            className="cursor-pointer rounded-full border border-[var(--border-color)] px-5 py-3 text-xs font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)]"
          >
            {isAr ? "تجربة كود مثال (DV-202601)" : "Try Demo (DV-202601)"}
          </button>
        </div>
      </form>

      {searched && (
        <div className="mt-8">
          {result ? (
            <div className="rounded-[2rem] border border-[var(--teal)]/35 bg-[var(--surface)] p-7 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] pb-4">
                <div>
                  <p className="text-xs text-[var(--muted)]">
                    {isAr ? "الكود المرجعي" : "Reference Code"}
                  </p>
                  <p className="font-mono text-2xl font-extrabold text-[var(--forest)]" dir="ltr">
                    {result.refCode}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e9e5a]/12 px-4 py-1.5 text-xs font-bold text-[#15803d] dark:text-[#4ade80]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {isAr ? "مؤكد" : "Confirmed"}
                </span>
              </div>

              <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "العلاج" : "Treatment"}</p>
                  <p className="font-bold text-[var(--forest)]">
                    {isAr ? result.treatmentTitleAr : result.treatmentTitleEn}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "التاريخ والوقت" : "Date & Time"}</p>
                  <p className="font-bold text-[var(--forest)]">
                    {result.date} · {result.timeSlot}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "اسم المريض" : "Patient"}</p>
                  <p className="font-bold text-[var(--forest)]">{result.fullName}</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{isAr ? "الأسنان (FDI)" : "Teeth (FDI)"}</p>
                  <p className="font-bold text-[var(--forest)]" dir="ltr">
                    {result.teeth.length > 0 ? result.teeth.join(", ") : "General exam"}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-5">
                <a
                  href={`https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Dentivilla, I would like to ask about booking ${result.refCode}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1e9e5a] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isAr ? "تعديل عبر واتساب" : "Reschedule on WhatsApp"}</span>
                </a>
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-5 py-2.5 text-xs font-semibold text-[var(--forest)]"
                >
                  <MapPin className="h-4 w-4 text-[var(--gold)]" aria-hidden="true" />
                  <span>{isAr ? "الاتجاهات للعيادة" : "Clinic Directions"}</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-8 text-center">
              <p className="text-sm font-semibold text-[var(--forest)]">
                {isAr
                  ? "ملقيناش حجز مطابق للكود ورقم الموبايل."
                  : "No matching booking found for that reference code and mobile number."}
              </p>
              <Link
                href="/booking"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--teal)] px-6 py-2.5 text-xs font-semibold text-white"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>{isAr ? "احجز موعدًا جديدًا" : "Book a New Visit"}</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
