"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/clinic-data";
import { useApp } from "@/components/providers/app-provider";

export function FaqAccordion() {
  const { isAr } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--border-color)] overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] shadow-sm">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${idx}`}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-start transition-colors hover:bg-[var(--surface-muted)]/45"
            >
              <span className="text-[15px] font-semibold leading-snug text-[var(--forest)] sm:text-base">
                {isAr ? item.qAr : item.qEn}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[var(--teal)] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${idx}`}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                    {isAr ? item.aAr : item.aEn}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
