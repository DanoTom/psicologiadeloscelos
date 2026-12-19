"""Carrusel de fotos para TikTok con páginas reales del libro (receta «slideshow»).

Arma, a 1080×1920:
  1. la foto del gancho (sin texto: el gancho se escribe en TikTok con la letra básica),
  2. páginas del PDF impreso, sin el encabezado de página y con una frase resaltada en amarillo,
  3. la tapa al final (el llamado a la acción también se escribe en TikTok).

Uso: python3 promocion/tiktok/carrusel_paginas.py <spec.json>
El spec tiene: lang, pdf, hook_img, cover, out_dir, slug y pages, una lista de
{page, highlight, opening}. «highlight» es el texto exacto a resaltar (puede ser "").
"""
import json, re, subprocess, sys, tempfile, unicodedata
from html import unescape
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
W, H = 1080, 1920
DPI = 220
BG_TOP, BG_BOTTOM = (38, 34, 31), (18, 16, 15)


def norm(s):
    s = unicodedata.normalize("NFKD", s.lower())
    return "".join(c for c in s if c.isalnum())


def words(pdf, page):
    out = subprocess.run(["pdftotext", "-bbox-layout", "-f", str(page), "-l", str(page), str(pdf), "-"],
                         capture_output=True, text=True, check=True).stdout
    rx = re.compile(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>')
    return [(float(a), float(b), float(c), float(d), unescape(t)) for a, b, c, d, t in rx.findall(out)]


def highlight_boxes(ws, target):
    """Cajas (en puntos) de las palabras que forman `target`, aunque crucen cortes de línea con guion."""
    if not target:
        return []
    joined, owner = "", []
    for i, w in enumerate(ws):
        n = norm(w[4])
        joined += n
        owner += [i] * len(n)
    t = norm(target)
    k = joined.find(t)
    if k < 0:
        raise SystemExit(f"No encontré el texto a resaltar: {target[:60]}…")
    idx = sorted(set(owner[k:k + len(t)]))
    lines = {}
    for i in idx:
        x0, y0, x1, y1, _ = ws[i]
        key = round(y0)
        a = lines.setdefault(key, [x0, y0, x1, y1])
        a[0], a[1], a[2], a[3] = min(a[0], x0), min(a[1], y0), max(a[2], x1), max(a[3], y1)
    return list(lines.values())


def background():
    bg = Image.new("RGB", (W, H))
    d = ImageDraw.Draw(bg)
    for y in range(H):
        t = y / H
        d.line([(0, y), (W, y)], fill=tuple(int(BG_TOP[i] * (1 - t) + BG_BOTTOM[i] * t) for i in range(3)))
    return bg


def on_background(img, width, top):
    """Pega `img` escalada a `width`, centrada, con sombra suave."""
    h = round(img.height * width / img.width)
    img = img.resize((width, h), Image.LANCZOS)
    bg = background()
    x = (W - width) // 2
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rectangle([x + 10, top + 18, x + width + 10, top + h + 18], fill=(0, 0, 0, 170))
    sh = sh.filter(ImageFilter.GaussianBlur(22))
    bg.paste(sh, (0, 0), sh)
    bg.paste(img, (x, top))
    return bg


def page_slide(pdf, p, tmp):
    stem = Path(tmp) / f"p{p['page']}"
    subprocess.run(["pdftoppm", "-r", str(DPI), "-f", str(p["page"]), "-l", str(p["page"]), "-png", "-singlefile",
                    str(pdf), str(stem)], check=True)
    img = Image.open(f"{stem}.png").convert("RGB")
    s = DPI / 72
    ws = words(pdf, p["page"])
    # Marcador amarillo, multiplicado sobre el papel.
    mark = Image.new("RGB", img.size, (255, 255, 255))
    md = ImageDraw.Draw(mark)
    for x0, y0, x1, y1 in highlight_boxes(ws, p.get("highlight", "")):
        md.rectangle([x0 * s - 6, y0 * s - 3, x1 * s + 6, y1 * s + 5], fill=(255, 226, 110))
    from PIL import ImageChops
    img = ImageChops.multiply(img, mark)
    # Papel apenas cálido, como el de la tapa blanda.
    img = ImageChops.multiply(img, Image.new("RGB", img.size, (251, 246, 236)))
    # Recorte a la caja de texto: sin el encabezado de página (nombre del autor o del capítulo)
    # y con márgenes laterales chicos, para que la letra se lea más grande en el teléfono.
    body = [w for w in ws if w[1] > 58]
    top = min(w[1] for w in body) - (40 if p.get("opening") else 18)
    left = min(w[0] for w in body) - 16
    right = max(w[2] for w in body) + 16
    bottom = max(w[3] for w in body) + 22
    img = img.crop((round(left * s), round(top * s), round(right * s), round(bottom * s)))
    width = min(1000, round(1700 * img.width / img.height))  # que entre entera, con aire abajo
    return on_background(img, width, 110)


def cover_slide(cover):
    img = Image.open(ROOT / cover).convert("RGB")
    return on_background(img, 700, 330)


def main(spec_path):
    spec = json.loads(Path(spec_path).read_text())
    out = ROOT / spec["out_dir"]
    out.mkdir(parents=True, exist_ok=True)
    pdf = ROOT / spec["pdf"]
    files = []
    hook = Image.open(ROOT / spec["hook_img"]).convert("RGB")
    r = max(W / hook.width, H / hook.height)
    hook = hook.resize((round(hook.width * r), round(hook.height * r)), Image.LANCZOS)
    hook = hook.crop(((hook.width - W) // 2, (hook.height - H) // 2, (hook.width - W) // 2 + W, (hook.height - H) // 2 + H))
    slides = [hook]
    with tempfile.TemporaryDirectory() as tmp:
        for p in spec["pages"]:
            slides.append(page_slide(pdf, p, tmp))
    slides.append(cover_slide(spec["cover"]))
    for i, im in enumerate(slides, 1):
        f = out / f"{spec['slug']}_{i}.jpg"
        im.save(f, quality=92)
        files.append(str(f.relative_to(ROOT)))
    print("\n".join(files))


if __name__ == "__main__":
    main(sys.argv[1])
