"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Work, WorkCategory } from "@/data/works";
import { categories } from "@/data/works";
import { Lightbox } from "./Lightbox";

/** Gallery items are the visual works, motion lives in its own strip. */
export function Gallery({ works, award }: { works: Work[]; award?: { title: string; award: string; cover: string } }) {
  const [filter, setFilter] = useState<WorkCategory | "all">("all");
  const [index, setIndex] = useState<number | null>(null);

  const items = useMemo(
    () => works.filter((w) => w.category !== "motion" && (filter === "all" || w.category === filter)),
    [works, filter],
  );

  return (
    <div>
      <div className="sticky top-[57px] z-30 -mx-5 mb-6 flex gap-2 overflow-x-auto border-b border-paper/10 bg-ink/90 px-5 py-3 backdrop-blur md:-mx-8 md:top-[61px] md:px-8">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              setFilter(c.id);
              setIndex(null);
            }}
            aria-pressed={filter === c.id}
            className={`meta uppercase min-h-11 shrink-0 border px-4 transition-colors ${
              filter === c.id
                ? "border-paper bg-paper text-ink"
                : "border-paper/20 text-muted hover:border-paper/60 hover:text-paper"
            }`}
          >
            {c.label}
          </button>
        ))}
        <span className="meta ml-auto hidden items-center text-muted md:flex">
          {String(items.length).padStart(2, "0")} pieces
        </span>
      </div>

      {award && filter !== "graphics" && (
        <figure className="group relative mb-4 overflow-hidden border border-signal/40">
          <div className="relative aspect-[16/10] max-h-[420px] w-full overflow-hidden md:aspect-[21/9]">
            <Image
              src={award.cover}
              alt={award.title}
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          </div>
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-4 md:p-6">
            <div>
              <span className="meta uppercase inline-block bg-signal px-2 py-1 text-ink">{award.award}</span>
              <p className="mt-2 font-display text-lg uppercase text-paper">{award.title}</p>
            </div>
            <span className="meta uppercase text-muted">Photography</span>
          </figcaption>
        </figure>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {items.map((w, i) => (
          <button
            key={w.slug}
            onClick={() => setIndex(i)}
            className="group relative block aspect-[4/5] max-h-[420px] w-full overflow-hidden border border-paper/10 text-left transition-colors hover:border-signal/60 focus-visible:border-signal focus-visible:outline-none"
            aria-label={`Open ${w.title}`}
          >
            <Image
              src={w.cover}
              alt={w.title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              placeholder={w.blurDataURL ? "blur" : "empty"}
              blurDataURL={w.blurDataURL}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="meta uppercase text-signal">{w.medium}</span>
              <span className="font-display text-sm uppercase text-paper">{w.title}</span>
            </div>
            {w.award && (
              <span className="meta uppercase absolute left-2 top-2 bg-signal px-2 py-1 text-ink">{w.award}</span>
            )}
          </button>
        ))}
      </div>

      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </div>
  );
}
