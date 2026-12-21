"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CalendarCheck,
  Globe,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useApp } from "@/components/providers/app-provider";
import { CLINIC } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/", en: "Home", enShort: "Home", ar: "الرئيسية" },
  { href: "/treatments", en: "Treatments", enShort: "Treatments", ar: "العلاجات" },
  { href: "/about", en: "About Doctor", enShort: "Doctor", ar: "عن الطبيب" },
  { href: "/cases", en: "Before & After", enShort: "Cases", ar: "قبل وبعد" },
  { href: "/blogs", en: "Blogs", enShort: "Blogs", ar: "المقالات" },
  { href: "/contact", en: "Contact", enShort: "Contact", ar: "تواصل معنا" },
];

export function Navbar() {
  const pathname = usePathname();
  const { isAr, toggleLocale, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex w-full max-w-[1320px] items-center justify-between gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface)]/92 px-3 py-2 backdrop-blur-md transition-shadow duration-200 sm:px-4 ${
          scrolled
            ? "shadow-[0_12px_32px_rgba(12,79,77,0.12)]"
            : "shadow-[0_4px_20px_rgba(12,79,77,0.06)]"
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full pe-1 focus-visible:outline-2"
          aria-label={isAr ? "الصفحة الرئيسية لدينتيفيلا" : "Dentivilla Home"}
        >
          <BrandLogo className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
          <div className="leading-tight">
            <span className="block text-[13px] font-bold tracking-tight text-[var(--forest)] sm:text-[14px]">
              <span className="hidden min-[1400px]:inline">
                {isAr ? CLINIC.doctorNameAr : CLINIC.doctorName}
              </span>
              <span className="min-[1400px]:hidden">
                {isAr ? CLINIC.brandAr : CLINIC.brand}
              </span>
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--muted)] min-[1400px]:block">
              {isAr
                ? `${CLINIC.brandAr} — ${CLINIC.taglineAr}`
                : `${CLINIC.brand} — ${CLINIC.tagline}`}
            </span>
          </div>
        </Link>

        {/* Desktop Nav — FIXED: compact labels at lg (1024px) & full labels at xl (1280px), zero wrapping or clipping */}
        <nav
          aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"}
          className="hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors duration-200 xl:px-3 xl:text-[13.5px] ${
                  active
                    ? "bg-[var(--forest)]/10 text-[var(--forest)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {isAr ? (
                  item.ar
                ) : (
                  <>
                    <span className="hidden min-[1400px]:inline">{item.en}</span>
                    <span className="min-[1400px]:hidden">{item.enShort}</span>
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Language Switcher — ADDED: Full EN / AR RTL toggle */}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={isAr ? "Switch language to English" : "تغيير اللغة إلى العربية"}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-color)] bg-[var(--surface-muted)]/60 px-2.5 text-[12px] font-semibold text-[var(--forest)] transition-colors hover:border-[var(--teal)] hover:bg-[var(--surface-muted)]"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? "EN" : "عربي"}</span>
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? isAr
                  ? "تفعيل الوضع الداكن"
                  : "Enable dark mode"
                : isAr
                ? "تفعيل الوضع الفاتح"
                : "Enable light mode"
            }
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)]"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Check Status (Desktop) */}
          <Link
            href="/booking/status"
            className={`hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors lg:inline-flex xl:px-3 ${
              isActive("/booking/status")
                ? "bg-[var(--forest)]/10 text-[var(--forest)]"
                : "text-[var(--forest)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            <Search className="h-3.5 w-3.5 shrink-0 min-[1400px]:hidden" aria-hidden="true" />
            <span className="hidden min-[1400px]:inline">
              {isAr ? "متابعة الحجز" : "Check Status"}
            </span>
            <span className="min-[1400px]:hidden">{isAr ? "الحجز" : "Status"}</span>
          </Link>

          {/* Primary Book CTA */}
          <Link
            href="/booking"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--teal)] px-3.5 text-[12.5px] font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[var(--teal-hover)] sm:h-10 sm:px-4 sm:text-[13.5px]"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline min-[1400px]:hidden">
              {isAr ? "احجز الآن" : "Book Now"}
            </span>
            <span className="hidden min-[1400px]:inline">
              {isAr ? "احجز موعدك" : "Book Appointment"}
            </span>
            <span className="sm:hidden">{isAr ? "احجز" : "Book"}</span>
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? (isAr ? "إغلاق القائمة" : "Close menu") : isAr ? "فتح القائمة" : "Open menu"}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--forest)] transition-colors hover:bg-[var(--surface-muted)] lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label={isAr ? "قائمة الجوال" : "Mobile navigation"}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-[1320px] overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-3 shadow-[0_20px_48px_rgba(12,79,77,0.16)] lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors ${
                      active
                        ? "bg-[var(--forest)]/10 text-[var(--forest)]"
                        : "text-[var(--fg)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    {isAr ? item.ar : item.en}
                  </Link>
                );
              })}
              <Link
                href="/booking/status"
                className="rounded-2xl px-4 py-3 text-[15px] font-medium text-[var(--forest)] hover:bg-[var(--surface-muted)]"
              >
                {isAr ? "متابعة حجز حالي" : "Check Existing Booking"}
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
