// Runs after `next build`. Writes the image sizes that lib/image-loader.ts asks for,
// then fails the build if any page refers to a copy that does not exist.
import { copyFile, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const out = "out";
const media = join(out, "_next/static/media");
const widths = [96, 176, 320, 640, 828, 1080, 1600];

const originals = (await readdir(media)).filter((f) => f.endsWith(".webp") && !/\.w\d+\.webp$/.test(f));
for (const file of originals) {
  const source = join(media, file);
  const { width: full } = await sharp(source).metadata();
  const { size } = await stat(source);
  await Promise.all(
    widths.map(async (width) => {
      const target = join(media, file.replace(/\.webp$/, `.w${width}.webp`));
      const resized = width < full ? await sharp(source).resize({ width }).webp({ quality: 78 }).toBuffer() : null;
      if (resized && resized.length < size) await writeFile(target, resized);
      else await copyFile(source, target);
    }),
  );
}

const files = (await readdir(out, { recursive: true })).filter((f) => f.endsWith(".html"));
const missing = new Set();
let used = 0;
const written = new Set(await readdir(media));
for (const file of files) {
  const html = await readFile(join(out, file), "utf8");
  for (const [, name] of html.matchAll(/\/_next\/static\/media\/([^"'\s\\]+?\.w\d+\.webp)/g)) {
    used += 1;
    if (!written.has(decodeURIComponent(name))) missing.add(name);
  }
}
if (missing.size) {
  console.error(`Missing resized images:\n${[...missing].join("\n")}`);
  process.exit(1);
}
console.log(`Resized ${originals.length} images to ${widths.length} widths; ${used} references checked.`);
