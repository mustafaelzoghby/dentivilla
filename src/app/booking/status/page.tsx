import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingStatusView } from "@/components/views/booking-status-view";

export const metadata: Metadata = {
  title: "Check Booking Status",
  description:
    "Look up your Dentivilla Dental Clinic appointment status using your booking reference code and mobile number.",
};

export default function BookingStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[720px] px-5 py-20 text-center text-sm text-[var(--muted)]">
          Loading status checker…
        </div>
      }
    >
      <BookingStatusView />
    </Suspense>
  );
}
