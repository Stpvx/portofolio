"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";

type Viewport = "desktop" | "mobile";

/**
 * Live iframe stage with a viewport switcher. Some hosts send
 * X-Frame-Options / CSP frame-ancestors and refuse embedding, so after a
 * grace period we surface a fallback notice with the external link.
 */
function LiveFrame({ project, viewport }: { project: Project; viewport: Viewport }) {
  const frameKey = `${project.slug}-${viewport}`;
  // One state object keyed by the frame identity: swapping project/viewport
  // resets it during render (no setState in the effect body).
  const [frame, setFrame] = useState({ key: frameKey, loaded: false, blocked: false });
  if (frame.key !== frameKey) setFrame({ key: frameKey, loaded: false, blocked: false });
  const { loaded, blocked } = frame;
  const loadedRef = useRef(false);

  useEffect(() => {
    loadedRef.current = false;
    const timeout = window.setTimeout(() => {
      // Read the ref, not the stale closure value, so a frame that did load
      // is never replaced by the fallback notice.
      if (!loadedRef.current) setFrame((f) => (f.key === frameKey ? { ...f, blocked: true } : f));
    }, 7000);
    return () => window.clearTimeout(timeout);
  }, [frameKey]);

  return (
    <div className="relative h-full w-full">
      {!loaded && !blocked && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-ink-soft">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin border border-paper/20 border-t-signal" aria-hidden="true" />
            <p className="meta uppercase text-muted">Loading {project.name}</p>
          </div>
        </div>
      )}

      {/* The frame stays mounted so a slow-but-allowed host is never torn down. */}
      <iframe
        key={frameKey}
        src={project.url}
        title={`${project.name} live preview`}
        onLoad={() => {
          loadedRef.current = true;
          setFrame((f) => (f.key === frameKey ? { ...f, loaded: true, blocked: false } : f));
        }}
        loading="lazy"
        className="block h-full w-full border-0 bg-white"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        referrerPolicy="no-referrer"
      />

      {blocked && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-ink-soft px-6 text-center">
          <div className="max-w-sm">
            <p className="font-display text-xl uppercase text-paper">{project.name} restricts embedding</p>
            <p className="mt-2 text-sm text-muted">
              The host blocks iframe previews. Open the live site in a new tab to explore it fully.
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              className="meta uppercase mt-4 inline-flex min-h-11 items-center justify-center bg-signal px-4 text-ink"
            >
              Open Live Site ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectStage({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const project = projects[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr] lg:items-start">
      {/* Left: tabs + copy */}
      <div className="order-2 lg:order-1">
        <div className="flex flex-col gap-1 border-t border-paper/10">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`group flex items-baseline justify-between gap-3 border-b border-paper/10 py-4 text-left transition-colors ${
                i === active ? "text-paper" : "text-muted hover:text-paper"
              }`}
            >
              <span className="flex items-baseline gap-3">
                <span className="meta">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl uppercase leading-none md:text-3xl">{p.name}</span>
              </span>
              <span className={`meta uppercase ${i === active ? "text-signal" : ""}`}>{p.kind}</span>
            </button>
          ))}
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap gap-2">
            {project.award && (
              <span className="meta uppercase bg-signal px-2 py-1 text-ink">{project.award}</span>
            )}
            {project.team && (
              <span className="meta uppercase border border-paper/25 px-2 py-1 text-paper">{project.team}</span>
            )}
            {project.role && (
              <span className="meta uppercase border border-paper/25 px-2 py-1 text-muted">{project.role}</span>
            )}
          </div>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-paper/90">{project.summary}</p>
          {project.detail && <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{project.detail}</p>}
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 meta uppercase text-muted">
            {project.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer noopener"
            className="meta uppercase mt-5 inline-flex min-h-11 items-center bg-paper px-5 text-ink transition-colors hover:bg-signal"
          >
            Open Live Site ↗
          </a>
        </div>
      </div>

      {/* Right: the live frame */}
      <div className="order-1 lg:order-2">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal/80" />
            <span className="meta ml-2 truncate uppercase text-muted">{project.url.replace(/^https?:\/\//, "")}</span>
          </div>
          <div className="flex shrink-0 border border-paper/20">
            {(["desktop", "mobile"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setViewport(v)}
                aria-pressed={viewport === v}
                className={`meta uppercase min-h-9 px-3 transition-colors ${
                  viewport === v ? "bg-paper text-ink" : "text-muted hover:text-paper"
                }`}
              >
                {v === "desktop" ? "Desktop" : "Mobile"}
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden border border-paper/15 bg-ink-soft">
          <div
            className={`mx-auto transition-[max-width] duration-500 ${
              viewport === "mobile" ? "max-w-[390px] py-3" : "max-w-none"
            }`}
          >
            <div className={viewport === "mobile" ? "aspect-[9/16] border border-paper/15" : "aspect-[16/10]"}>
              <LiveFrame project={project} viewport={viewport} />
            </div>
          </div>
        </div>
        <p className="meta mt-2 uppercase text-muted">
          {viewport === "mobile" ? "390 × 844 preview" : "Desktop preview"} · live embed
        </p>
      </div>
    </div>
  );
}
