// Makes the WebP versions of the site images, at several widths, for the srcset attribute of the <img> tags, and the
// manifest that lists them (src/data/responsiveImages.json). Run again with "npm run images" after adding an image.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = "public";
const MANIFEST = "src/data/responsiveImages.json";
// The versions made by this script, left out of the images to convert
const VERSION_PATTERN = /-\d+w\.webp$/;

// Widths of the versions of each group of images, for screens from 1x to 2x (and 3x for the small ones).
// keepOriginalSize: the image is also shown at its own size, in the enlarged view.
const GROUPS = [
  // Blog images, at most 600 px wide. GIFs stay as they are: as animated WebP files, they were heavier.
  { pattern: "blog/**/*.{png,jpg,jpeg}", widths: [480, 800, 1200], keepOriginalSize: true },
  // Project screenshots, at most 450 px wide in the cards
  { pattern: "projects/*.webp", widths: [800, 1200], keepOriginalSize: true },
  // Profile picture, 64 px wide on mobile and 105 px from md
  { pattern: "profile-picture.jpg", widths: [128, 220] },
  // Certification badges, 80 px wide (384 px for the landscape ones)
  { pattern: "certifications/*.png", widths: [160, 320, 800] },
  // Logos of the companies, schools and certification organizations, at most 160 px wide
  { pattern: "{company-logos,school-logos,certifications/organizations}/*.{png,jpg,jpeg}", widths: [160, 320] }
];

const toUrl = (file) => `/${path.relative(PUBLIC_DIR, file).replaceAll("\\", "/")}`;

const manifest = {};
for (const { pattern, widths, keepOriginalSize = false } of GROUPS) {
  const files = fs.globSync(`${PUBLIC_DIR}/${pattern}`).filter((file) => !VERSION_PATTERN.test(file));
  for (const file of files.toSorted((a, b) => a.localeCompare(b))) {
    const { width } = await sharp(file).metadata();
    // No version within 10 % of the original width: the original size is used instead
    const sizes = new Set([
      ...widths.filter((w) => w < width * 0.9),
      ...(keepOriginalSize || widths.some((w) => w >= width * 0.9) ? [width] : [])
    ]);
    const base = file.slice(0, -path.extname(file).length);
    const versions = [];
    for (const size of sizes) {
      // A WebP image at its own size is used as it is
      if (size === width && file.endsWith(".webp")) {
        versions.push({ src: toUrl(file), width });
        continue;
      }
      const output = `${base}-${size}w.webp`;
      await sharp(file).resize({ width: size }).webp({ quality: 82, effort: 6 }).toFile(output);
      versions.push({ src: toUrl(output), width: size });
    }
    manifest[toUrl(file)] = versions;
    console.log("%s → %s", toUrl(file), versions.map((version) => `${version.width}w`).join(", "));
  }
}

fs.writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
