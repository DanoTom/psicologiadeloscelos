#!/usr/bin/env python3
"""
Build script for bilingual KDP print-ready PDFs (5.5" x 8.5", cream paper)
and validated EPUB 3 files for Daniel Tommasi's book on jealousy.

Uses a deterministic 2-pass WeasyPrint layout pass to compute 100% exact
Roman (front-matter) and Arabic (body) Table of Contents page numbers,
enforces an even final PDF page count for KDP duplex printing, and
validates generated EPUB 3 packages with epubcheck.
"""

import html
import re
import subprocess
import uuid
import zipfile
from datetime import datetime, timezone
from pathlib import Path

import markdown
import weasyprint

ROOT = Path(__file__).resolve().parent.parent
DESIGN = ROOT / "design"
BUILD = ROOT / "build"
BUILD.mkdir(exist_ok=True)


def to_lower_roman(n: int) -> str:
    vals = [
        (1000, "m"), (900, "cm"), (500, "d"), (400, "cd"),
        (100, "c"), (90, "xc"), (50, "l"), (40, "xl"),
        (10, "x"), (9, "ix"), (5, "v"), (4, "iv"), (1, "i"),
    ]
    out = []
    for v, sym in vals:
        while n >= v:
            out.append(sym)
            n -= v
    return "".join(out)


EDITIONS = {
    "es": {
        "lang": "es",
        "dir": ROOT / "manuscript_es",
        "title": "Psicología de las personas celosas",
        "subtitle": "El deseo, el miedo a la pérdida y la lógica oculta del control",
        "author": "Daniel Tommasi",
        "author_cred": "Licenciado en Psicología",
        "toc_title": "Índice",
        "colophon_base": [
            "© 2026 Daniel Tommasi. Todos los derechos reservados.",
            "Primera edición: 2026.",
            "Ninguna parte de esta publicación puede ser reproducida, almacenada o transmitida por ningún medio sin autorización previa por escrito del autor, salvo breves citas con fines de reseña o estudio.",
            "Las escenas cotidianas y viñetas que aparecen en este libro son construcciones ilustrativas basadas en dinámicas clínicas frecuentes y no representan personas reales identificables. Esta obra tiene un propósito ensayístico y divulgativo y no sustituye la evaluación ni el acompañamiento psicoterapéutico profesional.",
        ],
        "colophon_print_isbn_prefix": "ISBN (tapa blanda): ",
        "colophon_print_tail": "Diseño y composición editorial: Edición independiente.",
        "colophon_epub_tail": "Edición digital. Diseño y composición editorial: Edición independiente.",
        "about_title": "Sobre el autor",
        "about_paras": [
            "Daniel Tommasi es licenciado en Psicología, psicoterapeuta y escritor. En su trabajo clínico y en sus ensayos explora los vínculos contemporáneos, la memoria, el deseo y las emociones incómodas de la vida cotidiana con un enfoque que cruza el psicoanálisis, la investigación psicológica y la literatura.",
            "Escribe regularmente en su newsletter <em>El Reflejo</em> y desarrolla herramientas profesionales para psicólogos y terapeutas.",
        ],
        "pdf_name": "psicologia_de_las_personas_celosas_kdp_print.pdf",
        "epub_name": "psicologia_de_las_personas_celosas.epub",
        "sections": [
            {"id": "nota", "page_cls": "sec-nota", "file": "00_nota_del_autor.md", "kind": "authors_note", "toc_num": "", "kicker": "", "title": "Nota del autor", "running": "Nota del autor"},
            {"id": "intro", "page_cls": "sec-intro", "file": "00_introduccion.md", "kind": "intro", "toc_num": "", "kicker": "Introducción", "title": "El invitado que nadie quiere nombrar", "running": "Introducción"},
            {"id": "cap01", "page_cls": "sec-c1", "file": "cap01_el_malentendido_de_los_celos.md", "kind": "chapter", "toc_num": "1", "kicker": "Capítulo 1", "title": "El malentendido de los celos", "running": "El malentendido de los celos"},
            {"id": "cap02", "page_cls": "sec-c2", "file": "cap02_nunca_somos_dos.md", "kind": "chapter", "toc_num": "2", "kicker": "Capítulo 2", "title": "Nunca somos dos", "running": "Nunca somos dos"},
            {"id": "cap03", "page_cls": "sec-c3", "file": "cap03_lo_que_el_rival_refleja.md", "kind": "chapter", "toc_num": "3", "kicker": "Capítulo 3", "title": "Lo que el rival refleja de nosotros", "running": "Lo que el rival refleja de nosotros"},
            {"id": "cap04", "page_cls": "sec-c4", "file": "cap04_las_dos_caras_de_la_inseguridad.md", "kind": "chapter", "toc_num": "4", "kicker": "Capítulo 4", "title": "Las dos caras de la inseguridad", "running": "Las dos caras de la inseguridad"},
            {"id": "cap05", "page_cls": "sec-c5", "file": "cap05_el_rival_que_vive_en_el_pasado.md", "kind": "chapter", "toc_num": "5", "kicker": "Capítulo 5", "title": "El rival que vive en el pasado", "running": "El rival que vive en el pasado"},
            {"id": "cap06", "page_cls": "sec-c6", "file": "cap06_la_pantalla_como_panoptico.md", "kind": "chapter", "toc_num": "6", "kicker": "Capítulo 6", "title": "La pantalla como panóptico", "running": "La pantalla como panóptico"},
            {"id": "cap07", "page_cls": "sec-c7", "file": "cap07_cuando_la_duda_se_vuelve_certeza.md", "kind": "chapter", "toc_num": "7", "kicker": "Capítulo 7", "title": "Cuando la duda se vuelve certeza", "running": "Cuando la duda se vuelve certeza"},
            {"id": "cap08", "page_cls": "sec-c8", "file": "cap08_amar_sin_garantias.md", "kind": "chapter", "toc_num": "8", "kicker": "Capítulo 8", "title": "Amar sin garantías", "running": "Amar sin garantías"},
            {"id": "epilogo", "page_cls": "sec-epilogue", "file": "09_epilogo.md", "kind": "epilogue", "toc_num": "", "kicker": "Epílogo", "title": "Lo que los celos enseñan sobre el amor", "running": "Epílogo"},
            {"id": "bibliografia", "page_cls": "sec-bib", "file": "10_bibliografia_comentada.md", "kind": "bib", "toc_num": "", "kicker": "", "title": "Bibliografía comentada", "running": "Bibliografía comentada"},
        ],
    },
    "en": {
        "lang": "en-US",
        "dir": ROOT / "manuscript_en",
        "title": "Inside the Psychology of Jealous People",
        "subtitle": "Desire, Fear of Loss, and the Hidden Logic of Control",
        "author": "Daniel Tommasi",
        "author_cred": "Psychologist & Writer",
        "toc_title": "Contents",
        "colophon_base": [
            "Copyright © 2026 by Daniel Tommasi. All rights reserved.",
            "First Edition: 2026.",
            "No part of this book may be reproduced, stored in a retrieval system, or transmitted in any form without prior written permission from the author, except for brief quotations in reviews or critical essays.",
            "All everyday vignettes and clinical scenes in this book are composite illustrations drawn from recurring relational patterns and do not depict real, identifiable individuals. This book is intended for educational and reflective purposes and is not a substitute for professional psychotherapy or medical advice.",
        ],
        "colophon_print_isbn_prefix": "Paperback ISBN: ",
        "colophon_print_tail": "Editorial design and typesetting: Independent Edition.",
        "colophon_epub_tail": "Digital Edition. Editorial design and typesetting: Independent Edition.",
        "about_title": "About the Author",
        "about_paras": [
            "Daniel Tommasi is a psychologist, psychotherapist, and writer. In his clinical practice and essays, he explores contemporary relationships, memory, desire, and the quieter fractures of everyday emotional life, bringing psychoanalysis, empirical psychology, and literature into conversation.",
            "He writes regularly in his newsletter, <em>El Reflejo</em>, and designs professional practice tools for psychologists and therapists.",
        ],
        "pdf_name": "inside_the_psychology_of_jealous_people_kdp_print.pdf",
        "epub_name": "inside_the_psychology_of_jealous_people.epub",
        "sections": [
            {"id": "note", "page_cls": "sec-nota", "file": "00_authors_note.md", "kind": "authors_note", "toc_num": "", "kicker": "", "title": "Author’s Note", "running": "Author’s Note"},
            {"id": "intro", "page_cls": "sec-intro", "file": "00_introduction.md", "kind": "intro", "toc_num": "", "kicker": "Introduction", "title": "The Uninvited Guest", "running": "Introduction"},
            {"id": "ch01", "page_cls": "sec-c1", "file": "ch01_the_misunderstanding_of_jealousy.md", "kind": "chapter", "toc_num": "1", "kicker": "Chapter 1", "title": "The Misunderstanding of Jealousy", "running": "The Misunderstanding of Jealousy"},
            {"id": "ch02", "page_cls": "sec-c2", "file": "ch02_never_just_two.md", "kind": "chapter", "toc_num": "2", "kicker": "Chapter 2", "title": "Never Just Two", "running": "Never Just Two"},
            {"id": "ch03", "page_cls": "sec-c3", "file": "ch03_what_the_rival_mirrors_back.md", "kind": "chapter", "toc_num": "3", "kicker": "Chapter 3", "title": "What the Rival Mirrors Back", "running": "What the Rival Mirrors Back"},
            {"id": "ch04", "page_cls": "sec-c4", "file": "ch04_the_two_faces_of_insecurity.md", "kind": "chapter", "toc_num": "4", "kicker": "Chapter 4", "title": "The Two Faces of Insecurity", "running": "The Two Faces of Insecurity"},
            {"id": "ch05", "page_cls": "sec-c5", "file": "ch05_the_rival_who_lives_in_the_past.md", "kind": "chapter", "toc_num": "5", "kicker": "Chapter 5", "title": "The Rival Who Lives in the Past", "running": "The Rival Who Lives in the Past"},
            {"id": "ch06", "page_cls": "sec-c6", "file": "ch06_the_screen_as_panopticon.md", "kind": "chapter", "toc_num": "6", "kicker": "Chapter 6", "title": "The Screen as Panopticon", "running": "The Screen as Panopticon"},
            {"id": "ch07", "page_cls": "sec-c7", "file": "ch07_when_doubt_hardens_into_certainty.md", "kind": "chapter", "toc_num": "7", "kicker": "Chapter 7", "title": "When Doubt Hardens into Certainty", "running": "When Doubt Hardens into Certainty"},
            {"id": "ch08", "page_cls": "sec-c8", "file": "ch08_loving_without_guarantees.md", "kind": "chapter", "toc_num": "8", "kicker": "Chapter 8", "title": "Loving Without Guarantees", "running": "Loving Without Guarantees"},
            {"id": "epilogue", "page_cls": "sec-epilogue", "file": "09_epilogue.md", "kind": "epilogue", "toc_num": "", "kicker": "Epilogue", "title": "What Jealousy Teaches Us About Love", "running": "Epilogue"},
            {"id": "bibliography", "page_cls": "sec-bib", "file": "10_annotated_bibliography.md", "kind": "bib", "toc_num": "", "kicker": "", "title": "Annotated Bibliography", "running": "Annotated Bibliography"},
        ],
    },
}


def md_body_to_html(md_text: str, is_bib: bool = False) -> str:
    """Strip top # / ## headers (rendered by template) and convert body cleanly."""
    lines = md_text.splitlines()
    idx = 0
    while idx < len(lines) and (lines[idx].startswith("# ") or lines[idx].startswith("## ") or not lines[idx].strip()):
        idx += 1
    body_md = "\n".join(lines[idx:])

    body_md = re.sub(r"^\*\*\*$", "\n<DIVIDER_TOKEN>\n", body_md, flags=re.M)
    rendered = markdown.markdown(body_md, extensions=["extra"])
    rendered = rendered.replace("<p><DIVIDER_TOKEN></p>", '<div class="section-divider">· · ·</div>')
    rendered = rendered.replace("<DIVIDER_TOKEN>", '<div class="section-divider">· · ·</div>')
    rendered = re.sub(r"<br\s*/?>", "<br />", rendered)

    if is_bib:
        rendered = re.sub(r"^<p>", '<p class="bib-intro no-indent">', rendered, count=1)

        def format_bib_para(match):
            inner = match.group(1)
            if "<br />" in inner:
                cite, note = inner.split("<br />", 1)
                return (
                    f'<div class="bib-item">'
                    f'<p class="bib-citation">{cite.strip()}</p>'
                    f'<p class="bib-note">{note.strip()}</p>'
                    f'</div>'
                )
            return f'<div class="bib-item"><p class="bib-citation">{inner.strip()}</p></div>'

        rendered = re.sub(r"<p>(<strong>.*?)</p>", format_bib_para, rendered, flags=re.S)
    return rendered


def render_section_header(sec: dict, compact: bool = False) -> str:
    cls = "chapter-header compact" if compact else "chapter-header"
    kicker_html = f'<p class="chapter-kicker">{html.escape(sec["kicker"])}</p>' if sec["kicker"] else ""
    return (
        f'<div class="{cls}">'
        f'<div class="chapter-rule"></div>'
        f"{kicker_html}"
        f'<h1 class="chapter-title" data-running="{html.escape(sec["running"])}">{html.escape(sec["title"])}</h1>'
        f"</div>"
    )


def format_colophon(cfg: dict, kind: str, isbn: str = "") -> list[str]:
    lines = list(cfg["colophon_base"])
    if kind == "print":
        if isbn:
            lines.append(f'{cfg["colophon_print_isbn_prefix"]}{html.escape(isbn)}')
        lines.append(cfg["colophon_print_tail"])
    else:
        lines.append(cfg["colophon_epub_tail"])
    return lines


def assemble_print_html(cfg: dict, toc_page_map: dict, pad_final_blank: bool = False, isbn: str = "") -> str:
    parts = []

    # 1. Half-title (i) + Blank verso (ii) + Title page (iii) + Copyright (iv)
    parts.append(
        f'<section class="half-title-page"><p class="half-title">{html.escape(cfg["title"])}</p></section>'
    )
    parts.append('<section class="blank-verso">&nbsp;</section>')
    parts.append(
        f'<section class="title-page">'
        f'<p class="book-author-top">{html.escape(cfg["author"])}</p>'
        f'<h1 class="book-main-title">{html.escape(cfg["title"])}</h1>'
        f'<div class="title-rule"></div>'
        f'<p class="book-subtitle">{html.escape(cfg["subtitle"])}</p>'
        f'<p class="title-footer">{html.escape(cfg["author_cred"])}</p>'
        f"</section>"
    )
    colophon_html = "".join(f"<p>{line}</p>" for line in format_colophon(cfg, "print", isbn=isbn))
    parts.append(f'<section class="copyright-page">{colophon_html}</section>')

    # 2. Table of Contents (v)
    toc_items = []
    for sec in cfg["sections"]:
        spacer = " toc-spacer" if sec["kind"] in ("intro", "epilogue") else ""
        num_span = f'<span class="toc-num">{sec["toc_num"]}</span>' if sec["toc_num"] else '<span class="toc-num"></span>'
        label = (
            f'{sec["kicker"]}. {sec["title"]}'
            if sec["kind"] in ("intro", "epilogue")
            else sec["title"]
        )
        pg_label = toc_page_map.get(sec["id"], "000")
        toc_items.append(
            f'<li class="toc-item{spacer}"><a class="toc-link" href="#{sec["id"]}">'
            f"{num_span}"
            f'<span class="toc-label">{html.escape(label)}</span>'
            f'<span class="toc-page">{html.escape(pg_label)}</span>'
            f"</a></li>"
        )
    parts.append(
        f'<section class="toc-section">'
        f'<h2 class="toc-heading">{html.escape(cfg["toc_title"])}</h2>'
        f'<ul class="toc-list">{"".join(toc_items)}</ul>'
        f"</section>"
    )

    # 3. Manuscript Sections
    for sec in cfg["sections"]:
        raw = (cfg["dir"] / sec["file"]).read_text(encoding="utf-8")
        body_html = md_body_to_html(raw, is_bib=(sec["kind"] == "bib"))
        extra_cls = " bib-section" if sec["kind"] == "bib" else ""
        compact = sec["kind"] in ("authors_note", "bib")
        header = render_section_header(sec, compact=compact)
        parts.append(
            f'<section id="{sec["id"]}" class="{sec["page_cls"]}{extra_cls}">{header}{body_html}</section>'
        )

    # 4. About the Author
    about_body = "".join(f"<p>{p}</p>" for p in cfg["about_paras"])
    parts.append(
        f'<section id="about" class="sec-about about-author-section">'
        f'<div class="chapter-header compact">'
        f'<div class="chapter-rule"></div>'
        f'<h1 class="chapter-title" data-running="{html.escape(cfg["about_title"])}">{html.escape(cfg["about_title"])}</h1>'
        f"</div>"
        f"{about_body}"
        f"</section>"
    )

    if pad_final_blank:
        parts.append('<section class="blank-verso">&nbsp;</section>')

    return f"""<!DOCTYPE html>
<html lang="{cfg['lang']}">
<head>
  <meta charset="utf-8" />
  <title>{html.escape(cfg['title'])}</title>
  <link rel="stylesheet" href="print.css" />
</head>
<body>
{"".join(parts)}
</body>
</html>
"""


def find_first_anchor_pages(doc) -> dict:
    first_page = {}
    for idx, page in enumerate(doc.pages, start=1):
        for anchor in page.anchors.keys():
            if anchor not in first_page:
                first_page[anchor] = idx
    return first_page


def build_print_pdf(ed_key: str, isbn: str = "") -> dict:
    cfg = EDITIONS[ed_key]

    # Pass 1: discover exact physical page numbers of all anchors
    pass1_html = assemble_print_html(cfg, {}, pad_final_blank=False, isbn=isbn)
    doc1 = weasyprint.HTML(string=pass1_html, base_url=str(DESIGN)).render()
    first_pages_1 = find_first_anchor_pages(doc1)
    intro_phys = first_pages_1["intro"]

    # Build exact displayed TOC folio numbers
    toc_map = {}
    for sec in cfg["sections"]:
        phys = first_pages_1[sec["id"]]
        if sec["kind"] == "authors_note":
            toc_map[sec["id"]] = to_lower_roman(phys)
        else:
            toc_map[sec["id"]] = str(phys - intro_phys + 1)

    # Ensure even final PDF page count for KDP duplex printing
    pad_blank = (len(doc1.pages) % 2 == 1)

    # Pass 2: render final PDF with verified TOC page numbers
    pass2_html = assemble_print_html(cfg, toc_map, pad_final_blank=pad_blank, isbn=isbn)
    doc2 = weasyprint.HTML(string=pass2_html, base_url=str(DESIGN)).render()
    first_pages_2 = find_first_anchor_pages(doc2)

    for sec in cfg["sections"]:
        assert first_pages_1[sec["id"]] == first_pages_2[sec["id"]], (
            f"TOC pagination drift on {sec['id']}: {first_pages_1[sec['id']]} != {first_pages_2[sec['id']]}"
        )

    pdf_path = BUILD / cfg["pdf_name"]
    doc2.write_pdf(str(pdf_path))
    total_pages = len(doc2.pages)
    assert total_pages % 2 == 0, f"Expected even page count, got {total_pages}"

    print(f"[PDF] {pdf_path.name}: {total_pages} pages (5.5in x 8.5in, intro starts at physical p.{intro_phys})")
    print("  TOC Folios:", ", ".join(f"{s['id']}={toc_map[s['id']]}" for s in cfg["sections"]))
    return {"pages": total_pages, "toc_map": toc_map, "intro_phys": intro_phys}


def xhtml_wrap(title: str, lang: str, body: str) -> str:
    return f"""<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="{lang}" lang="{lang}">
<head>
  <meta charset="utf-8" />
  <title>{html.escape(title)}</title>
  <link rel="stylesheet" type="text/css" href="styles.css" />
</head>
<body>
{body}
</body>
</html>
"""


def build_epub3(ed_key: str) -> Path:
    cfg = EDITIONS[ed_key]
    epub_path = BUILD / cfg["epub_name"]
    book_uuid = f"urn:uuid:{uuid.uuid5(uuid.NAMESPACE_DNS, 'danieltommasi.psicologiadeloscelos.' + ed_key)}"
    modified = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    css_text = (DESIGN / "epub.css").read_text(encoding="utf-8")

    chapters_xhtml = []

    # 1. Title Page
    title_body = (
        f'<section class="title-page">'
        f'<p class="book-author-top">{html.escape(cfg["author"])}</p>'
        f'<h1 class="book-main-title">{html.escape(cfg["title"])}</h1>'
        f'<hr class="title-rule" />'
        f'<p class="book-subtitle">{html.escape(cfg["subtitle"])}</p>'
        f"</section>"
    )
    chapters_xhtml.append(("titlepage", cfg["title"], title_body, False))

    # 2. Copyright Page (clean digital edition — no paperback ISBN or bracket placeholders)
    copyright_body = '<section class="copyright-page">' + "".join(
        f"<p>{line}</p>" for line in format_colophon(cfg, "epub")
    ) + "</section>"
    chapters_xhtml.append(("copyright", "Copyright", copyright_body, False))

    # 3. Manuscript Sections
    for sec in cfg["sections"]:
        raw = (cfg["dir"] / sec["file"]).read_text(encoding="utf-8")
        body_html = md_body_to_html(raw, is_bib=(sec["kind"] == "bib"))
        kicker_html = f'<p class="chapter-kicker">{html.escape(sec["kicker"])}</p>' if sec["kicker"] else ""
        header = (
            f'<div class="chapter-header">'
            f'<hr class="chapter-rule" />'
            f"{kicker_html}"
            f'<h1 class="chapter-title">{html.escape(sec["title"])}</h1>'
            f"</div>"
        )
        toc_label = (
            f'{sec["toc_num"]}. {sec["title"]}'
            if sec["toc_num"]
            else (f'{sec["kicker"]}. {sec["title"]}' if sec["kind"] in ("intro", "epilogue") else sec["title"])
        )
        chapters_xhtml.append((sec["id"], toc_label, f"<section>{header}{body_html}</section>", True))

    # 4. About the Author
    about_body = (
        f'<section class="about-author">'
        f'<div class="chapter-header">'
        f'<hr class="chapter-rule" />'
        f'<h1 class="chapter-title">{html.escape(cfg["about_title"])}</h1>'
        f"</div>"
        + "".join(f"<p>{p}</p>" for p in cfg["about_paras"])
        + "</section>"
    )
    chapters_xhtml.append(("about", cfg["about_title"], about_body, True))

    # Build nav.xhtml (EPUB 3 navigation document, also included in spine after Copyright)
    nav_lis = "\n".join(
        f'        <li><a href="{cid}.xhtml">{html.escape(label)}</a></li>'
        for cid, label, _, in_toc in chapters_xhtml
        if in_toc
    )
    nav_xhtml = f"""<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="{cfg['lang']}" lang="{cfg['lang']}">
<head>
  <meta charset="utf-8" />
  <title>{html.escape(cfg['toc_title'])}</title>
  <link rel="stylesheet" type="text/css" href="styles.css" />
</head>
<body>
  <nav epub:type="toc" id="toc">
    <h1>{html.escape(cfg['toc_title'])}</h1>
    <ol>
{nav_lis}
    </ol>
  </nav>
</body>
</html>
"""

    # Build NCX for backwards compatibility with older Kindle devices
    ncx_points = []
    play_order = 1
    for cid, label, _, in_toc in chapters_xhtml:
        if in_toc:
            ncx_points.append(
                f'    <navPoint id="navPoint-{play_order}" playOrder="{play_order}">'
                f'<navLabel><text>{html.escape(label)}</text></navLabel>'
                f'<content src="{cid}.xhtml" />'
                f"</navPoint>"
            )
            play_order += 1

    toc_ncx = f"""<?xml version="1.0" encoding="utf-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="{book_uuid}" />
    <meta name="dtb:depth" content="1" />
    <meta name="dtb:totalPageCount" content="0" />
    <meta name="dtb:maxPageNumber" content="0" />
  </head>
  <docTitle><text>{html.escape(cfg['title'])}</text></docTitle>
  <navMap>
{chr(10).join(ncx_points)}
  </navMap>
</ncx>
"""

    # Build content.opf — place nav.xhtml in spine right after copyright
    manifest_items = [
        '    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav" />',
        '    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml" />',
        '    <item id="css" href="styles.css" media-type="text/css" />',
    ]
    spine_items = []
    for cid, _, _, _ in chapters_xhtml:
        manifest_items.append(f'    <item id="{cid}" href="{cid}.xhtml" media-type="application/xhtml+xml" />')
        spine_items.append(f'    <itemref idref="{cid}" />')
        if cid == "copyright":
            spine_items.append('    <itemref idref="nav" />')

    full_title = f'{cfg["title"]}: {cfg["subtitle"]}'
    content_opf = f"""<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="BookId" xml:lang="{cfg['lang']}">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="BookId">{book_uuid}</dc:identifier>
    <dc:title>{html.escape(full_title)}</dc:title>
    <dc:creator>{html.escape(cfg['author'])}</dc:creator>
    <dc:language>{cfg['lang']}</dc:language>
    <meta property="dcterms:modified">{modified}</meta>
  </metadata>
  <manifest>
{chr(10).join(manifest_items)}
  </manifest>
  <spine toc="ncx">
{chr(10).join(spine_items)}
  </spine>
</package>
"""

    container_xml = """<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml" />
  </rootfiles>
</container>
"""

    with zipfile.ZipFile(epub_path, "w") as zf:
        zf.writestr("mimetype", "application/epub+zip", compress_type=zipfile.ZIP_STORED)
        zf.writestr("META-INF/container.xml", container_xml, compress_type=zipfile.ZIP_DEFLATED)
        zf.writestr("OEBPS/content.opf", content_opf, compress_type=zipfile.ZIP_DEFLATED)
        zf.writestr("OEBPS/nav.xhtml", nav_xhtml, compress_type=zipfile.ZIP_DEFLATED)
        zf.writestr("OEBPS/toc.ncx", toc_ncx, compress_type=zipfile.ZIP_DEFLATED)
        zf.writestr("OEBPS/styles.css", css_text, compress_type=zipfile.ZIP_DEFLATED)
        for cid, label, body, _ in chapters_xhtml:
            zf.writestr(
                f"OEBPS/{cid}.xhtml",
                xhtml_wrap(label, cfg["lang"], body),
                compress_type=zipfile.ZIP_DEFLATED,
            )

    print(f"[EPUB] {epub_path.name} generated.")
    return epub_path


def main():
    import argparse
    parser = argparse.ArgumentParser(description="Build KDP print PDFs and EPUB 3 files.")
    parser.add_argument("--isbn-es", default="9798148776543", help="Assigned KDP Paperback ISBN for Spanish edition")
    parser.add_argument("--isbn-en", default="9798149120253", help="Assigned KDP Paperback ISBN for English edition")
    args = parser.parse_args()

    isbns = {"es": args.isbn_es.strip(), "en": args.isbn_en.strip()}
    for ed in ("es", "en"):
        info = build_print_pdf(ed, isbn=isbns[ed])
        pages = info["pages"]
        build_epub3(ed)
        spine_in = pages * 0.0025
        spine_mm = pages * 0.0635
        wrap_w_in = 11.25 + spine_in
        wrap_w_mm = wrap_w_in * 25.4
        print(
            f"  -> KDP Cream Spine ({ed.upper()}): {spine_in:.4f} in ({spine_mm:.2f} mm) | "
            f"Full Wrap: {wrap_w_in:.4f} x 8.7500 in ({wrap_w_mm:.2f} x {8.75*25.4:.2f} mm) | "
            f"300 DPI: {round(wrap_w_in*300)} x {round(8.75*300)} px"
        )

    for ed in ("es", "en"):
        epub_path = BUILD / EDITIONS[ed]["epub_name"]
        try:
            res = subprocess.run(["epubcheck", str(epub_path)], capture_output=True, text=True)
        except OSError:
            # Some installs ship epubcheck only as a jar (the wrapper is not executable).
            res = subprocess.run(
                ["java", "-jar", "/usr/share/java/epubcheck.jar", str(epub_path)],
                capture_output=True, text=True,
            )
        print(f"[EPUBCHECK {ed.upper()}] exit={res.returncode}")
        if res.stderr:
            print(res.stderr.strip()[:600])
        if res.stdout:
            print(res.stdout.strip()[:600])


if __name__ == "__main__":
    main()
