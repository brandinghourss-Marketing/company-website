// Makes small WebP copies of the images the pages show, next to the originals (PageSpeed "Improve image delivery").
// The originals stay: JSON-LD, Open Graph and older links still point at them.
//   node scripts/optimize-images.mjs
// Output names: <name>-<width>.webp, e.g. public/assets/portfolio/ikiriya-480.webp.
// Components pick them with src/lib/img.js. Re-run after adding or replacing an image in these folders.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const jobs = [
  // header and footer logo: shown at 168 x 50 css px
  { files: ["public/assets/brand/logo-bh-light.png"], widths: [336] },
  // work rail and portfolio cards: 250 to 580 css px wide
  { dir: "public/assets/portfolio", widths: [480, 960] },
  // tool logos: 30 css px high, about 120 to 180 px wide
  { dir: "public/assets/tools", widths: [360], skip: /\.svg$/ },
  // hand pictures: up to 420 css px wide
  { files: ["public/assets/hands/hand-spark.jpg", "public/assets/hands/hand-reach-cta.jpg", "public/assets/hands/hand-hold-card.jpg"], widths: [800] },
];

const isSource = (f) => /\.(jpe?g|png|webp)$/i.test(f) && !/-\d+\.webp$/.test(f);

for (const job of jobs) {
  const files = job.files || fs.readdirSync(job.dir).map((f) => path.join(job.dir, f));
  for (const file of files) {
    if (!isSource(file) || job.skip?.test(file)) continue;
    const meta = await sharp(file).metadata();
    for (const w of job.widths) {
      const width = Math.min(w, meta.width);
      const out = file.replace(/\.(jpe?g|png|webp)$/i, `-${w}.webp`);
      await sharp(file).resize({ width }).webp({ quality: 78, effort: 6, alphaQuality: 90 }).toFile(out);
      console.log(`${out}  ${fs.statSync(file).size} -> ${fs.statSync(out).size} bytes`);
    }
  }
}
