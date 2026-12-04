"""Ürün görsellerindeki Türkçe yazıları silip başka dilde yeniden yazar.

Ambalaj üzerindeki yazılara dokunulmaz: yalnızca spec dosyalarında verilen
kutuların içi temizlenir. Kullanım: python3 tools/urun-gorselleri/build.py
Gerekli: Pillow (raqm ile), opencv-python-headless, numpy ve FONT_DIR içinde
Montserrat-*.ttf, NotoSansArabic-*.ttf dosyaları.
"""
import os
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont

FONT_DIR = os.environ.get("FONT_DIR", "/tmp/claude-0/fonts")
_font_cache = {}


def font(lang, weight, size):
    fam = "NotoSansArabic" if lang == "ar" else "Montserrat"
    if lang == "ar":
        weight = min(800, weight + 100) if weight < 600 else weight
    key = (fam, weight, size)
    if key not in _font_cache:
        _font_cache[key] = ImageFont.truetype(os.path.join(FONT_DIR, f"{fam}-{weight}.ttf"), size, layout_engine=ImageFont.Layout.RAQM)
    return _font_cache[key]


def hexrgb(c):
    c = c.lstrip("#")
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))


def erase(img, box, mode="auto", thr=28, grow=2, radius=4, kern=17):
    """img: RGB numpy array (modified in place)."""
    x0, y0, x1, y1 = box
    region = img[y0:y1, x0:x1]
    if mode == "fill":
        # border median colour
        border = np.concatenate([region[0], region[-1], region[:, 0], region[:, -1]])
        img[y0:y1, x0:x1] = np.median(border, axis=0).astype(np.uint8)
        return
    if mode.startswith("grad"):
        # vertical/horizontal gradient from the box edges
        if mode == "gradv":
            top = np.median(region[:2], axis=(0)).astype(float); bot = np.median(region[-2:], axis=0).astype(float)
            t = np.linspace(0, 1, region.shape[0])[:, None, None]
            img[y0:y1, x0:x1] = (top[None] * (1 - t) + bot[None] * t).astype(np.uint8)
        else:
            l = np.median(region[:, :2], axis=1).astype(float); r = np.median(region[:, -2:], axis=1).astype(float)
            t = np.linspace(0, 1, region.shape[1])[None, :, None]
            img[y0:y1, x0:x1] = (l[:, None] * (1 - t) + r[:, None] * t).astype(np.uint8)
        return
    g8 = cv2.cvtColor(region, cv2.COLOR_RGB2GRAY)
    gray = g8.astype(int)
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kern, kern))
    if mode == "light":
        bg = cv2.morphologyEx(g8, cv2.MORPH_OPEN, k).astype(int)
    elif mode == "dark":
        bg = cv2.morphologyEx(g8, cv2.MORPH_CLOSE, k).astype(int)
    else:
        bg = cv2.medianBlur(g8, 31).astype(int)
    if mode == "dark":
        m = (bg - gray) > thr
    elif mode == "light":
        m = (gray - bg) > thr
    elif mode == "color":
        m = np.abs(gray - bg) > thr
    else:  # auto: anything that differs
        m = np.abs(gray - bg) > thr
    m = m.astype(np.uint8) * 255
    if grow:
        m = cv2.dilate(m, np.ones((grow * 2 + 1, grow * 2 + 1), np.uint8))
    full = np.zeros(img.shape[:2], np.uint8)
    full[y0:y1, x0:x1] = m
    bgr = cv2.cvtColor(img, cv2.COLOR_RGB2BGR)
    out = cv2.inpaint(bgr, full, radius, cv2.INPAINT_TELEA)
    img[:] = cv2.cvtColor(out, cv2.COLOR_BGR2RGB)


def wrap(draw, text, f, maxw, lang):
    kw = {"direction": "rtl"} if lang == "ar" else {}
    lines = []
    for para in text.split("\n"):
        words = para.split(" ")
        cur = ""
        for w in words:
            t = (cur + " " + w).strip()
            if draw.textlength(t, font=f, **kw) <= maxw or not cur:
                cur = t
            else:
                lines.append(cur)
                cur = w
        lines.append(cur)
    return lines


def draw_text(im, spec, lang):
    text = spec["t"][lang]
    x0, y0, x1, y1 = spec["box"]
    w, h = x1 - x0, y1 - y0
    rot = spec.get("rotate", 0)
    if rot in (90, -90):
        w, h = h, w
    size = spec["size"]
    weight = spec.get("w", 400)
    lh = spec.get("lh", 1.25)
    upper = spec.get("upper", False)
    if upper:
        text = text.upper() if lang != "tr" else text
    P = 40
    layer = Image.new("RGBA", (w + 2 * P, h + 2 * P), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    flang = "en" if spec.get("latin") else lang
    while True:
        f = font(flang, weight, size)
        lines = wrap(d, text, f, w, flang) if spec.get("wrap", True) else text.split("\n")
        lineh = size * lh
        total = lineh * (len(lines) - 1) + size * 1.05
        tkw = {"direction": "rtl"} if flang == "ar" else {}
        widest = max(d.textlength(l, font=f, **tkw) for l in lines)
        if (total <= h and widest <= w) or size <= 8:
            break
        size -= 1
    align = spec.get("align", "left")
    if lang == "ar":
        align = spec.get("align_ar", align)
    va = spec.get("valign", "top")
    y = 0 if va == "top" else (h - total) / 2 if va == "middle" else h - total
    col = hexrgb(spec.get("color", "#333333")) + (255,)
    for l in lines:
        tw = d.textlength(l, font=f, **tkw)
        x = 0 if align == "left" else (w - tw) / 2 if align == "center" else w - tw
        kw = {"direction": "rtl"} if flang == "ar" else {}
        d.text((P + x, P + y - (size * 0.15 if flang == "ar" else 0)), l, font=f, fill=col, **kw)
        y += lineh
    if spec.get("shadow"):
        sh = layer.copy()
        from PIL import ImageFilter
        a = sh.split()[3].filter(ImageFilter.GaussianBlur(spec["shadow"]))
        shadow = Image.new("RGBA", layer.size, (0, 0, 0, 0))
        shadow.putalpha(a.point(lambda v: int(v * 0.35)))
        layer = Image.alpha_composite(shadow, layer)
    if rot:
        layer = layer.rotate(rot, expand=True)
    im.alpha_composite(layer, (x0 - P, y0 - P))


def render(src, spec, lang):
    im = Image.open(src).convert("RGB")
    arr = np.array(im)
    for e in spec.get("erase", []):
        box = e[0]
        mode = e[1] if len(e) > 1 else "auto"
        kw = e[2] if len(e) > 2 else {}
        erase(arr, box, mode, **kw)
    im = Image.fromarray(arr).convert("RGBA")
    for t in spec.get("texts", []):
        draw_text(im, t, lang)
    return im.convert("RGB")
