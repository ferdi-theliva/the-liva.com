// Instagram gönderilerini Behold JSON feed'inden indirir.
// Kullanım:  node tools/instagram.mjs   (ardından node tools/build.mjs)
// Görseller assets/img/instagram/ altına kaydedilir, liste content/instagram.json dosyasına yazılır.
// Böylece site Instagram'a veya Behold'a ziyaretçi başına istek atmaz; Behold'un aylık
// görüntülenme sınırı yalnızca günde bir indirme kadar kullanılır.

import { writeFileSync, readdirSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FEED, MAX_POSTS } from "../content/instagram.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const IMG_DIR = join(ROOT, "assets/img/instagram");
const DATA = join(ROOT, "content/instagram.json");

if (!FEED) {
  console.log("content/instagram.mjs içinde FEED boş; Instagram gönderileri indirilmedi.");
  process.exit(0);
}

const res = await fetch(FEED);
if (!res.ok) throw new Error(`Feed okunamadı: ${res.status} ${res.statusText}`);
const feed = await res.json();
const posts = (feed.posts || []).slice(0, MAX_POSTS);
if (!posts.length) throw new Error("Feed'de gönderi yok; mevcut liste korunuyor.");

mkdirSync(IMG_DIR, { recursive: true });
const safeId = (id) => String(id).replace(/[^0-9A-Za-z_-]/g, "");
const clean = (s) => String(s || "").replace(/\*\*?/g, "").replace(/\s+/g, " ").trim();
const short = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);

const out = [];
for (const p of posts) {
  const id = safeId(p.id);
  if (!id || !/^https:\/\/www\.instagram\.com\//.test(p.permalink || "")) continue;
  const files = {};
  for (const [size, w] of [["small", 400], ["medium", 700]]) {
    const src = p.sizes?.[size]?.mediaUrl;
    if (!src) continue;
    const file = `${id}-${w}.webp`;
    if (!existsSync(join(IMG_DIR, file))) {
      const r = await fetch(src);
      if (!r.ok) throw new Error(`Görsel indirilemedi (${id}, ${size}): ${r.status}`);
      writeFileSync(join(IMG_DIR, file), Buffer.from(await r.arrayBuffer()));
    }
    files[w] = `/assets/img/instagram/${file}`;
  }
  if (!files[400]) continue;
  out.push({
    id,
    url: p.permalink,
    type: p.mediaType === "VIDEO" ? "video" : p.mediaType === "CAROUSEL_ALBUM" ? "album" : "image",
    date: String(p.timestamp || "").slice(0, 10),
    caption: short(clean(p.prunedCaption ?? p.caption), 160),
    img: files[400],
    img700: files[700] || ""
  });
}

writeFileSync(DATA, JSON.stringify(out, null, 2) + "\n");
// Artık listede olmayan eski görselleri sil.
const keep = new Set(out.flatMap((p) => [p.img, p.img700]).map((s) => s.split("/").pop()));
for (const f of readdirSync(IMG_DIR)) if (f.endsWith(".webp") && !keep.has(f)) rmSync(join(IMG_DIR, f));
console.log(`${out.length} Instagram gönderisi kaydedildi.`);
