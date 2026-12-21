import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizardView } from "@/components/views/booking-wizard-view";

export const metadata: Metadata = {
  title: "Book Your Dental Visit Online",
  description:
    "Reserve your appointment at Dentivilla Nasr City in 2 minutes. Pick treatment, interactive FDI teeth chart, date & time — no account required.",
};

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1040px] px-5 py-20 text-center text-sm text-[var(--muted)]">
          Loading booking wizard…
        </div>
      }
    >
      <BookingWizardView />
    </Suspense>
  );
}
