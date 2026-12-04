"""Ürün ve banner görsellerinin küçük boyutlarını üretir (sayfa hızı / Core Web Vitals).

Kullanım:  python3 tools/kucuk-gorseller.py
Her <n>.webp için yanına <n>-480.webp (kart ve mobil) ve <n>-160.webp (küçük önizleme),
her banner için <ad>-640.webp (mobil) üretir. Kaynak görsel değişirse yeniden çalıştırın,
ardından node tools/build.mjs.
"""
import re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
made = 0

def resize(src: Path, width: int):
    global made
    dst = src.with_name(f"{src.stem}-{width}.webp")
    if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
        return
    im = Image.open(src)
    h = round(im.height * width / im.width)
    im.convert("RGB").resize((width, h), Image.LANCZOS).save(dst, "WEBP", quality=80, method=6)
    made += 1

for f in (ROOT / "assets/img/products").rglob("*.webp"):
    if re.fullmatch(r"\d+", f.stem):
        resize(f, 480)
        resize(f, 160)

for f in (ROOT / "assets/img/banners").rglob("*.webp"):
    if not f.stem.endswith("-640"):
        resize(f, 640)

print(f"{made} küçük görsel üretildi.")
