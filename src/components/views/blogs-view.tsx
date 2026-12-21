"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Clock, Search } from "lucide-react";
import { BLOG_POSTS, BLOG_TOPICS } from "@/lib/blog-data";
import { useApp } from "@/components/providers/app-provider";

export function BlogsView() {
  const { isAr } = useApp();
  const [topic, setTopic] = useState<string>("all");
  const [query, setQuery] = useState<string>("");
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      const topicMatch = topic === "all" || p.topic === topic;
      if (!topicMatch) return false;
      if (!q) return true;
      return (
        p.titleEn.toLowerCase().includes(q) ||
        p.titleAr.toLowerCase().includes(q) ||
        p.excerptEn.toLowerCase().includes(q) ||
        p.excerptAr.toLowerCase().includes(q)
      );
    });
  }, [topic, query]);

  const featured = filtered.find((p) => p.featured) || filtered[0];
  const rest = featured ? filtered.filter((p) => p.slug !== featured.slug) : [];

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
          {isAr ? "المقالات والأدلة الطبية" : "Blogs & Dental Guides"}
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold text-[var(--forest)] sm:text-5xl">
          {isAr ? "إجابات واضحة ومباشرة عن أسنانك" : "Straight answers about your teeth"}
        </h1>
        <p className="mt-3 text-base text-[var(--muted)]">
          {isAr
            ? "أدلة طبية قصيرة ومبسطة بقلم د. محمد ياسر الجبالي."
            : "Short, practical clinical guides from Dr. Mohamed Yasser El-Gebaly — available in English and Arabic."}
        </p>
      </div>

      {/* Search & Topic Pills — FIXED: matches active site language cleanly */}
      <div className="mb-10 space-y-4">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? "ابحث في المقالات..." : "Search guides..."}
            aria-label={isAr ? "ابحث في المقالات" : "Search dental guides"}
            className="w-full rounded-full border border-[var(--border-color)] bg-[var(--surface)] py-3 pe-4 ps-11 text-sm text-[var(--fg)] shadow-sm placeholder:text-[var(--muted)]/75 focus:border-[var(--teal)] focus:outline-none"
          />
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {BLOG_TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTopic(t.id)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                topic === t.id
                  ? "bg-[var(--forest)] text-white"
                  : "border border-[var(--border-color)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--forest)]"
              }`}
            >
              {isAr ? t.ar : t.en}
            </button>
          ))}
        </div>
      </div>

      {!featured ? (
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-12 text-center">
          <p className="text-base font-medium text-[var(--muted)]">
            {isAr ? "مفيش مقالات مطابقة لبحثك حاليًا." : "No guides match your search right now."}
          </p>
        </div>
      ) : (
        <>
          {/* Featured Article */}
          <Link
            href={`/blogs/${featured.slug}`}
            className="group mb-10 grid overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] shadow-sm transition-shadow hover:shadow-md lg:grid-cols-2"
          >
            <div className="relative h-64 lg:h-full">
              <img
                src={featured.image}
                alt={isAr ? featured.titleAr : featured.titleEn}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-[var(--gold-soft)] px-3 py-1 font-semibold text-[var(--gold)]">
                  {isAr ? featured.topicAr : featured.topicEn}
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--muted)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {isAr ? featured.readTimeAr : featured.readTimeEn}
                </span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-[var(--forest)] group-hover:text-[var(--teal)] sm:text-3xl">
                {isAr ? featured.titleAr : featured.titleEn}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {isAr ? featured.excerptAr : featured.excerptEn}
              </p>
              <div className="mt-5 flex items-center justify-between text-xs text-[var(--muted)]">
                <span>{isAr ? featured.dateAr : featured.dateEn}</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--teal)]">
                  {isAr ? "اقرأ المقال" : "Read guide"}
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>

          {/* Rest Grid */}
          {rest.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="h-44 overflow-hidden">
                    <img
                      src={post.image}
                      alt={isAr ? post.titleAr : post.titleEn}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-[var(--forest)]/8 px-2.5 py-0.5 font-semibold text-[var(--forest)]">
                          {isAr ? post.topicAr : post.topicEn}
                        </span>
                        <span className="text-[var(--muted)]">
                          {isAr ? post.readTimeAr : post.readTimeEn}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold leading-snug text-[var(--forest)] group-hover:text-[var(--teal)]">
                        {isAr ? post.titleAr : post.titleEn}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
                        {isAr ? post.excerptAr : post.excerptEn}
                      </p>
                    </div>
                    <p className="mt-4 text-xs text-[var(--muted)]/85">
                      {isAr ? post.dateAr : post.dateEn}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
