"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CLINIC } from "@/lib/site-config";
import { useApp } from "@/components/providers/app-provider";

export function ContactView() {
  const { isAr } = useApp();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
          {isAr ? "تواصل معنا" : "Contact Dentivilla"}
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold text-[var(--forest)] sm:text-5xl">
          {isAr ? "احجز طبيب أسنانك في مدينة نصر" : "Book a Dentist in Nasr City"}
        </h1>
        <p className="mt-3 text-base text-[var(--muted)]">
          {isAr
            ? "العيادة مفتوحة من السبت إلى الخميس حتى 10 مساءً. يمكنك الحجز أونلاين أو التواصل مباشرة عبر واتساب."
            : "Open Saturday to Thursday until 10 PM. Reserve online in 2 minutes or reach our team directly on WhatsApp."}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Info Cards */}
        <div className="space-y-5">
          <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--gold-soft)] text-[var(--gold)]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-bold text-[var(--forest)]">
                  {isAr ? "عنوان العيادة" : "Clinic Address"}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                  {isAr ? CLINIC.addressAr : CLINIC.addressEn}
                </p>
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--teal)] hover:underline"
                >
                  <span>{isAr ? "فتح في خرائط جوجل" : "Open in Google Maps"}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
              <Phone className="mb-3 h-5 w-5 text-[var(--teal)]" aria-hidden="true" />
              <h2 className="font-bold text-[var(--forest)]">
                {isAr ? "الهاتف وواتساب" : "Phone & WhatsApp"}
              </h2>
              <a
                href={CLINIC.phoneHref}
                dir="ltr"
                className="mt-2 block text-base font-bold text-[var(--forest)] hover:text-[var(--teal)]"
              >
                {CLINIC.phoneDisplay}
              </a>
              <a
                href={isAr ? CLINIC.whatsappUrlAr : CLINIC.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e9e5a] hover:underline"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{isAr ? "إرسال رسالة واتساب" : "Chat on WhatsApp"}</span>
              </a>
            </div>

            <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
              <Clock className="mb-3 h-5 w-5 text-[var(--gold)]" aria-hidden="true" />
              <h2 className="font-bold text-[var(--forest)]">
                {isAr ? "مواعيد العمل" : "Working Hours"}
              </h2>
              <p className="mt-2 text-sm font-semibold text-[var(--forest)]">
                {isAr ? CLINIC.hoursDaysAr : CLINIC.hoursDaysEn}
              </p>
              <p className="whitespace-nowrap text-sm font-bold text-[var(--teal)]">
                {isAr ? CLINIC.hoursTimeAr : CLINIC.hoursTimeEn}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                {isAr ? CLINIC.closedDayAr : CLINIC.closedDayEn}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <a
                href={CLINIC.emailHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--forest)] hover:text-[var(--teal)]"
              >
                <Mail className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
                {CLINIC.email}
              </a>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>{isAr ? "احجز أونلاين" : "Book Online"}</span>
              </Link>
            </div>
          </div>

          {/* FIXED Google Maps Embed matching Abu Dawood El-Zahery St. */}
          <div className="overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] shadow-sm">
            <iframe
              title={isAr ? "خريطة عيادة دينتيفيلا في مدينة نصر" : "Dentivilla Dental Clinic map"}
              src={CLINIC.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0"
            />
          </div>
        </div>

        {/* Callback Form */}
        <div className="rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] p-7 shadow-sm sm:p-9">
          <h2 className="font-display text-2xl font-semibold text-[var(--forest)]">
            {isAr ? "اطلب معاودة الاتصال بك" : "Request a Callback"}
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {isAr
              ? "سيب بياناتك وهيتواصل معاك فريق العيادة لتنسيق موعد مناسب."
              : "Leave your details and our clinic team will reach out to arrange a convenient time."}
          </p>

          {sent ? (
            <div className="mt-8 rounded-3xl border border-[var(--teal)]/30 bg-[var(--teal)]/8 p-7 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--teal)]" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold text-[var(--forest)]">
                {isAr ? "تم تسجيل رسالتك بنجاح" : "Message Received"}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {isAr
                  ? `شكرًا يا ${name}. للرد الأسرع يمكنك أيضًا مراسلتنا مباشرة على واتساب.`
                  : `Thank you, ${name}. For the fastest response, you can also send this message directly on WhatsApp.`}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={`https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(
                    `Name: ${name}\nPhone: ${phone}\nMessage: ${message || "Callback request"}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1e9e5a] px-6 py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isAr ? "إرسال عبر واتساب" : "Send on WhatsApp"}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="cursor-pointer rounded-full border border-[var(--border-color)] px-5 py-2.5 text-sm font-semibold text-[var(--forest)]"
                >
                  {isAr ? "رسالة جديدة" : "New Message"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--forest)]">
                  {isAr ? "الاسم بالكامل *" : "Full Name *"}
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isAr ? "مثال: أحمد محمد" : "e.g. Omar Hassan"}
                  className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--forest)]">
                  {isAr ? "رقم الموبايل / واتساب *" : "Mobile / WhatsApp Number *"}
                </label>
                <input
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--forest)]">
                  {isAr ? "كيف يمكننا مساعدتك؟" : "How can we help?"}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isAr
                      ? "اكتب استفسارك أو الموعد المناسب لك..."
                      : "Share your question or preferred time..."
                  }
                  className="w-full resize-none rounded-2xl border border-[var(--border-color)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--teal)] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[var(--teal)] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
              >
                {isAr ? "إرسال الطلب" : "Send Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
