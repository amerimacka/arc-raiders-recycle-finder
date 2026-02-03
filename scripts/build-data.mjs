import fs from "fs";
import path from "path";

/*
 * This script merges all individual item files from a RaidTheory dataset into a
 * single JSON array. The RaidTheory data repository stores each item as
 * its own file under `data/raidtheory/items`. To keep our app fast and
 * portable, we preprocess that raw folder into one combined file that
 * the frontend can read at build time.
 *
 * To run the script, execute:
 *
 *    node scripts/build-data.mjs
 *
 * It will read every `.json` file from `data/raidtheory/items` and output
 * a single file to `src/data/items.json`. Missing fields are normalised
 * to sane defaults and the image property is rewritten to point at a
 * local file under `/images/items/`, resolved by item id and any
 * `imageFilename` hint from the source data. Missing images fall back
 * to `/images/items/placeholder.png`. If your
 * dataset doesn’t include every language, the `name` and `description`
 * objects will still be preserved so you can implement a language
 * switcher later.
 */

const itemsDir = path.join(process.cwd(), "data", "raidtheory", "items");
const outFile = path.join(process.cwd(), "src", "data", "items.json");
const imagesDir = path.join(process.cwd(), "public", "images", "items");
const missingImagesFile = path.join(process.cwd(), "missing-images.txt");

const supportedImageExtensions = [".png", ".webp", ".jpg", ".jpeg"];

function extractFilename(imageFilename) {
  if (!imageFilename) return null;
  try {
    const url = new URL(imageFilename);
    return path.basename(url.pathname);
  } catch (err) {
    return path.basename(imageFilename);
  }
}

function resolveImagePath(raw) {
  const tried = new Set();
  const candidates = [];

  for (const ext of supportedImageExtensions) {
    candidates.push(`${raw.id}${ext}`);
  }

  const fromData = extractFilename(raw.imageFilename);
  if (fromData) {
    candidates.push(fromData);
    const base = path.basename(fromData, path.extname(fromData));
    for (const ext of supportedImageExtensions) {
      candidates.push(`${base}${ext}`);
    }
  }

  for (const filename of candidates) {
    if (tried.has(filename)) continue;
    tried.add(filename);
    const filePath = path.join(imagesDir, filename);
    if (fs.existsSync(filePath)) {
      return { image: `/images/items/${filename}`, found: true };
    }
  }

  return { image: "/images/items/placeholder.png", found: false };
}

function normaliseItem(raw, missingImages) {
  const { image, found } = resolveImagePath(raw);
  if (!found) {
    missingImages.push(raw.id);
  }
  return {
    id: raw.id,
    name: raw.name || {},
    description: raw.description || {},
    type: raw.type || null,
    rarity: raw.rarity || null,
    value: raw.value || null,
    weightKg: raw.weightKg || null,
    stackSize: raw.stackSize || null,
    recyclesInto: raw.recyclesInto || {},
    salvagesInto: raw.salvagesInto || {},
    // Use local images if available; fall back to placeholder
    image,
    updatedAt: raw.updatedAt || null
  };
}

function build() {
  if (!fs.existsSync(itemsDir)) {
    console.error(`The directory ${itemsDir} does not exist. Please copy your RaidTheory item files there before running this script.`);
    process.exit(1);
  }
  const files = fs.readdirSync(itemsDir).filter((f) => f.endsWith('.json'));
  const merged = [];
  const missingImages = [];
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(itemsDir, file), 'utf8'));
    const item = normaliseItem(data, missingImages);
    merged.push(item);
  }
  merged.sort((a, b) => (a.id < b.id ? -1 : 1));
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(merged, null, 2));
  const uniqueMissing = [...new Set(missingImages)].sort();
  fs.writeFileSync(missingImagesFile, uniqueMissing.join("\n"));
  console.log(`Written ${merged.length} items to ${outFile}`);
  console.log(`Missing images: ${uniqueMissing.length} (see ${missingImagesFile})`);
}

build();
