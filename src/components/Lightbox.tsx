"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Work } from "@/data/works";

type Props = {
  items: Work[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

/**
 * Full-screen lightbox. Arrow keys on desktop, horizontal swipe on touch.
 */
export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const open = index !== null;
  const touchX = useRef<number | null>(null);
  const [dragX, setDragX] = useState(0);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      const next = (index + dir + items.length) % items.length;
      onIndex(next);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, onClose, step]);

  if (!open || index === null) return null;
  const item = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[80] flex flex-col bg-ink/97 backdrop-blur-sm"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setDragX(0);
      }}
      onTouchMove={(e) => {
        if (touchX.current === null) return;
        setDragX(e.touches[0].clientX - touchX.current);
      }}
      onTouchEnd={() => {
        if (dragX < -60) step(1);
        if (dragX > 60) step(-1);
        touchX.current = null;
        setDragX(0);
      }}
    >
      <div className="flex items-center justify-between px-4 py-4 md:px-8">
        <div className="min-w-0">
          <p className="meta uppercase text-muted">
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} · {item.medium}
          </p>
          <h3 className="truncate font-display text-xl uppercase tracking-tight text-paper md:text-2xl">
            {item.title}
          </h3>
        </div>
        <button
          onClick={onClose}
          className="meta uppercase min-h-11 min-w-11 shrink-0 border border-paper/25 px-4 text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          Close
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 pb-2 md:px-10">
        <div
          className="relative h-full w-full transition-transform duration-200"
          style={{ transform: `translateX(${dragX * 0.4}px)` }}
        >
          <Image
            src={item.cover}
            alt={item.title}
            fill
            sizes="100vw"
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 md:px-8">
        <button
          onClick={() => step(-1)}
          className="meta uppercase min-h-11 flex-1 border border-paper/25 px-4 text-paper transition-colors hover:bg-paper hover:text-ink md:flex-none"
        >
          ← Prev
        </button>
        <div className="hidden flex-wrap justify-center gap-2 md:flex">
          {item.tags.map((t) => (
            <span key={t} className="meta uppercase border border-paper/15 px-2 py-1 text-muted">
              {t}
            </span>
          ))}
        </div>
        <button
          onClick={() => step(1)}
          className="meta uppercase min-h-11 flex-1 border border-paper/25 px-4 text-paper transition-colors hover:bg-paper hover:text-ink md:flex-none"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
