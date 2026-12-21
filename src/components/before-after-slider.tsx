"use client";

import React, { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import type { BeforeAfterCase } from "@/lib/clinic-data";
import { useApp } from "@/components/providers/app-provider";

export function BeforeAfterSlider({
  item,
  priority = false,
}: {
  item: BeforeAfterCase;
  priority?: boolean;
}) {
  const { isAr } = useApp();
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(10);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(90);
    }
  };

  return (
    <div className="w-full" dir="ltr">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={
          isAr
            ? `مقارنة قبل وبعد: ${item.titleAr}`
            : `Before and after comparison: ${item.titleEn}`
        }
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="group relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[#1b2e2d] shadow-md focus-visible:outline-2"
      >
        {/* After Layer (Right base) */}
        <img
          src={item.afterImage}
          alt={isAr ? `${item.titleAr} — بعد` : `${item.titleEn} — After`}
          loading={priority ? "eager" : "lazy"}
          draggable={false}
          style={{ filter: item.afterFilter }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Before Layer (Left clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={isAr ? `${item.titleAr} — قبل` : `${item.titleEn} — Before`}
            loading={priority ? "eager" : "lazy"}
            draggable={false}
            style={{ filter: item.beforeFilter }}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
          {isAr ? "قبل" : "Before"}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[var(--forest)]/85 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
          {isAr ? "بعد" : "After"}
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[var(--teal)] text-white shadow-lg transition-transform duration-150 group-hover:scale-105">
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
