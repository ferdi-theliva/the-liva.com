import sys, os, importlib
sys.path.insert(0, os.path.dirname(__file__))
from engine import render

ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
LANGS = ["en", "de", "pt", "ar", "ru"]
MODULES = ["retinal_shot", "pdrn_400", "pdrn_ball_serum", "pdrn_glow_mist", "pdrn_glow_shot"]


def main(only=None, langs=LANGS, outdir=None):
    for mod in MODULES:
        if only and mod not in only:
            continue
        try:
            m = importlib.import_module(mod)
        except ModuleNotFoundError:
            continue
        for n, spec in m.IMAGES.items():
            src = os.path.join(ROOT, "assets/img/products", m.PID, f"{n}.webp")
            for lang in langs:
                im = render(src, spec, lang)
                d = outdir or os.path.join(ROOT, "assets/img/products", m.PID, lang)
                os.makedirs(d, exist_ok=True)
                im.save(os.path.join(d, f"{n}.webp" if not outdir else f"{m.PID}-{n}-{lang}.png"), **({"quality": 86, "method": 6} if not outdir else {}))
        print(m.PID, "ok")


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--preview":
        main(only=args[1].split(","), langs=args[2].split(","), outdir="/tmp/claude-0/prev")
    else:
        main()
