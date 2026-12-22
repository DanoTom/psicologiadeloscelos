"""Carruseles de fotos para TikTok con páginas reales del libro (receta «slideshow»).

Lee promocion/tiktok/carruseles/plan.json y, para cada carrusel y cada idioma, arma a 1080×1920:
  1. la foto del gancho, con el gancho ya escrito encima (letra sans blanca con sombra, como la de
     TikTok; Daniel pidió el 22 de diciembre que los textos vinieran en las fotos);
  2. si se pide, la página de apertura del capítulo;
  3. las páginas del PDF impreso donde están las frases de «find», con esas frases resaltadas
     (las páginas se encuentran solas; una frase puede cruzar de página). Si la página de antes o la
     de después no está en el carrusel, se recorta en un párrafo completo (o, si eso dejaría afuera
     una frase resaltada, en una oración completa, tapando el resto del renglón): así ninguna foto
     empieza ni termina a mitad de una palabra o de una idea (lo notó Daniel el 22 de diciembre);
  4. la tapa, con el cierre escrito arriba.
Escribe además el _texto.md de cada carrusel y el calendario con la tabla de resultados.

Uso: python3 promocion/tiktok/carruseles.py [slug-es …]   (sin argumentos, todos)
"""
import json, re, statistics, subprocess, sys, tempfile, unicodedata
from datetime import date
from html import unescape
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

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
FONT = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"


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


SENT_END = re.compile(r"[.?!…][»”\"’)]*$")


def layout(words):
    """The page's lines, top to bottom, each marked as the start or the end of a paragraph."""
    L = []
    for w in sorted(words, key=lambda w: (w[2], w[1])):
        if L and abs(w[2] - L[-1][0][2]) < 2:
            L[-1].append(w)
        else:
            L.append([w])
    L = [sorted(l, key=lambda w: w[1]) for l in L]
    left, right = min(l[0][1] for l in L), max(l[-1][3] for l in L)
    h = statistics.median(l[0][4] - l[0][2] for l in L)
    lead = statistics.median(L[i + 1][0][2] - L[i][0][2] for i in range(len(L) - 1)) if len(L) > 1 else h
    info = []
    for i, l in enumerate(L):
        txt = " ".join(w[5] for w in l)
        info.append(dict(words=l, txt=txt,
                         heading=abs((l[0][4] - l[0][2]) - h) > 0.15 * h or not any(ch.isalnum() for ch in txt),
                         indent=l[0][1] > left + 6, short=l[-1][3] < right - 12,
                         gap_before=i > 0 and l[0][2] - L[i - 1][0][2] > 1.5 * lead,
                         gap_after=i < len(L) - 1 and L[i + 1][0][2] - l[0][2] > 1.5 * lead))
    for k, d in enumerate(info):
        d["start"] = d["indent"] or d["gap_before"] or d["heading"] or (k > 0 and info[k - 1]["heading"])
    for k, d in enumerate(info):
        nxt = info[k + 1] if k + 1 < len(info) else None
        d["end"] = ((nxt is not None and nxt["start"]) or d["gap_after"] or d["heading"]
                    or (nxt is None and d["short"] and not d["txt"].endswith("-")))
    return info


def page_cut(info, marks, cut_top, cut_bottom, prev_ends_sentence=False):
    """Which lines to keep, and the words to cover on the first and last kept line. A page that already
    starts (or ends) on a whole sentence is left as is. If not, it is cut at whole paragraphs; when that
    would leave a highlight out, at the first sentence that starts on the page (or, if the highlight
    begins before any, at the highlight itself), and the same way at the bottom."""
    first, last, hide = 0, len(info) - 1, []
    marked = set(marks)
    flat = [(k, j) for k, d in enumerate(info) for j in range(len(d["words"]))]
    word = lambda a: info[flat[a][0]]["words"][flat[a][1]]
    hl = [a for a in range(len(flat)) if word(a) in marked]
    hl_lines = sorted({flat[a][0] for a in hl})
    if cut_top and not info[0]["start"] and not prev_ends_sentence:
        starts = [k for k, d in enumerate(info) if d["start"]]
        if starts and (not hl or starts[0] <= hl_lines[0]):
            first = starts[0]
        else:
            s0 = next((a + 1 for a in range(len(flat) - 1) if SENT_END.search(word(a)[5])), None)
            if s0 is None or (hl and s0 > hl[0]):
                s0 = hl[0] if hl else 0
            first = flat[s0][0]
            hide += [word(a) for a in range(len(flat)) if flat[a][0] == first and a < s0]
    if cut_bottom and not info[-1]["end"] and not SENT_END.search(info[-1]["words"][-1][5]):
        ends = [k for k, d in enumerate(info) if d["end"] and not d["heading"] and k >= first]
        if ends and (not hl or ends[-1] >= hl_lines[-1]):
            last = ends[-1]
        else:
            e0 = next((a for a in reversed(range(len(flat))) if flat[a][0] >= first and SENT_END.search(word(a)[5])), None)
            if e0 is None or (hl and e0 < hl[-1]):
                e0 = hl[-1] if hl else len(flat) - 1
            last = flat[e0][0]
            hide += [word(a) for a in range(len(flat)) if flat[a][0] == last and a > e0]
    while last > first and info[last]["heading"]:  # no heading left hanging at the bottom
        last -= 1
    return first, last, hide


def page_slide(book, n, marks, is_opening, tmp, cut_top=False, cut_bottom=False):
    stem = Path(tmp) / f"{book.lang}{n}"
    subprocess.run(["pdftoppm", "-r", str(DPI), "-f", str(n), "-l", str(n), "-png", "-singlefile", str(book.pdf), str(stem)], check=True)
    img = Image.open(f"{stem}.png").convert("RGB")
    s = DPI / 72
    info = layout(book.pages[n])
    prev = sorted(book.pages.get(n - 1) or [], key=lambda w: (round(w[2]), w[1]))
    prev_ends = bool(prev) and bool(SENT_END.search(prev[-1][5]))
    first, last, hide = page_cut(info, marks, cut_top, cut_bottom, prev_ends)
    paper = ImageDraw.Draw(img)
    for w in hide:  # words of a sentence that is not in this fragment
        paper.rectangle([w[1] * s - 4, w[2] * s - 6, w[3] * s + 4, w[4] * s + 6], fill=(255, 255, 255))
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
    kept = [w for d in info[first:last + 1] for w in d["words"]]
    y0, y1 = min(w[2] for w in kept), max(w[4] for w in kept)
    pad_top, pad_bottom = (40 if is_opening and first == 0 else 18), 22
    top, bottom = y0 - pad_top, y1 + pad_bottom
    if first > 0:  # not a pixel of the line above
        top = max(top, max(w[4] for w in info[first - 1]["words"]) + 1)
    if last < len(info) - 1:  # nor of the line below
        bottom = min(bottom, min(w[2] for w in info[last + 1]["words"]) - 1)
    left, right = min(w[1] for w in body) - 16, max(w[3] for w in body) + 16
    img = img.crop((round(left * s), round(top * s), round(right * s), round(bottom * s)))
    if top > y0 - pad_top or bottom < y1 + pad_bottom:  # the same margins as a whole page, in paper colour
        full = Image.new("RGB", (img.width, round((y1 - y0 + pad_top + pad_bottom) * s)), (251, 246, 236))
        full.paste(img, (0, round((pad_top - (y0 - top)) * s)))
        img = full
    width = min(1000, round(1700 * img.width / img.height))
    h = round(img.height * width / img.width)
    return on_background(img, width, max(110, (H - h) // 2 - 60))


def wrap(d, text, font, maxw):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if not cur or d.textlength(t, font=font) <= maxw:
            cur = t
        else:
            lines.append(cur)
            cur = w
    return lines + [cur]


def balanced(d, text, font, maxw):
    """The same number of lines as at full width, but as even as possible (no word left alone)."""
    lines, w = wrap(d, text, font, maxw), maxw
    while w > maxw * 0.55:
        shorter = wrap(d, text, font, w - 10)
        if len(shorter) > len(lines):
            break
        lines, w = shorter, w - 10
    return lines


def overlay(im, text, cy, size, maxw=860):
    """Centered white text with a soft shadow, like TikTok's classic text: readable on light photos too.
    It stays clear of TikTok's buttons (right edge) and of the caption (bottom fifth)."""
    font = ImageFont.truetype(FONT, size)
    im = im.convert("RGBA")
    d = ImageDraw.Draw(im)
    lines = balanced(d, text, font, maxw)
    lh = round(size * 1.24)
    y0 = cy - lh * len(lines) // 2
    pos = [((W - d.textlength(l, font=font)) / 2, y0 + i * lh, l) for i, l in enumerate(lines)]
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    for x, y, l in pos:
        sd.text((x, y + 4), l, font=font, fill=(0, 0, 0, 230), stroke_width=10, stroke_fill=(0, 0, 0, 150))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    d = ImageDraw.Draw(im)
    for x, y, l in pos:
        d.text((x, y), l, font=font, fill=(255, 255, 255), stroke_width=2, stroke_fill=(20, 20, 20))
    return im.convert("RGB")


def hook_slide(path, text):
    im = Image.open(ROOT / path).convert("RGB")
    r = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2
    return overlay(im.crop((x, y, x + W, y + H)), text, 760, 70)


def cover_slide(lang):
    return overlay(on_background(Image.open(ROOT / COVER[lang]).convert("RGB"), 600, 560), CTA[lang], 390, 60)


def build(c, lang, book, tmp):
    p = c[lang]
    out = ROOT / f"promocion/tiktok/{lang}/carruseles/{p['slug']}"
    out.mkdir(parents=True, exist_ok=True)
    slides = [hook_slide(c["img"], p["hook"])]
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
    ns = [item[0] for item in pages]
    for j, (n, marks, op, _) in enumerate(pages):
        cut_top = not op and not (j > 0 and ns[j - 1] == n - 1)
        cut_bottom = not (j + 1 < len(ns) and ns[j + 1] == n + 1)
        slides.append(page_slide(book, n, marks, op, tmp, cut_top, cut_bottom))
    slides.append(cover_slide(lang))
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
         (f"Gancho de tipo «{c['type']}», capítulo {c['chapter']}. Los textos de la foto 1 y de la última ya vienen "
          "escritos en las fotos: no escribas nada encima en TikTok." if es else
          f"Hook type: {c['type_en']}, chapter {c['chapter']}. The texts on the first and last photos are already "
          "in the images: don't type anything over them in TikTok."), "",
         "## " + ("Fotos, en este orden" if es else "Photos, in this order"), ""]
    for i, n in enumerate(names, 1):
        if i == 1:
            what = "foto del gancho, con el gancho escrito. Es una foto hecha con IA." if es else "hook photo, with the hook on it. It's an AI-made photo."
        elif i == len(names):
            what = "la tapa, con el cierre escrito." if es else "the cover, with the closing line on it."
        else:
            pg, _, op, sents = pages[i - 2]
            if op:
                what = (f"comienzo del capítulo {c['chapter']}." if es else f"opening of chapter {c['chapter']}.")
            else:
                what = " / ".join(f"{q[0]}{short(x)}{q[1]}" for x in sents) or ("sigue la frase anterior." if es else "continues the previous sentence.")
            what += f" (pág. {pg})" if es else f" (p. {pg})"
        L.append(f"{i}. `{n}`: {what}")
    L += ["", "## " + ("Texto de la foto 1 (ya está en la foto)" if es else "Text on photo 1 (already in the photo)"), "", p["hook"], "",
          "## " + (f"Texto de la foto {len(names)} (ya está en la foto)" if es else f"Text on photo {len(names)} (already in the photo)"), "", CTA[lang], "",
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
