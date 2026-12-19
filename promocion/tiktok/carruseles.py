"""Carruseles de fotos para TikTok con páginas reales del libro (receta «slideshow»).

Lee promocion/tiktok/carruseles/plan.json y, para cada carrusel y cada idioma, arma a 1080×1920:
  1. la foto del gancho, sin texto (el gancho se escribe en TikTok con la letra básica);
  2. si se pide, la página de apertura del capítulo;
  3. las páginas del PDF impreso donde están las frases de «find», con esas frases resaltadas
     (las páginas se encuentran solas; una frase puede cruzar de página);
  4. la tapa (el cierre también se escribe en TikTok).
Escribe además el _texto.md de cada carrusel y el calendario con la tabla de resultados.

Uso: python3 promocion/tiktok/carruseles.py [slug-es …]   (sin argumentos, todos)
"""
import json, re, subprocess, sys, tempfile, unicodedata
from datetime import date
from html import unescape
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
PLAN = ROOT / "promocion/tiktok/carruseles/plan.json"
W, H, DPI = 1080, 1920, 220
BG_TOP, BG_BOTTOM = (38, 34, 31), (18, 16, 15)
PDF = {"es": "build/psicologia_de_las_personas_celosas_kdp_print.pdf",
       "en": "build/inside_the_psychology_of_jealous_people_kdp_print.pdf"}
COVER = {"es": "aplus/src/front_es.jpg", "en": "aplus/src/front_en.jpg"}
OPENING_WORD = {"es": "capítulo", "en": "chapter"}
CTA = {"es": "Se llama «Psicología de las personas celosas» y está en Amazon",
       "en": "It's called Inside the Psychology of Jealous People, and it's on Amazon"}
PINNED = {"es": "El libro: «Psicología de las personas celosas». En Amazon, en tapa blanda y Kindle, incluido en Kindle Unlimited.",
          "en": "The book: Inside the Psychology of Jealous People. On Amazon, in paperback and Kindle, included in Kindle Unlimited."}
CLOSE = {"es": "Está en Amazon, en tapa blanda y Kindle, incluido en Kindle Unlimited.",
         "en": "On Amazon, in paperback and Kindle, included in Kindle Unlimited."}
TIME = {"es": "13 h", "en": "14 h"}


def norm(s):
    s = unicodedata.normalize("NFKD", s.lower())
    return "".join(c for c in s if c.isalnum())


class Book:
    """Palabras del cuerpo de texto de todo el PDF, sin encabezados ni números de página."""

    def __init__(self, lang):
        self.lang, self.pdf = lang, ROOT / PDF[lang]
        xml = subprocess.run(["pdftotext", "-bbox-layout", str(self.pdf), "-"], capture_output=True, text=True, check=True).stdout
        rx = re.compile(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>')
        self.words = []  # (page, x0, y0, x1, y1, text)
        self.pages = {}
        for n, chunk in enumerate(xml.split("<page ")[1:], 1):
            ws = [(n, float(a), float(b), float(c), float(d), unescape(t)) for a, b, c, d, t in rx.findall(chunk)]
            body = [w for w in ws if w[2] > 58 and not (w[5].isdigit() and w[2] > 540)]
            self.pages[n] = body
            self.words += body
        self.joined, self.owner = "", []
        for i, w in enumerate(self.words):
            t = norm(w[5])
            self.joined += t
            self.owner += [i] * len(t)

    def find(self, sentence):
        t = norm(sentence)
        k = self.joined.find(t)
        if k < 0:
            raise SystemExit(f"[{self.lang}] No encontré: {sentence[:70]}…")
        if self.joined.find(t, k + 1) >= 0:
            print(f"[{self.lang}] Aviso: aparece más de una vez, uso la primera: {sentence[:50]}…")
        return [self.words[i] for i in sorted(set(self.owner[k:k + len(t)]))]

    def opening(self, chapter):
        for n, ws in self.pages.items():
            first = sorted(ws, key=lambda w: (round(w[2]), w[1]))[:2]
            if len(first) == 2 and norm(first[0][5]) == norm(OPENING_WORD[self.lang]) and first[1][5] == str(chapter):
                return n
        raise SystemExit(f"[{self.lang}] No encontré la apertura del capítulo {chapter}")


def background():
    bg = Image.new("RGB", (W, H))
    d = ImageDraw.Draw(bg)
    for y in range(H):
        t = y / H
        d.line([(0, y), (W, y)], fill=tuple(int(BG_TOP[i] * (1 - t) + BG_BOTTOM[i] * t) for i in range(3)))
    return bg


def on_background(img, width, top):
    h = round(img.height * width / img.width)
    img = img.resize((width, h), Image.LANCZOS)
    bg = background()
    x = (W - width) // 2
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rectangle([x + 10, top + 18, x + width + 10, top + h + 18], fill=(0, 0, 0, 170))
    bg.paste(sh.filter(ImageFilter.GaussianBlur(22)), (0, 0), sh.filter(ImageFilter.GaussianBlur(22)))
    bg.paste(img, (x, top))
    return bg


def page_slide(book, n, marks, is_opening, tmp):
    stem = Path(tmp) / f"{book.lang}{n}"
    subprocess.run(["pdftoppm", "-r", str(DPI), "-f", str(n), "-l", str(n), "-png", "-singlefile", str(book.pdf), str(stem)], check=True)
    img = Image.open(f"{stem}.png").convert("RGB")
    s = DPI / 72
    mark = Image.new("RGB", img.size, (255, 255, 255))
    md = ImageDraw.Draw(mark)
    lines = {}
    for _, x0, y0, x1, y1, _t in marks:
        a = lines.setdefault(round(y0), [x0, y0, x1, y1])
        a[0], a[1], a[2], a[3] = min(a[0], x0), min(a[1], y0), max(a[2], x1), max(a[3], y1)
    for x0, y0, x1, y1 in lines.values():
        md.rectangle([x0 * s - 6, y0 * s - 3, x1 * s + 6, y1 * s + 5], fill=(255, 226, 110))
    img = ImageChops.multiply(img, mark)
    img = ImageChops.multiply(img, Image.new("RGB", img.size, (251, 246, 236)))  # papel apenas cálido
    body = book.pages[n]
    top = min(w[2] for w in body) - (40 if is_opening else 18)
    left, right = min(w[1] for w in body) - 16, max(w[3] for w in body) + 16
    bottom = max(w[4] for w in body) + 22
    img = img.crop((round(left * s), round(top * s), round(right * s), round(bottom * s)))
    width = min(1000, round(1700 * img.width / img.height))
    return on_background(img, width, 110)


def hook_slide(path):
    im = Image.open(ROOT / path).convert("RGB")
    r = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2
    return im.crop((x, y, x + W, y + H))


def build(c, lang, book, tmp):
    p = c[lang]
    out = ROOT / f"promocion/tiktok/{lang}/carruseles/{p['slug']}"
    out.mkdir(parents=True, exist_ok=True)
    slides = [hook_slide(c["img"])]
    pages = []  # [página, marcas, es_apertura, frases], en orden de lectura
    if c.get("opening"):
        pages.append([book.opening(c["chapter"]), [], True, []])
    for sentence in p["find"]:
        for j, w in enumerate(book.find(sentence)):
            for item in pages:
                if item[0] == w[0]:
                    item[1].append(w)
                    break
            else:
                item = [w[0], [w], False, []]
                pages.append(item)
            if j == 0:
                item[3].append(sentence)
    for n, marks, op, _ in pages:
        slides.append(page_slide(book, n, marks, op, tmp))
    slides.append(on_background(Image.open(ROOT / COVER[lang]).convert("RGB"), 700, 330))
    for old in out.glob(f"{p['slug']}_*.jpg"):
        old.unlink()
    names = []
    for i, im in enumerate(slides, 1):
        name = f"{p['slug']}_{i}.jpg"
        im.save(out / name, quality=92)
        names.append(name)
    write_texto(c, lang, names, pages, out)
    return names


def caption(p, lang):
    extra = f" {p['after']}" if p.get("after") else ""
    return f"{p['caption']} {CLOSE[lang]}{extra}\n\n{' '.join(p['tags'])}"


DAYS_ES = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
MONTHS_ES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]


def when(c, lang):
    d = date.fromisoformat(c["date"])
    if lang == "es":
        return f"{DAYS_ES[d.weekday()]} {d.day} de {MONTHS_ES[d.month - 1]}, {TIME['es']}"
    return d.strftime("%A, %B ") + f"{d.day}, 2 p.m. (Argentina)"


def short(s, n=110):
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0] + "…"


def write_texto(c, lang, names, pages, out):
    p = c[lang]
    es = lang == "es"
    q = ("«", "»") if es else ("“", "”")
    L = [f"# {'Carrusel' if es else 'Carousel'} {q[0]}{p['title']}{q[1]} · {when(c, lang)}", "",
         (f"Gancho de tipo «{c['type']}», capítulo {c['chapter']}. Los textos se escriben en TikTok con la letra básica "
          "(blanca; si no se lee, con fondo), así se ve nativo." if es else
          f"Hook type: {c['type_en']}, chapter {c['chapter']}. The texts are typed in TikTok with the basic font "
          "(white; with a background if it's hard to read), so it looks native."), "",
         "## " + ("Fotos, en este orden" if es else "Photos, in this order"), ""]
    for i, n in enumerate(names, 1):
        if i == 1:
            what = "foto del gancho. Es una foto hecha con IA." if es else "hook photo. It's an AI-made photo."
        elif i == len(names):
            what = "la tapa." if es else "the cover."
        else:
            pg, _, op, sents = pages[i - 2]
            if op:
                what = (f"comienzo del capítulo {c['chapter']}." if es else f"opening of chapter {c['chapter']}.")
            else:
                what = " / ".join(f"{q[0]}{short(x)}{q[1]}" for x in sents) or ("sigue la frase anterior." if es else "continues the previous sentence.")
            what += f" (pág. {pg})" if es else f" (p. {pg})"
        L.append(f"{i}. `{n}`: {what}")
    L += ["", "## " + ("Texto en la foto 1 (el gancho)" if es else "Text on photo 1 (the hook)"), "", p["hook"], "",
          "## " + (f"Texto en la foto {len(names)}" if es else f"Text on photo {len(names)}"), "", CTA[lang], "",
          "## " + ("Descripción" if es else "Caption"), "", caption(p, lang), "",
          "## " + ("Comentario fijado" if es else "Pinned comment"), "", PINNED[lang], "",
          "## " + ("Al subir" if es else "When uploading"), ""]
    L += (["- **Modo:** foto (carrusel).",
           "- **Sonido:** uno suave y tranquilo, de la biblioteca de TikTok. Si hay uno en tendencia que vaya, mejor.",
           "- **Etiquetas de contenido:**",
           "  - «Divulgación de contenido», con «Tu marca».",
           "  - «Contenido generado por IA», activado (por la foto 1)."] if es else
          ["- **Mode:** photo (carousel).",
           "- **Sound:** a soft, calm one from TikTok's library.",
           "- **Content labels:**",
           "  - \"Content disclosure\" with \"Your brand\".",
           "  - \"AI-generated content\" on (because of photo 1)."])
    (out / "_texto.md").write_text("\n".join(L) + "\n")


def write_calendar(plan):
    L = ["# Carruseles diarios de TikTok · prueba del 19 de diciembre al 2 de enero", "",
         "Aprobada por Daniel el 19 de diciembre: un carrusel por día y por idioma, además de los videos. "
         "La idea, sacada del video de promoción de libros que mandó, es probar muchos ganchos y ver cuál frena el dedo. "
         "Los ganchos salen de `../ganchos.md`; los carruseles se arman con `python3 promocion/tiktok/carruseles.py` desde `plan.json`.", "",
         "Horario: español a las 13 h, inglés a las 14 h (los videos siguen a las 20 y 21 h). "
         "El del 19 de diciembre salió a las 20 y 21 h.", "",
         "Resultados a las 48 h, de las estadísticas de TikTok que pase Daniel (vistas, me gusta, guardados, compartidos, visitas al perfil).", "",
         "| Fecha | Gancho | Tipo | Cap. | Vistas ES | Guard. ES | Vistas EN | Guard. EN |", "|---|---|---|---|---|---|---|---|"]
    for c in plan:
        L.append(f"| {c['date']} | {c['es']['hook']} | {c['type']} | {c['chapter']} | | | | |")
    L += ["", "**Martes 5 de enero:** con los números, elegir los dos o tres tipos de gancho que siguen y si el carrusel diario continúa."]
    (ROOT / "promocion/tiktok/carruseles/calendario.md").write_text("\n".join(L) + "\n")


def main():
    plan = json.loads(PLAN.read_text())
    only = set(sys.argv[1:])
    books = {lang: Book(lang) for lang in ("es", "en")}
    with tempfile.TemporaryDirectory() as tmp:
        for c in plan:
            if c.get("manual") or (only and c["es"]["slug"] not in only):
                continue
            for lang in ("es", "en"):
                names = build(c, lang, books[lang], tmp)
                print(c["date"], lang, len(names), "fotos")
    write_calendar(plan)


if __name__ == "__main__":
    main()
