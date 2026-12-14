"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fast masked typographic counter (0-100). Bypassed entirely when the OS asks
 * for reduced motion. Resolves once and then unmounts itself.
 */
export function Preloader() {
  const [count, setCount] = useState(0);
  // Reduced motion skips the loader entirely, decided before first paint.
  const [done, setDone] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const started = useRef(false);

  useEffect(() => {
    // Same condition the initial state used; read live so the effect stays dep-free.
    if (started.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    started.current = true;

    const duration = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // Ease out so the last numbers snap by.
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 120);
    };
    raf = requestAnimationFrame(tick);

    // Hard safety net: never trap the page behind the loader.
    const bail = setTimeout(() => setDone(true), 2200);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(bail);
    };
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[90] flex items-end justify-between bg-ink px-5 pb-6 transition-opacity duration-500 md:px-10 ${
        count >= 100 ? "opacity-0" : "opacity-100"
      }`}
    >
      <span className="meta uppercase text-muted">SJO · Portfolio</span>
      <span className="display text-[clamp(4rem,18vw,14rem)] leading-none tabular-nums text-paper">
        {count}
      </span>
    </div>
  );
}
