import Link from "next/link";
import { Home, CalendarCheck } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[640px] flex-col items-center px-5 py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--gold)]">404</p>
      <h1 className="font-display mt-3 text-4xl font-semibold text-[var(--forest)] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 text-sm text-[var(--muted)] sm:text-base">
        The page you are looking for may have moved or does not exist. You can return home or book your visit directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--forest)] hover:bg-[var(--surface-muted)]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back Home</span>
        </Link>
        <Link
          href="/booking"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--teal-hover)]"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Book Appointment</span>
        </Link>
      </div>
    </div>
  );
}
