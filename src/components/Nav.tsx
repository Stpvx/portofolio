"use client";

import { useEffect, useRef, useState } from "react";

/** Live Surabaya clock (WIB, UTC+7). */
export function useLocalClock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      // Convert to UTC+7 without locale surprises.
      const wib = new Date(d.getTime() + (d.getTimezoneOffset() + 420) * 60_000);
      const hh = String(wib.getHours()).padStart(2, "0");
      const mm = String(wib.getMinutes()).padStart(2, "0");
      const ss = String(wib.getSeconds()).padStart(2, "0");
      setNow(`${hh}:${mm}:${ss}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

const SECTIONS = [
  { id: "web-projects", index: "01", label: "Web Projects" },
  { id: "work", index: "02", label: "Selected Work" },
  { id: "motion", index: "03", label: "Motion Reel" },
  { id: "experience", index: "04", label: "Experience" },
  { id: "credentials", index: "05", label: "Credentials" },
  { id: "contact", index: "06", label: "Contact" },
];

export function Nav() {
  const clock = useLocalClock();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolledPast, setScrolledPast] = useState(false);
  const lastY = useRef(0);

  // Auto-hide the desktop bar on scroll down, reveal on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledPast(y > window.innerHeight * 0.4);
      setHidden(y > lastY.current && y > 240);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the index drawer is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Desktop top bar */}
      <header
        className={`fixed inset-x-0 top-0 z-40 hidden border-b border-white/10 bg-[#050507]/85 backdrop-blur-md transition-transform duration-500 md:block ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-8 py-4">
          <a href="#top" className="meta uppercase text-paper transition-colors hover:text-signal">
            Stephen Jonathan Onggowarsito
          </a>
          <div className="flex items-center gap-6">
            <span className="meta uppercase text-muted">
              Surabaya <span className="text-paper tabular-nums">{clock}</span> WIB
            </span>
            <button
              onClick={() => setOpen(true)}
              className="meta uppercase border border-paper/25 px-4 py-2 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              Index
            </button>
          </div>
        </div>
      </header>

      {/* Mobile floating bottom pill */}
      <nav className="fixed inset-x-0 bottom-0 z-[50] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-1 border border-paper/20 bg-ink/85 px-2 py-2 backdrop-blur-md">
          <a href="#web-projects" className="meta uppercase flex min-h-11 flex-1 items-center justify-center text-paper">
            Work
          </a>
          <a href="#experience" className="meta uppercase flex min-h-11 flex-1 items-center justify-center text-paper">
            About
          </a>
          <a href="#contact" className="meta uppercase flex min-h-11 flex-1 items-center justify-center bg-signal text-ink">
            Contact
          </a>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open index"
            className="meta uppercase flex min-h-11 min-w-11 items-center justify-center text-paper"
          >
            Index
          </button>
        </div>
      </nav>

      {/* Full-screen index drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-ink transition-[opacity,visibility] duration-500 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col px-6 py-6 md:px-12 md:py-10">
          <div className="flex items-center justify-between">
            <span className="meta uppercase text-muted">
              {scrolledPast ? "Surabaya, ID" : "Index"}
            </span>
            <button
              onClick={() => setOpen(false)}
              className="meta uppercase min-h-11 min-w-11 border border-paper/25 px-4 text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              Close
            </button>
          </div>
          <nav className="mt-14 flex flex-1 flex-col justify-center gap-1 md:mt-0">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                className="group flex items-baseline gap-4 py-1 text-left md:gap-8 md:py-2"
              >
                <span className="meta text-muted">{s.index}</span>
                <span className="display text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.95] text-paper transition-colors group-hover:text-signal">
                  {s.label}
                </span>
              </button>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 meta uppercase text-muted">
            <a href="mailto:stephjonathan02@gmail.com" className="hover:text-paper">
              stephjonathan02@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/stephen-jonathan-onggowarsito-4a64a838a"
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-paper"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
