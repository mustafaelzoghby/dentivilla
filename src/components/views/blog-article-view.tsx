"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarCheck, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/blog-data";
import { CLINIC } from "@/lib/site-config";
import { useApp } from "@/components/providers/app-provider";

export function BlogArticleView({ post }: { post: BlogPost }) {
  const { isAr } = useApp();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  return (
    <article className="mx-auto max-w-[820px] px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/blogs"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--teal)] hover:underline"
      >
        <BackArrow className="h-4 w-4" aria-hidden="true" />
        <span>{isAr ? "العودة إلى المقالات" : "Back to all guides"}</span>
      </Link>

      <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
        <span className="rounded-full bg-[var(--gold-soft)] px-3 py-1 font-semibold text-[var(--gold)]">
          {isAr ? post.topicAr : post.topicEn}
        </span>
        <span className="inline-flex items-center gap-1 text-[var(--muted)]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {isAr ? post.readTimeAr : post.readTimeEn}
        </span>
        <span className="text-[var(--muted)]">{isAr ? post.dateAr : post.dateEn}</span>
      </div>

      <h1 className="font-display text-3xl font-semibold leading-tight text-[var(--forest)] sm:text-4xl">
        {isAr ? post.titleAr : post.titleEn}
      </h1>
      <p className="mt-3 text-sm font-medium text-[var(--muted)]">
        {isAr ? `بقلم ${CLINIC.doctorNameAr}` : `Written by ${CLINIC.doctorName}`}
      </p>

      <div className="my-8 overflow-hidden rounded-[2rem] border border-[var(--border-color)] shadow-sm">
        <img
          src={post.image}
          alt={isAr ? post.titleAr : post.titleEn}
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      <div className="space-y-5 text-base leading-8 text-[var(--fg)] sm:text-[17px]">
        {(isAr ? post.contentAr : post.contentEn).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-7 shadow-sm">
        <h2 className="font-display text-xl font-semibold text-[var(--forest)]">
          {isAr ? "عندك سؤال عن حالتك الخاصة؟" : "Have a question about your own teeth?"}
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          {isAr
            ? "احجز كشفًا شاملًا في عيادة دينتيفيلا بمدينة نصر واحصل على إجابات واضحة وخطة مكتوبة."
            : "Book a calm, thorough examination at Dentivilla Nasr City and receive a clear written plan."}
        </p>
        <Link
          href="/booking"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--teal-hover)]"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>{isAr ? "احجز موعدك الآن" : "Book Appointment"}</span>
        </Link>
      </div>
    </article>
  );
}
