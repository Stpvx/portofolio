"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Work } from "@/data/works";
import TiltCard from "./TiltCard";

/**
 * Controlled motion reel. Compact fixed-height cards (never full-viewport
 * 9:16 stretches), 3D tilt, a play badge, and a click-to-expand modal player.
 * Inline previews only play while in view, muted, so mobile never decodes
 * offscreen frames.
 */
function MotionCard({ work, onOpen }: { work: Work; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, []);

  return (
    <TiltCard max={6} className="min-w-0">
      <button
        onClick={onOpen}
        className="block w-full overflow-hidden border border-paper/10 bg-ink-soft text-left transition-colors hover:border-signal/60 focus-visible:border-signal focus-visible:outline-none"
        aria-label={`Play ${work.title}`}
      >
        <div className="relative aspect-[9/16] max-h-[340px] w-full md:max-h-[400px]">
          {work.video ? (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              poster={work.cover}
              src={work.video}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
            />
          ) : (
            <span className="block h-full w-full bg-ink-soft" />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <span className="meta absolute left-2 top-2 border border-signal/60 bg-ink/70 px-2 py-1 uppercase text-signal backdrop-blur-sm">
            Play
          </span>
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/40 bg-ink/50 text-paper backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
          >
            ▶
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-paper/10 px-3 py-2">
          <span className="meta truncate uppercase text-paper">{work.title}</span>
          <span className="meta shrink-0 uppercase text-muted">{work.year}</span>
        </div>
      </button>
    </TiltCard>
  );
}

function MotionModal({ work, onClose }: { work: Work; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-2 flex items-center justify-between gap-4">
          <span className="meta uppercase text-paper">
            {work.title} <span className="text-muted">· {work.year}</span>
          </span>
          <button
            ref={closeRef}
            onClick={onClose}
            className="meta min-h-11 border border-paper/25 px-4 uppercase text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            Close
          </button>
        </div>
        <div className="overflow-hidden border border-paper/15 bg-black">
          {work.video ? (
            <video
              className="mx-auto max-h-[78vh] w-auto max-w-full"
              poster={work.cover}
              src={work.video}
              controls
              autoPlay
              playsInline
              aria-label={work.title}
            />
          ) : (
            <p className="p-8 text-sm text-muted">No video available for this piece.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function MotionStrip({ works }: { works: Work[] }) {
  const [active, setActive] = useState<Work | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {works.map((w) => (
          <MotionCard key={w.slug} work={w} onOpen={() => setActive(w)} />
        ))}
      </div>
      {active && <MotionModal work={active} onClose={close} />}
    </>
  );
}
