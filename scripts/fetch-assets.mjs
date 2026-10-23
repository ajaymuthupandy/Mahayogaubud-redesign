// Downloads the original mahayogaubud.com assets into public/images.
// Run `npm run optimize` afterwards to shrink them for deployment.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const up = "https://mahayogaubud.com/wp-content/uploads";
const pg = `${up}/photo-gallery/imported_from_media_libray`;

const gallery = [
  ...["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"].map((n) => `${n}_Bedroom`),
  "01_Lobby-1", "02_Room-1", "03_Room", "04_Room", "05_Room",
  "06_Bathtube", "07_Bathtube",
  "09_Decoration", "10_Decoration", "11_Decoration",
  ...["11", "12", "13", "14", "15", "16", "17", "18"].map((n) => `${n}_Bathroom`),
  "12_Service", "13_Service", "14_Service", "15_Service", "16_Service",
  "19_Living", "20_Living", "21_Living", "22_Living-1", "23_Living", "24_Living", "25_Living", "26_Living",
  "27_Pool", "28_Pool", "29_Pool", "30_Pool",
];

const files = [
  ["brand/logo-gold.png", `${up}/2023/12/cropped-cropped-cropped-cropped-Logo_Mahayoga_Ubud-removebg-preview.png`],
  ["brand/logo-white.png", `${up}/2024/01/cropped-Desain-tanpa-judul-2.png`],
  ["hero/01_Lobby.jpg", `${up}/2024/03/01_Lobby.jpg`],
  ["hero/22_Living.jpg", `${up}/2024/03/22_Living.jpg`],
  ["hero/07_Bedroom.jpg", `${up}/2024/03/07_Bedroom.jpg`],
  ["hero/08_Resto-Counter.jpg", `${up}/2024/03/08_Resto-Counter.jpg`],
  ["hero/02_Room-1.jpg", `${up}/2024/03/02_Room-1.jpg`],
  ["villa/premier.jpg", `${up}/2024/01/29_Pool-scaled.jpg`],
  ["villa/royal.jpg", `${up}/2024/01/2_Bedroom-scaled.jpg`],
  ["villa/family.jpg", `${up}/2024/01/5_Bedroom-scaled.jpg`],
  ["resto/table.jpg", `${up}/2024/03/06_Restoran-Table.jpg`],
  ["resto/oriental-breakfast.jpg", `${up}/2024/03/12_Oriental-Breakfast.jpg`],
  ["resto/american-breakfast.jpg", `${up}/2024/03/09_American-Breakfast.jpg`],
  ["resto/counter.jpg", `${up}/2024/03/08_Resto-Counter.jpg`],
  ...gallery.map((g) => [`gallery/${g}.jpg`, `${pg}/${g}.jpg`]),
];


let saved = 0;
let failed = 0;
await Promise.all(
  files.map(async ([out, url]) => {
    const dest = join(root, "public/images", out);
    await mkdir(dirname(dest), { recursive: true });
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 1000) throw new Error(`only ${buf.length} bytes`);
      await writeFile(dest, buf);
      saved++;
      console.log("ok  ", out, (buf.length / 1024).toFixed(0) + "kB");
    } catch (e) {
      failed++;
      console.error("FAIL", out, url, e.message);
    }
  }),
);

console.log(`\n${saved} saved, ${failed} failed`);
process.exit(failed ? 1 : 0);
