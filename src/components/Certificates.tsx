"use client";

import { useState } from "react";
import { certificateImages, certificates } from "@/data/certificates";
import media from "@/data/media.generated.json";
import Image from "next/image";

type MediaItem = { id: string; src?: string };
const certItems: MediaItem[] = (media.groups as { certificates?: { items?: MediaItem[] } }).certificates?.items ?? [];
const srcFor = (id: string) => certItems.find((i) => i.id === id)?.src ?? "";

/** Interactive certificate wall: 9 visual cards + full searchable/filterable list. */
export function Certificates() {
  const [q, setQ] = useState("");
  const [onlyImages, setOnlyImages] = useState(false);

  const shown = certificates.filter((c) => {
    const text = `${c.title} ${c.issuer ?? ""}`.toLowerCase();
    const match = q.trim() === "" || text.includes(q.trim().toLowerCase());
    return match && (!onlyImages || Boolean(c.imageId));
  });

  return (
    <div>
      <div className="mb-6 grid gap-3 md:grid-cols-[1fr_auto]">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search credentials…"
          aria-label="Search credentials"
          className="min-h-11 border border-paper/25 bg-transparent px-4 text-paper placeholder:text-muted focus:border-paper focus:outline-none"
        />
        <button
          onClick={() => setOnlyImages((v) => !v)}
          aria-pressed={onlyImages}
          className="meta uppercase min-h-11 border border-paper/25 px-4 text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          {onlyImages ? "All" : "With visuals"}
        </button>
      </div>

      {/* Visual card wall: compact 3-column grid with clamped thumbnails */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {certificateImages.map((c) => (
          <figure key={c.id} className="group overflow-hidden border border-paper/10">
            <div className="relative aspect-[4/3] max-h-[240px] w-full overflow-hidden bg-ink-soft">
              <Image
                src={srcFor(c.id)}
                alt={c.label}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="meta border-t border-paper/10 px-2 py-1.5 uppercase text-muted">{c.label}</figcaption>
          </figure>
        ))}
      </div>

      {/* Full searchable list */}
      <ul className="mt-6 divide-y divide-paper/10 border-y border-paper/10">
        {shown.length === 0 && (
          <li className="py-6 text-sm text-muted">No credentials match “{q}”.</li>
        )}
        {shown.map((c) => (
          <li key={c.title} className="flex items-baseline justify-between gap-3 py-3">
            <div>
              <p className="text-sm text-paper">{c.title}</p>
              {c.issuer && <p className="meta uppercase text-muted">{c.issuer}</p>}
            </div>
            {c.imageId && (
              <a
                href={srcFor(c.imageId)}
                target="_blank"
                rel="noreferrer noopener"
                className="meta shrink-0 uppercase text-muted transition-colors hover:text-signal"
              >
                View ↗
              </a>
            )}
          </li>
        ))}
      </ul>
      <p className="meta mt-3 uppercase text-muted">
        {shown.length} of {certificates.length} credentials
      </p>
    </div>
  );
}
