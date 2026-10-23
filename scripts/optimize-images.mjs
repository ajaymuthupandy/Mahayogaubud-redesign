// Re-encodes public/images in place so the deployment stays small.
// next/image still serves resized WebP to visitors; this only shrinks the source files.
// Safe to re-run: files already at or under the target are left as they are.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");
const MAX_WIDTH = 2560;
const JPEG = { quality: 78, mozjpeg: true, progressive: true };

const walk = async (d) =>
  (await Promise.all((await readdir(d, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)])))).flat();

let before = 0, after = 0;
for (const file of await walk(dir)) {
  const input = await readFile(file);
  before += input.length;
  const img = sharp(input).rotate();
  const { width = 0 } = await img.metadata();
  const resized = width > MAX_WIDTH ? img.resize({ width: MAX_WIDTH }) : img;
  const output = /\.png$/i.test(file)
    ? await resized.png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer()
    : await resized.jpeg(JPEG).toBuffer();
  const keep = output.length < input.length ? output : input;
  if (keep === output) await writeFile(file, output);
  after += keep.length;
}
const mb = (n) => (n / 1048576).toFixed(1) + " MB";
console.log(`public/images: ${mb(before)} -> ${mb(after)}`);
