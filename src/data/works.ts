// Curated work items mapped onto the derivatives in media.generated.json.
// Run `node scripts/build-media.mjs` first; ids must exist in that manifest.

export type WorkCategory = "graphics" | "photography" | "motion";

type MediaItem = {
  id: string;
  width: number;
  height: number;
  src?: string;
  poster?: string;
  video?: string;
  blurDataURL?: string;
  tag?: string;
};

type MediaGroup = { outputDir: string; items: MediaItem[] };

// The generated manifest is plain JSON; imported with an explicit type.
import media from "./media.generated.json";

const groups = media.groups as unknown as Record<string, MediaGroup>;
const byId = (group: string) =>
  new Map((groups[group]?.items ?? []).map((item) => [item.id, item]));

const graphics = byId("graphics");
const photography = byId("photography");
const motion = byId("motion");

export type Work = {
  slug: string;
  title: string;
  year: number;
  category: WorkCategory;
  tags: string[];
  mediaId: string;
  cover: string;
  video?: string;
  aspect: number;
  blurDataURL?: string;
  medium: string;
  award?: string;
};

function makeWork(
  bucket: Map<string, MediaItem>,
  entry: Omit<Work, "cover" | "aspect" | "video" | "blurDataURL">,
): Work {
  const item = bucket.get(entry.mediaId);
  if (!item) throw new Error(`works.ts: media id "${entry.mediaId}" missing from media.generated.json (run the pipeline)`);
  const cover = item.src ?? item.poster ?? "";
  const tags = item.tag && !entry.tags.includes(item.tag) ? [...entry.tags, item.tag] : entry.tags;
  return {
    ...entry,
    tags,
    cover,
    video: item.video,
    aspect: Math.round((item.width / item.height) * 1000) / 1000,
    blurDataURL: item.blurDataURL,
  };
}

const PS = "Photoshop";
const AI = "Illustrator";
const TOPAZ = "Topaz Photo AI";
const VM = "Vector Magic";
const LR = "Lightroom";

export const works: Work[] = [
  // Graphics
  makeWork(graphics, { slug: "ntapzup-identity", title: "Ntapzup Identity", year: 2024, category: "graphics", tags: ["Brand Identity", AI, VM], mediaId: "gfx-ntapzup-logo", medium: "Logo system / vector" }),
  makeWork(graphics, { slug: "beats-groove-mark", title: "The Beats Groove", year: 2023, category: "graphics", tags: ["Logo", PS, AI], mediaId: "gfx-beats-circle", medium: "Badge mark" }),
  makeWork(graphics, { slug: "stpvx-mark", title: "Stpvx242 Mark", year: 2023, category: "graphics", tags: ["Logo", PS, AI], mediaId: "gfx-stpvx-logo", medium: "Personal monogram" }),
  makeWork(graphics, { slug: "iltu-esport", title: "ILTU Esport Crest", year: 2022, category: "graphics", tags: ["Esport", PS, AI], mediaId: "gfx-iltu-esport", medium: "Team crest" }),
  makeWork(graphics, { slug: "porprov-logo", title: "PORPROV VIII Jatim", year: 2023, category: "graphics", tags: ["Event Identity", AI, VM], mediaId: "gfx-porprov-philosophy", medium: "Provincial event logo" }),
  makeWork(graphics, { slug: "mentor-isb", title: "Mentor ISB Rebrand", year: 2025, category: "graphics", tags: ["Institutional", PS, AI], mediaId: "gfx-mentor-isb", medium: "Program identity" }),
  makeWork(graphics, { slug: "akaza-tee", title: "Akaza Tee Mockup", year: 2023, category: "graphics", tags: ["Apparel", PS], mediaId: "gfx-mockup-akaza", medium: "Garment mockup" }),
  makeWork(graphics, { slug: "saitama-tee", title: "Saitama Tee", year: 2023, category: "graphics", tags: ["Apparel", PS], mediaId: "gfx-mockup-saitama", medium: "Garment mockup" }),
  makeWork(graphics, { slug: "kuromi-tee", title: "Kuromi Tee", year: 2023, category: "graphics", tags: ["Apparel", PS], mediaId: "gfx-mockup-kuromi", medium: "Garment mockup" }),
  makeWork(graphics, { slug: "zero-two-tee", title: "Zero Two Back Print", year: 2023, category: "graphics", tags: ["Apparel", PS], mediaId: "gfx-mockup-zero-two", medium: "Garment mockup" }),
  makeWork(graphics, { slug: "shopee-kuromi", title: "Shopee Product Shot", year: 2023, category: "graphics", tags: ["E-commerce", PS, TOPAZ], mediaId: "gfx-product-kuromi", medium: "Product composite" }),
  makeWork(graphics, { slug: "shopee-aetherwing", title: "Aetherwing Listing", year: 2023, category: "graphics", tags: ["E-commerce", PS, TOPAZ], mediaId: "gfx-product-aetherwing", medium: "Product composite" }),
  makeWork(graphics, { slug: "benteng-poster", title: "Benteng Kedung Cowek", year: 2023, category: "graphics", tags: ["Poster", PS, TOPAZ], mediaId: "gfx-poster-benteng", medium: "Heritage poster" }),
  makeWork(graphics, { slug: "bung-tomo-poster", title: "Bung Tomo / Pancasila", year: 2023, category: "graphics", tags: ["Poster", PS], mediaId: "gfx-poster-bung-tomo", medium: "Editorial poster" }),
  makeWork(graphics, { slug: "mangkujiwo-poster", title: "Mangkujiwo Poster", year: 2023, category: "graphics", tags: ["Poster", PS], mediaId: "gfx-poster-mangkujiwo", medium: "Competition poster" }),
  makeWork(graphics, { slug: "dbd-thumbnail", title: "Dead by Daylight Thumbnail", year: 2024, category: "graphics", tags: ["Thumbnail", PS], mediaId: "gfx-dbd-thumbnail", medium: "Video thumbnail" }),
  makeWork(graphics, { slug: "isbonding-carousel", title: "ISBonding Carousel", year: 2024, category: "graphics", tags: ["Social", PS], mediaId: "gfx-isbonding-carousel", medium: "Instagram carousel" }),
  makeWork(graphics, { slug: "yt-banner", title: "YouTube Banner", year: 2023, category: "graphics", tags: ["Channel Art", PS], mediaId: "gfx-yt-banner", medium: "Channel banner" }),

  // Photography: unified collection (raw + Lightroom grades)
  makeWork(photography, { slug: "surabaya-street", title: "Street Light", year: 2024, category: "photography", tags: ["Street", "Sony"], mediaId: "pho-dsc06888", medium: "Photograph" }),
  makeWork(photography, { slug: "evening-frame", title: "Evening Frame", year: 2024, category: "photography", tags: ["Documentary", "Sony"], mediaId: "pho-dsc06945", medium: "Photograph" }),
  makeWork(photography, { slug: "low-light", title: "Low Light", year: 2024, category: "photography", tags: ["Documentary", "Sony"], mediaId: "pho-dsc07059", medium: "Photograph" }),
  makeWork(photography, { slug: "portrait-set-1", title: "Portrait Study I", year: 2024, category: "photography", tags: ["Portrait", "Sony"], mediaId: "pho-dsc07342", medium: "Photograph" }),
  makeWork(photography, { slug: "portrait-set-2", title: "Portrait Study II", year: 2024, category: "photography", tags: ["Portrait", "Sony"], mediaId: "pho-dsc07396", medium: "Photograph" }),
  makeWork(photography, { slug: "portrait-set-3", title: "Portrait Study III", year: 2024, category: "photography", tags: ["Portrait", "Sony"], mediaId: "pho-dsc07401", medium: "Photograph" }),
  makeWork(photography, { slug: "candid-1", title: "Candid", year: 2024, category: "photography", tags: ["Event", "Sony"], mediaId: "pho-dsc07563", medium: "Photograph" }),
  makeWork(photography, { slug: "golden-hour", title: "Golden Hour", year: 2024, category: "photography", tags: ["Landscape", "Sony"], mediaId: "pho-dsc07652", medium: "Photograph" }),
  makeWork(photography, { slug: "architecture", title: "Lines & Concrete", year: 2024, category: "photography", tags: ["Architecture", "Sony"], mediaId: "pho-dsc07653", medium: "Photograph" }),
  makeWork(photography, { slug: "event-wide", title: "Event Wide", year: 2024, category: "photography", tags: ["Event", "Sony"], mediaId: "pho-dsc07741", medium: "Photograph" }),
  makeWork(photography, { slug: "texture", title: "Texture", year: 2024, category: "photography", tags: ["Detail", "Sony"], mediaId: "pho-dsc07832", medium: "Photograph" }),
  makeWork(photography, { slug: "quiet-moment", title: "Quiet Moment", year: 2024, category: "photography", tags: ["Documentary", "Sony"], mediaId: "pho-dsc07875", medium: "Photograph" }),
  makeWork(photography, { slug: "jdr-grade-1", title: "Grade Study I", year: 2024, category: "photography", tags: ["Color Grade", LR], mediaId: "edt-jdr04846", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "jdr-grade-2", title: "Grade Study II", year: 2024, category: "photography", tags: ["Color Grade", LR], mediaId: "edt-jdr04852", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "jdr-grade-3", title: "Grade Study III", year: 2024, category: "photography", tags: ["Color Grade", LR], mediaId: "edt-jdr04865", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "jdr-grade-4", title: "Grade Study IV", year: 2024, category: "photography", tags: ["Color Grade", LR], mediaId: "edt-jdr04873", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "jdr-grade-5", title: "Grade Study V", year: 2024, category: "photography", tags: ["Color Grade", LR], mediaId: "edt-jdr04899", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "jdr-grade-6", title: "Grade Study VI", year: 2024, category: "photography", tags: ["Color Grade", LR], mediaId: "edt-jdr04904", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "event-retouch-1", title: "Event Retouch I", year: 2024, category: "photography", tags: ["Event", LR], mediaId: "edt-dsc8503", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "event-retouch-2", title: "Event Retouch II", year: 2024, category: "photography", tags: ["Event", LR], mediaId: "edt-dsc8511", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "event-retouch-3", title: "Event Retouch III", year: 2024, category: "photography", tags: ["Event", LR], mediaId: "edt-dsc8523", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "event-retouch-4", title: "Event Retouch IV", year: 2024, category: "photography", tags: ["Event", LR], mediaId: "edt-dsc8529", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "festival-1", title: "Festival Frame I", year: 2025, category: "photography", tags: ["Festival", LR], mediaId: "edt-dsc8622", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "festival-2", title: "Festival Frame II", year: 2025, category: "photography", tags: ["Festival", LR], mediaId: "edt-dsc8633", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "festival-3", title: "Festival Frame III", year: 2025, category: "photography", tags: ["Festival", LR], mediaId: "edt-dsc8649", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "studio-1", title: "Studio I", year: 2025, category: "photography", tags: ["Studio", LR, PS], mediaId: "edt-dsc8657", medium: "Studio edit" }),
  makeWork(photography, { slug: "studio-2", title: "Studio II", year: 2025, category: "photography", tags: ["Studio", LR, PS], mediaId: "edt-dsc8662", medium: "Studio edit" }),
  makeWork(photography, { slug: "studio-3", title: "Studio III", year: 2025, category: "photography", tags: ["Studio", LR, PS], mediaId: "edt-dsc8671", medium: "Studio edit" }),
  makeWork(photography, { slug: "studio-4", title: "Studio IV", year: 2025, category: "photography", tags: ["Studio", LR, PS], mediaId: "edt-dsc8679", medium: "Studio edit" }),
  makeWork(photography, { slug: "portrait-final", title: "Portrait Final", year: 2025, category: "photography", tags: ["Portrait", LR, PS], mediaId: "edt-dsc8844", medium: "Studio edit" }),
  makeWork(photography, { slug: "nature-1", title: "Jatim Park I", year: 2024, category: "photography", tags: ["Nature", LR], mediaId: "edt-nature-1", medium: "Lightroom grade" }),
  makeWork(photography, { slug: "nature-2", title: "Jatim Park II", year: 2024, category: "photography", tags: ["Nature", LR], mediaId: "edt-nature-2", medium: "Lightroom grade" }),

  // Motion
  makeWork(motion, { slug: "ads-1", title: "Commercial Spot", year: 2024, category: "motion", tags: ["Commercial", "Premiere Pro"], mediaId: "mot-ads-1", medium: "Short-form video" }),
  makeWork(motion, { slug: "matcha-stop-motion", title: "Matcha Stop Motion", year: 2024, category: "motion", tags: ["Stop Motion", "Premiere Pro"], mediaId: "mot-matcha-stop-motion", medium: "Stop motion" }),
  makeWork(motion, { slug: "minecraft-animation", title: "Minecraft Machinima", year: 2023, category: "motion", tags: ["Animation", "Mine-imator"], mediaId: "mot-minecraft-animation", medium: "Machinima" }),
  makeWork(motion, { slug: "minecraft-tiktok", title: "TikTok Edit", year: 2024, category: "motion", tags: ["Short Form", "Premiere Pro"], mediaId: "mot-minecraft-tiktok", medium: "Vertical edit" }),
  makeWork(motion, { slug: "food-ad", title: "Selling Day Food Ad", year: 2024, category: "motion", tags: ["Commercial", "Premiere Pro"], mediaId: "mot-food-ad", medium: "Food commercial" }),
  makeWork(motion, { slug: "renang-ad", title: "Swim Ad", year: 2024, category: "motion", tags: ["Commercial", "After Effects"], mediaId: "mot-renang-ad", medium: "Sport spot" }),
  makeWork(motion, { slug: "backrooms-2", title: "Backrooms, Part II", year: 2023, category: "motion", tags: ["Narrative", "After Effects"], mediaId: "mot-backrooms-2", medium: "Horror short" }),
  makeWork(motion, { slug: "motion-graphic", title: "Motion Graphic", year: 2024, category: "motion", tags: ["Motion Graphics", "After Effects"], mediaId: "mot-motion-graphic", medium: "Kinetic type" }),
];

export const categories: { id: WorkCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "photography", label: "Photography" },
  { id: "graphics", label: "Graphics" },
];

export const motionWorks = works.filter((w) => w.category === "motion");

/** The Dean's Cup entry carries a real award badge in the gallery. */
export const awardWork = {
  title: "La Reina",
  award: "2nd Place — Dean's Cup Photography Competition (SIFT)",
  mediaId: "hero-award",
  cover: "/hero/hero-award.webp",
} as const;
