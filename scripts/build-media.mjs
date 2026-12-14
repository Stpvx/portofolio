// Curate & optimize the ASET archive into public/ derivatives.
// Originals stay untouched; output is idempotent and capped by size budgets.
// Usage: node scripts/build-media.mjs [--force] [--only=graphics,photography,...]
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const curate = JSON.parse(readFileSync(path.join(ROOT, "scripts/curate.json"), "utf8"));
const SOURCE = curate.source;
const FORCE = process.argv.includes("--force");
const onlyArg = process.argv.find((a) => a.startsWith("--only="));
const ONLY = onlyArg ? onlyArg.split("=")[1].split(",") : null;

const manifest = { generated: new Date().toISOString(), source: SOURCE, groups: {} };

const kb = (n) => Math.round(n / 1024);
const ensure = (d) => mkdirSync(d, { recursive: true });
const src = (dir, file) => path.join(SOURCE, dir ?? "", file);

async function lqip(buf) {
  const small = await sharp(buf).resize(24, null, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${small.toString("base64")}`;
}

async function processImage(raw, group) {
  // Item overrides win; group-level width/quality are the defaults.
  const { id, file } = raw;
  const width = raw.width ?? group.width;
  const quality = raw.quality ?? group.quality;
  const input = src(group.sourceDir, file);
  if (!existsSync(input)) throw new Error(`missing source: ${input}`);
  const outDir = path.join(PUBLIC, group.outputDir);
  ensure(outDir);
  const out = path.join(outDir, `${id}.webp`);
  const buf = readFileSync(input);
  const meta = await sharp(buf).metadata();
  const transparent = meta.hasAlpha;
  if (transparent) {
    // Keep transparency: PNG, capped width.
    const pngOut = path.join(outDir, `${id}.png`);
    if (FORCE || !existsSync(pngOut)) {
      await sharp(buf).resize({ width, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true }).toFile(pngOut);
    }
    const m = await sharp(pngOut).metadata();
    return { id, file, type: "image", format: "png", src: `/${group.outputDir}/${id}.png`,
      width: m.width, height: m.height, bytes: statSync(pngOut).size, blurDataURL: await lqip(pngOut) };
  }
  if (FORCE || !existsSync(out)) {
    await sharp(buf).rotate().resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(out);
  }
  const m = await sharp(out).metadata();
  return { id, file, type: "image", format: "webp", src: `/${group.outputDir}/${id}.webp`,
    width: m.width, height: m.height, bytes: statSync(out).size, blurDataURL: await lqip(out) };
}

async function processVideo({ id, file, start = 0 }, group) {
  const input = src(group.sourceDir, file);
  if (!existsSync(input)) throw new Error(`missing source: ${input}`);
  const outDir = path.join(PUBLIC, group.outputDir);
  ensure(outDir);
  const poster = path.join(outDir, `${id}-poster.webp`);
  const clip = path.join(outDir, `${id}.mp4`);
  const ss = String(start);
  if (FORCE || !existsSync(poster)) {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", ss, "-i", input, "-frames:v", "1",
      "-vf", `scale=${group.posterWidth}:-2`, poster], { stdio: "inherit" });
  }
  if (FORCE || !existsSync(clip)) {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", ss, "-i", input, "-t", String(group.clipSeconds),
      "-an", "-vf", `scale=${group.clipWidth}:-2,fps=24`, "-c:v", "libx264", "-crf", String(group.crf),
      "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", clip], { stdio: "inherit" });
  }
  const dur = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", clip]).toString().trim();
  const m = await sharp(poster).metadata();
  return { id, file, type: "video", poster: `/${group.outputDir}/${id}-poster.webp`,
    video: `/${group.outputDir}/${id}.mp4`, width: m.width, height: m.height,
    duration: Math.round(parseFloat(dur) * 10) / 10,
    bytes: statSync(clip).size + statSync(poster).size, blurDataURL: await lqip(poster) };
}

for (const [name, group] of Object.entries(curate)) {
  if (name === "source") continue;
  if (ONLY && !ONLY.includes(name)) continue;
  if (!Array.isArray(group.items)) continue;
  const out = [];
  for (const item of group.items) {
    out.push(name === "motion" ? await processVideo(item, group) : await processImage(item, group));
  }
  manifest.groups[name] = { outputDir: group.outputDir, items: out };
  console.log(`${name}: ${out.length} items`);
}

const target = path.join(ROOT, "src/data/media.generated.json");
writeFileSync(target, JSON.stringify(manifest, null, 1) + "\n");

const walkSize = (d) => !existsSync(d) ? 0 : readdirSync(d, { withFileTypes: true })
  .reduce((s, e) => s + (e.isDirectory() ? walkSize(path.join(d, e.name)) : statSync(path.join(d, e.name)).size), 0);
const total = walkSize(PUBLIC);
console.log(`public/ total: ${(total / 1024 / 1024).toFixed(1)} MB (${kb(total)} KB)`);
if (total > 60 * 1024 * 1024) {
  console.error("BUDGET EXCEEDED: public/ is over 60 MB. Lower widths/quality in curate.json.");
  process.exitCode = 1;
}
