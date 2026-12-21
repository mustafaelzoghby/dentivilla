"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { SPECIAL_OFFERS } from "@/lib/clinic-data";
import { useApp } from "@/components/providers/app-provider";

export function SpecialOffersCarousel() {
  const { isAr } = useApp();
  const [index, setIndex] = useState(0);
  const current = SPECIAL_OFFERS[index];

  const prev = () => setIndex((i) => (i - 1 + SPECIAL_OFFERS.length) % SPECIAL_OFFERS.length);
  const next = () => setIndex((i) => (i + 1) % SPECIAL_OFFERS.length);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[#0c4f4d] text-white shadow-[0_24px_60px_rgba(12,79,77,0.16)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: isAr ? -16 : 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: isAr ? 16 : -16 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="grid items-center md:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c99e52] px-3 py-1 text-xs font-bold text-[#072625]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {isAr ? "عرض خاص" : "Clinic Offer"}
              </span>
              <span className="whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-[#f3dfb0]">
                {isAr ? current.badgeAr : current.badgeEn}
              </span>
            </div>

            <h3 className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
              {isAr ? current.titleAr : current.titleEn}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#d3e6e4] sm:text-base">
              {isAr ? current.descriptionAr : current.descriptionEn}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="whitespace-nowrap text-3xl font-extrabold text-[#f3d48c]">
                {current.priceEgp.toLocaleString()}{" "}
                <span className="text-base font-semibold">{isAr ? "ج.م" : "EGP"}</span>
              </span>
              <span className="whitespace-nowrap text-sm text-[#a6cbc8] line-through">
                {current.originalPriceEgp.toLocaleString()} {isAr ? "ج.م" : "EGP"}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/booking?treatment=${current.treatmentSlug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#c99e52] px-6 py-3 text-sm font-bold text-[#072625] transition-colors hover:bg-[#d8b068]"
              >
                {isAr ? "احجز هذا العرض" : "Claim Offer & Book"}
              </Link>
              <div className="flex items-center gap-2" dir="ltr">
                <button
                  type="button"
                  onClick={prev}
                  aria-label={isAr ? "العرض السابق" : "Previous offer"}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="whitespace-nowrap px-1.5 text-xs font-semibold tabular-nums text-[#d3e6e4]">
                  {index + 1} / {SPECIAL_OFFERS.length}
                </span>
                <button
                  type="button"
                  onClick={next}
                  aria-label={isAr ? "العرض التالي" : "Next offer"}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative h-60 w-full overflow-hidden md:h-full md:min-h-[320px]">
            <img
              src={current.image}
              alt={isAr ? current.titleAr : current.titleEn}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c4f4d]/70 via-transparent to-transparent md:bg-gradient-to-r md:from-[#0c4f4d] md:via-[#0c4f4d]/15 md:to-transparent" />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="absolute bottom-4 start-1/2 flex -translate-x-1/2 gap-2 md:start-10 md:translate-x-0">
        {SPECIAL_OFFERS.map((offer, i) => (
          <button
            key={offer.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={isAr ? `الانتقال إلى العرض ${i + 1}` : `Go to offer ${i + 1}`}
            className={`h-2 cursor-pointer rounded-full transition-all ${
              i === index ? "w-7 bg-[#c99e52]" : "w-2 bg-white/35 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
