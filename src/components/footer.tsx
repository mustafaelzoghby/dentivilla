"use client";

import Link from "next/link";
import { CalendarCheck, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useApp } from "@/components/providers/app-provider";
import { CLINIC } from "@/lib/site-config";

export function Footer() {
  const { isAr } = useApp();

  return (
    <footer className="mt-20 bg-[#083836] text-[#ecf5f4]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <BrandLogo className="h-11 w-11 shrink-0" />
              <div>
                <p className="font-display text-xl font-semibold text-white">
                  {isAr ? CLINIC.brandAr : CLINIC.brand}
                </p>
                <p className="text-xs text-[#b7d6d4]">
                  {isAr ? CLINIC.taglineAr : CLINIC.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#cce1df]">
              {isAr
                ? `رعاية تجميلية وترميمية تحفظ أسنانك الطبيعية بإشراف ${CLINIC.doctorNameAr} في قلب مدينة نصر.`
                : `Conservative aesthetic and restorative dentistry that protects your natural teeth, led by ${CLINIC.doctorName} in Nasr City, Cairo.`}
            </p>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#c99e52] px-5 py-2.5 text-sm font-semibold text-[#072625] transition-colors hover:bg-[#d8b068]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "احجز موعدك الآن" : "Book an Appointment"}</span>
            </Link>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={CLINIC.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-xs font-bold text-white transition-colors hover:border-[#c99e52] hover:text-[#c99e52]"
              >
                IG
              </a>
              <a
                href={CLINIC.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-xs font-bold text-white transition-colors hover:border-[#c99e52] hover:text-[#c99e52]"
              >
                FB
              </a>
              <a
                href={isAr ? CLINIC.whatsappUrlAr : CLINIC.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#c99e52] hover:text-[#c99e52]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#d8b068]">
              {isAr ? "الصفحات" : "Pages"}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#cce1df]">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  {isAr ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <Link href="/treatments" className="transition-colors hover:text-white">
                  {isAr ? "العلاجات والخدمات" : "Treatments"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  {isAr ? "عن الطبيب" : "About Doctor"}
                </Link>
              </li>
              <li>
                <Link href="/cases" className="transition-colors hover:text-white">
                  {isAr ? "حالات قبل وبعد" : "Before & After"}
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="transition-colors hover:text-white">
                  {isAr ? "المقالات الطبية" : "Blogs & Guides"}
                </Link>
              </li>
              <li>
                <Link href="/booking/status" className="transition-colors hover:text-white">
                  {isAr ? "متابعة حالة الحجز" : "Check Booking Status"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  {isAr ? "تواصل معنا" : "Contact"}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-white">
                  {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Working Hours — FIXED: whitespace-nowrap prevents "2 PM – 10" / "PM" wrapping */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#d8b068]">
              {isAr ? "مواعيد العمل" : "Working Hours"}
            </h3>
            <div className="space-y-3 text-sm text-[#cce1df]">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#d8b068]" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-medium text-white">
                    {isAr ? CLINIC.hoursDaysAr : CLINIC.hoursDaysEn}
                  </p>
                  <p className="whitespace-nowrap font-semibold text-[#e5c989]">
                    {isAr ? CLINIC.hoursTimeAr : CLINIC.hoursTimeEn}
                  </p>
                </div>
              </div>
              <p className="ps-6 text-xs text-[#b7d6d4]">
                {isAr ? CLINIC.closedDayAr : CLINIC.closedDayEn}
              </p>
            </div>
          </div>

          {/* Clinic Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#d8b068]">
              {isAr ? "بيانات العيادة" : "Clinic Info"}
            </h3>
            <div className="space-y-3 text-sm text-[#cce1df]">
              <a
                href={CLINIC.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d8b068]" aria-hidden="true" />
                <span>
                  {isAr ? CLINIC.addressShortAr : CLINIC.addressShortEn}
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#e5c989]">
                    {isAr ? "فتح في خرائط جوجل" : "Open in Google Maps"}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </span>
              </a>
              <a
                href={CLINIC.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
                dir="ltr"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#d8b068]" aria-hidden="true" />
                <span className="whitespace-nowrap">{CLINIC.phoneDisplay}</span>
              </a>
              <a
                href={CLINIC.emailHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#d8b068]" aria-hidden="true" />
                <span>{CLINIC.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar — FIXED: No dangling bullet & consistent doctor name spelling */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-8 text-xs text-[#b7d6d4] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              {isAr
                ? `© 2026 ${CLINIC.brandAr} — ${CLINIC.doctorNameAr}. جميع الحقوق محفوظة.`
                : `© 2026 ${CLINIC.brand} — ${CLINIC.doctorName}. All rights reserved.`}
            </span>
            <span aria-hidden="true" className="hidden text-white/30 sm:inline">
              |
            </span>
            <Link href="/privacy" className="underline-offset-4 hover:text-white hover:underline">
              {isAr ? "سياسة الخصوصية وحماية البيانات" : "Privacy & Data Protection Policy"}
            </Link>
          </div>
          <p className="max-w-md text-[#a3c6c3]">
            {isAr
              ? "المعلومات المنشورة بالموقع للتوعية الطبية ولا تغني عن الكشف الإكلينيكي المباشر."
              : "Information on this website is educational and does not replace in-person clinical examination."}
          </p>
        </div>
      </div>
    </footer>
  );
}
