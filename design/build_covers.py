#!/usr/bin/env python3
"""
KDP Print Paperback Wrap (PDF) & Kindle eBook Cover (1600x2560 JPG) generator
for Daniel Tommasi's bilingual book on jealousy.

Supports three unified editorial art directions (a, b, c) and two modes:
  --preview          Generate side-by-side ES & EN visual comparison boards (with Amazon thumbnail test)
  --build {a,b,c}    Generate final KDP-ready Paperback Wrap PDFs & Kindle 1600x2560 JPGs in build/
"""

import argparse
import html
import subprocess
import tempfile
from pathlib import Path

from PIL import Image
import weasyprint

ROOT = Path(__file__).resolve().parent.parent
DESIGN = ROOT / "design"
ASSETS = DESIGN / "assets"
BUILD = ROOT / "build"
BUILD.mkdir(exist_ok=True)

BLEED_IN = 0.125
TRIM_W_IN = 5.5
TRIM_H_IN = 8.5

EDITIONS = {
    "es": {
        "lang": "es",
        "pages": 164,
        "spine_in": 164 * 0.0025,  # 0.4100"
        "author": "DANIEL TOMMASI",
        "title_plain": "Psicología de las personas celosas",
        "title_lines_centered": ["Psicología", "de las personas", "celosas"],
        "title_lines_left": ["Psicología", "de las personas", "celosas"],
        "kicker": "",
        "subtitle_lines": [
            "El deseo, el miedo a la pérdida",
            "y la lógica oculta del control",
        ],
        "spine_title": "Psicología de las personas celosas",
        "back_lead": "Nadie decide volverse celoso. Un día la duda entra en una habitación y cambia la temperatura del vínculo.",
        "back_paras": [
            "Durante generaciones, los celos fueron celebrados como prueba de amor intenso. Hoy suelen despacharse con la misma prisa como defecto moral o señal de toxicidad. Ninguna de las dos caricaturas explica lo que ocurre de verdad cuando el miedo a perder a quien amamos empieza a gobernar nuestros pensamientos.",
            "Con una mirada lúcida, cercana y libre de recetas fáciles, el psicólogo Daniel Tommasi recorre la arquitectura oculta de una emoción tan universal como incómoda. A través de escenas reconocibles de la vida cotidiana, en diálogo con el psicoanálisis clásico y contemporáneo, la teoría del apego, la investigación psicológica y la literatura, este libro muestra por qué los celos no hablan solo de fidelidad, sino de deseo, fragilidad, comparación y control.",
            "Desde los celos silenciosos del apego evitativo hasta la obsesión por el pasado de la pareja, desde la vigilancia en redes sociales hasta la frontera entre la duda y la certeza destructiva, <em>Psicología de las personas celosas</em> ofrece un mapa honesto para entender qué pide realmente el miedo a la pérdida y cómo amar sin transformar el vínculo en una cárcel.",
        ],
        "back_bio": "<strong>Daniel Tommasi</strong> es licenciado en Psicología, psicoterapeuta y escritor. En su trabajo clínico y en sus ensayos explora los vínculos contemporáneos, la memoria, el deseo y las emociones incómodas de la vida cotidiana. Escribe regularmente en su newsletter <em>El Reflejo</em>.",
        "pdf_out": "portada_psicologia_de_las_personas_celosas_kdp_print.pdf",
        "kindle_out": "portada_psicologia_de_las_personas_celosas_kindle.jpg",
    },
    "en": {
        "lang": "en-US",
        "pages": 164,
        "spine_in": 164 * 0.0025,  # 0.4100"
        "author": "DANIEL TOMMASI",
        "title_plain": "Inside the Psychology of Jealous People",
        "title_lines_centered": ["Psychology of", "Jealous People"],
        "title_lines_left": ["Psychology", "of Jealous", "People"],
        "kicker": "INSIDE THE",
        "subtitle_lines": [
            "Desire, Fear of Loss, and the",
            "Hidden Logic of Control",
        ],
        "spine_title": "Inside the Psychology of Jealous People",
        "back_lead": "Nobody decides to become jealous. One ordinary evening, doubt walks into the room and changes the temperature of everything.",
        "back_paras": [
            "For generations, jealousy was romanticized as proof of passion. Today it is dismissed just as quickly as a character flaw or a sign of toxicity. Neither shortcut explains what actually happens inside a person’s mind when the fear of losing someone begins to run their days.",
            "Writing with clinical rigor, literary clarity, and zero moralizing, psychologist Daniel Tommasi examines the hidden logic behind one of our most universal and least understood emotions. Moving from recognizable everyday scenes to classical and contemporary psychoanalysis, attachment research, empirical psychology, and literature, he shows why jealousy is rarely only about infidelity, and why it speaks just as loudly about desire, comparison, wounded pride, and the hunger for control.",
            "From the quiet withdrawal of avoidant insecurity to the ghosts of retroactive jealousy, from the feedback loops of social media surveillance to the fragile border between doubt and destructive certainty, <em>Inside the Psychology of Jealous People</em> offers an honest map for understanding jealousy without turning intimacy into a cage.",
        ],
        "back_bio": "<strong>Daniel Tommasi</strong> is a licensed psychologist, psychotherapist, and writer. In his clinical practice and essays, he explores contemporary relationships, memory, desire, and the quieter fractures of everyday emotional life. He writes regularly in his newsletter, <em>El Reflejo</em>.",
        "pdf_out": "cover_inside_the_psychology_of_jealous_people_kdp_print.pdf",
        "kindle_out": "cover_inside_the_psychology_of_jealous_people_kindle.jpg",
    },
}


def load_triad_svg() -> str:
    svg_path = ASSETS / "triad_profiles.svg"
    raw = svg_path.read_text(encoding="utf-8")
    # Ensure responsive sizing when embedded inline
    raw = raw.replace("<svg ", '<svg class="art-svg triad-svg" ', 1)
    return raw


def svg_geometry_triad() -> str:
    """Option B: Minimalist architectural geometry — two overlapping circles + displaced terracotta orbit."""
    return """<svg class="art-svg geom-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 270">
  <!-- Subtle architectural axis hairline -->
  <line x1="22" y1="138" x2="338" y2="138" stroke="#D5CEC2" stroke-width="0.9" />
  <!-- Left form: deep matte charcoal -->
  <circle cx="134" cy="138" r="82" fill="#181A1C" />
  <!-- Right form: warm muted stone, slightly overlapping -->
  <circle cx="222" cy="138" r="82" fill="#C9C0B1" fill-opacity="0.90" />
  <!-- Overlapping lens emphasis in quiet warm slate-stone -->
  <defs>
    <clipPath id="clipLeft"><circle cx="134" cy="138" r="82" /></clipPath>
  </defs>
  <circle cx="222" cy="138" r="82" fill="#5D5952" clip-path="url(#clipLeft)" />
  <!-- The unseen third: crisp displaced terracotta ring + subtle focal point -->
  <circle cx="178" cy="112" r="82" fill="none" stroke="#A33D2E" stroke-width="2.4" />
  <circle cx="178" cy="138" r="4.2" fill="#A33D2E" />
</svg>"""


def svg_nocturne_reflection() -> str:
    """Option C: Nocturne / El Reflejo — mirror axis with displaced concentric arcs & terracotta rift."""
    return """<svg class="art-svg refl-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 280">
  <!-- Subtle horizontal horizon -->
  <line x1="40" y1="142" x2="320" y2="142" stroke="#2B3B4B" stroke-width="0.8" />
  <!-- Vertical mirror line ("El Reflejo") -->
  <line x1="180" y1="18" x2="180" y2="262" stroke="#6B7E91" stroke-width="1.0" />
  <!-- Left side: steady ivory semicircle & quiet inner arc -->
  <path d="M 180 56 A 86 86 0 0 0 180 228 Z" fill="#EFE9DD" fill-opacity="0.92" />
  <path d="M 180 86 A 56 56 0 0 0 180 198" fill="none" stroke="#16212C" stroke-width="1.4" />
  <!-- Right side: mirrored reflection subtly displaced upward & hollowed -->
  <path d="M 180 42 A 86 86 0 0 1 180 214" fill="none" stroke="#8FA1B3" stroke-width="1.5" />
  <path d="M 180 68 A 60 60 0 0 1 180 188 Z" fill="#233242" />
  <!-- The third gaze / terracotta fracture curving across the mirror -->
  <circle cx="194" cy="132" r="64" fill="none" stroke="#CC6B49" stroke-width="2.2" />
  <circle cx="180" cy="142" r="4.0" fill="#CC6B49" />
</svg>"""


PALETTES = {
    "a": {
        "name_es": "Propuesta A · El tercero imaginado",
        "name_en": "Option A · The Imagined Third",
        "bg": "#F3EFE6",
        "ink": "#181A1C",
        "muted": "#5A544B",
        "sub": "#3F3B35",
        "accent": "#A33D2E",
        "rule_soft": "#D4CCC0",
        "spine_bg": "#F3EFE6",
        "spine_ink": "#181A1C",
        "spine_muted": "#5A544B",
        "barcode_bg": "#ECE7DC",
    },
    "b": {
        "name_es": "Propuesta B · Geometría del tercero",
        "name_en": "Option B · Geometry of the Third",
        "bg": "#F3EFE6",
        "ink": "#181A1C",
        "muted": "#5E584F",
        "sub": "#433F39",
        "accent": "#A33D2E",
        "rule_soft": "#D4CCC0",
        "spine_bg": "#181A1C",
        "spine_ink": "#F3EFE6",
        "spine_muted": "#C8C0B4",
        "barcode_bg": "#ECE7DC",
    },
    "c": {
        "name_es": "Propuesta C · Nocturno / El Reflejo",
        "name_en": "Option C · Nocturne / The Reflection",
        "bg": "#16212C",
        "ink": "#F3EEE4",
        "muted": "#A2B0BE",
        "sub": "#D5DCE3",
        "accent": "#CC6B49",
        "rule_soft": "#2A3A4A",
        "spine_bg": "#121B24",
        "spine_ink": "#F3EEE4",
        "spine_muted": "#9AA8B6",
        "barcode_bg": "#1D2B39",
    },
    "mirror": {
        "name_es": "Edición Final · El Reflejo",
        "name_en": "Final Edition · The Mirror Seam",
        "bg": "#162029",
        "ink": "#F2ECE0",
        "muted": "#C4BCAE",
        "sub": "#DFD7C9",
        "accent": "#C97854",
        "rule_soft": "#344452",
        "spine_bg": "none",
        "spine_ink": "#F2ECE0",
        "spine_muted": "#C4BCAE",
        "barcode_bg": "rgba(29, 42, 54, 0.72)",
    },
}


def build_front_panel_html(ed_key: str, style: str, is_kindle: bool = False) -> str:
    ed = EDITIONS[ed_key]
    subtitle_html = "<br />".join(html.escape(l) for l in ed["subtitle_lines"])
    kicker_html = f'<p class="cover-kicker">{html.escape(ed["kicker"])}</p>' if ed["kicker"] else ""

    if style == "mirror":
        title_html = "<br />".join(html.escape(l) for l in ed["title_lines_centered"])
        extra_cls = f"front-mirror lang-{ed_key}" + (" is-kindle" if is_kindle else "")
        return f"""
        <div class="front-inner {extra_cls}">
          <div class="mirror-top-block">
            <p class="mirror-author">{html.escape(ed["author"])}</p>
            {kicker_html}
            <h1 class="cover-title">{title_html}</h1>
            <div class="cover-rule"></div>
            <p class="cover-subtitle">{subtitle_html}</p>
          </div>
        </div>
        """

    if style == "a":
        title_html = "<br />".join(html.escape(l) for l in ed["title_lines_centered"])
        art_html = load_triad_svg()
        extra_cls = f"front-a lang-{ed_key}" + (" is-kindle" if is_kindle else "")
        return f"""
        <div class="front-inner {extra_cls}">
          <div class="top-block">
            {kicker_html}
            <h1 class="cover-title">{title_html}</h1>
            <div class="cover-rule"></div>
            <p class="cover-subtitle">{subtitle_html}</p>
          </div>
          <div class="art-block">{art_html}</div>
          <div class="bottom-block">
            <p class="cover-author">{html.escape(ed["author"])}</p>
          </div>
        </div>
        """

    if style == "b":
        title_html = "<br />".join(html.escape(l) for l in ed["title_lines_left"])
        art_html = svg_geometry_triad()
        extra_cls = f"front-b lang-{ed_key}" + (" is-kindle" if is_kindle else "")
        return f"""
        <div class="front-inner {extra_cls}">
          <div class="top-block-left">
            <p class="cover-author-top">{html.escape(ed["author"])}</p>
            <div class="cover-rule-left"></div>
            {kicker_html}
            <h1 class="cover-title-left">{title_html}</h1>
            <p class="cover-subtitle-left">{subtitle_html}</p>
          </div>
          <div class="art-block-b">{art_html}</div>
        </div>
        """

    # style == "c"
    title_html = "<br />".join(html.escape(l) for l in ed["title_lines_centered"])
    art_html = svg_nocturne_reflection()
    extra_cls = f"front-c lang-{ed_key}" + (" is-kindle" if is_kindle else "")
    return f"""
    <div class="front-inner {extra_cls}">
      <div class="nocturne-frame"></div>
      <div class="top-block">
        {kicker_html}
        <h1 class="cover-title">{title_html}</h1>
        <div class="cover-rule"></div>
        <p class="cover-subtitle">{subtitle_html}</p>
      </div>
      <div class="art-block-c">{art_html}</div>
      <div class="bottom-block">
        <p class="cover-author">{html.escape(ed["author"])}</p>
      </div>
    </div>
    """


def build_back_panel_html(ed_key: str, style: str, show_barcode_guide: bool = False) -> str:
    ed = EDITIONS[ed_key]
    paras_html = "".join(f"<p class='back-p'>{p}</p>" for p in ed["back_paras"])
    frame_html = '<div class="nocturne-frame"></div>' if style == "c" else ""
    barcode_guide = (
        '<div class="barcode-guide">KDP ISBN BARCODE<br/>2.00" × 1.20"</div>'
        if show_barcode_guide
        else ""
    )
    return f"""
    <div class="back-inner back-{style}">
      {frame_html}
      <div class="back-copy">
        <div class="back-top-rule"></div>
        <p class="back-lead">{html.escape(ed["back_lead"])}</p>
        {paras_html}
      </div>
      <div class="back-footer">
        <div class="back-bio-wrap">
          <div class="back-bio-rule"></div>
          <p class="back-bio">{ed["back_bio"]}</p>
        </div>
        {barcode_guide}
      </div>
    </div>
    """


def build_spine_panel_html(ed_key: str, style: str) -> str:
    ed = EDITIONS[ed_key]
    p = PALETTES[style]
    # Pure SVG spine guarantees 100% crisp vertical rotation and exact mathematical centering in WeasyPrint
    spine_w_pt = ed["spine_in"] * 72.0
    total_h_pt = (TRIM_H_IN + 2 * BLEED_IN) * 72.0
    cx = spine_w_pt / 2.0
    # Reading top-to-bottom (standard US/UK & KDP uniform): rotate(90) around center
    return f"""
    <svg class="spine-svg" xmlns="http://www.w3.org/2000/svg"
         width="{spine_w_pt:.3f}pt" height="{total_h_pt:.3f}pt"
         viewBox="0 0 {spine_w_pt:.3f} {total_h_pt:.3f}">
      <rect x="0" y="0" width="{spine_w_pt:.3f}" height="{total_h_pt:.3f}" fill="{p['spine_bg']}" />
      <!-- Subtle vertical fold hairlines only on light spine? No, KDP forbids visible fold marks; keep 100% clean -->
      <g transform="translate({cx:.3f}, 68) rotate(90)">
        <text x="0" y="2.6" font-family="Lato" font-size="7.2" font-weight="400"
              letter-spacing="1.8" fill="{p['spine_muted']}" text-anchor="start">{html.escape(ed["author"])}</text>
      </g>
      <g transform="translate({cx:.3f}, {total_h_pt * 0.52:.2f}) rotate(90)">
        <text x="0" y="3.3" font-family="EB Garamond" font-size="10.2" font-weight="600"
              letter-spacing="0.2" fill="{p['spine_ink']}" text-anchor="middle">{html.escape(ed["spine_title"])}</text>
      </g>
      <!-- Minimalist publisher mark at base of spine -->
      <circle cx="{cx:.3f}" cy="{total_h_pt - 56:.2f}" r="2.8" fill="{p['accent']}" />
    </svg>
    """


def cover_css(style: str, page_w_in: float, page_h_in: float, spine_in: float = 0.0, is_wrap: bool = False) -> str:
    p = PALETTES[style]
    return f"""
    @page {{
      size: {page_w_in:.4f}in {page_h_in:.4f}in;
      margin: 0;
    }}
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    html, body {{
      width: {page_w_in:.4f}in;
      height: {page_h_in:.4f}in;
      background: {p['bg']};
      color: {p['ink']};
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
    }}

    /* Full paperback wrap layout */
    .wrap-canvas {{
      position: relative;
      width: {page_w_in:.4f}in;
      height: {page_h_in:.4f}in;
      background: {p['bg']};
    }}
    .panel-back {{
      position: absolute;
      left: {BLEED_IN:.4f}in;
      top: {BLEED_IN:.4f}in;
      width: {TRIM_W_IN:.4f}in;
      height: {TRIM_H_IN:.4f}in;
    }}
    .panel-spine {{
      position: absolute;
      left: {BLEED_IN + TRIM_W_IN:.4f}in;
      top: 0;
      width: {spine_in:.4f}in;
      height: {page_h_in:.4f}in;
    }}
    .spine-svg {{
      display: block;
      width: {spine_in:.4f}in;
      height: {page_h_in:.4f}in;
    }}
    .panel-front {{
      position: absolute;
      left: {BLEED_IN + TRIM_W_IN + spine_in:.4f}in;
      top: {BLEED_IN:.4f}in;
      width: {TRIM_W_IN:.4f}in;
      height: {TRIM_H_IN:.4f}in;
    }}

    /* Standalone front cover (Kindle or Preview) */
    .standalone-front {{
      position: relative;
      width: 100%;
      height: 100%;
      background: {p['bg']};
    }}

    /* ---- FRONT DESIGN COMMONS ---- */
    .front-inner {{
      position: relative;
      width: 100%;
      height: 100%;
    }}

    /* ---- OPTION A: THE IMAGINED THIRD (Centered literary + Triad SVG) ---- */
    .front-a {{
      padding: 0.72in 0.56in 0.56in 0.56in;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      text-align: center;
    }}
    .front-a.is-kindle {{
      padding: 0.78in 0.56in 0.60in 0.56in;
    }}
    .front-a .top-block {{
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }}
    .front-a .cover-kicker {{
      font-family: "Lato", sans-serif;
      font-weight: 600;
      font-size: 10.5pt;
      letter-spacing: 0.30em;
      text-transform: uppercase;
      color: {p['accent']};
      margin-bottom: 0.14in;
    }}
    .front-a .cover-title {{
      font-family: "EB Garamond", serif;
      font-weight: 600;
      font-size: 33pt;
      line-height: 1.07;
      letter-spacing: -0.012em;
      color: {p['ink']};
      white-space: nowrap;
    }}
    .front-a.lang-en .cover-title {{
      font-size: 37.5pt;
      line-height: 1.08;
      white-space: nowrap;
    }}
    .front-a .cover-rule {{
      width: 0.85in;
      height: 1.3pt;
      background: {p['accent']};
      margin: 0.26in auto 0.22in auto;
    }}
    .front-a .cover-subtitle {{
      font-family: "EB Garamond", serif;
      font-style: italic;
      font-weight: 400;
      font-size: 13.2pt;
      line-height: 1.36;
      color: {p['sub']};
    }}
    .front-a .art-block {{
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 0.16in;
      margin-bottom: 0.08in;
    }}
    .front-a .triad-svg {{
      width: 2.86in;
      height: auto;
      display: block;
    }}
    .front-a.is-kindle .triad-svg {{
      width: 2.96in;
    }}
    .front-a .bottom-block {{
      width: 100%;
      text-align: center;
    }}
    .front-a .cover-author {{
      font-family: "Lato", sans-serif;
      font-weight: 500;
      font-size: 10pt;
      letter-spacing: 0.28em;
      color: {p['muted']};
    }}

    /* ---- OPTION B: GEOMETRY OF THE THIRD (Swiss asymmetric + Lato Bold + Circles SVG) ---- */
    .front-b {{
      padding: 0.64in 0.56in 0.64in 0.62in;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: flex-start;
      text-align: left;
    }}
    .front-b.is-kindle {{
      padding: 0.72in 0.56in 0.68in 0.62in;
    }}
    .front-b .top-block-left {{
      width: 100%;
    }}
    .front-b .cover-author-top {{
      font-family: "Lato", sans-serif;
      font-weight: 600;
      font-size: 9.8pt;
      letter-spacing: 0.26em;
      color: {p['muted']};
      margin-bottom: 0.18in;
    }}
    .front-b .cover-rule-left {{
      width: 0.68in;
      height: 2.2pt;
      background: {p['accent']};
      margin-bottom: 0.28in;
    }}
    .front-b .cover-kicker {{
      font-family: "Lato", sans-serif;
      font-weight: 700;
      font-size: 11pt;
      letter-spacing: 0.28em;
      color: {p['accent']};
      margin-bottom: 0.10in;
    }}
    .front-b .cover-title-left {{
      font-family: "Lato", sans-serif;
      font-weight: 700;
      font-size: 35.5pt;
      line-height: 1.07;
      letter-spacing: -0.02em;
      color: {p['ink']};
      margin-bottom: 0.24in;
      white-space: nowrap;
    }}
    .front-b.lang-en .cover-title-left {{
      font-size: 39pt;
      line-height: 1.04;
      white-space: nowrap;
    }}
    .front-b .cover-subtitle-left {{
      font-family: "EB Garamond", serif;
      font-style: italic;
      font-weight: 400;
      font-size: 13.8pt;
      line-height: 1.36;
      color: {p['sub']};
    }}
    .front-b .art-block-b {{
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      padding-top: 0.08in;
    }}
    .front-b .geom-svg {{
      width: 4.25in;
      height: auto;
      display: block;
    }}

    /* ---- OPTION C: NOCTURNE / EL REFLEJO (Deep Slate + Ivory + Terracotta Mirror) ---- */
    .front-c {{
      padding: 0.78in 0.58in 0.62in 0.58in;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      text-align: center;
    }}
    .front-c.is-kindle {{
      padding: 0.86in 0.58in 0.66in 0.58in;
    }}
    .nocturne-frame {{
      position: absolute;
      left: 0.36in;
      right: 0.36in;
      top: 0.36in;
      bottom: 0.36in;
      border: 0.6pt solid {p['rule_soft']};
      pointer-events: none;
    }}
    .front-c .top-block {{
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }}
    .front-c .cover-kicker {{
      font-family: "Lato", sans-serif;
      font-weight: 600;
      font-size: 10.2pt;
      letter-spacing: 0.32em;
      color: {p['accent']};
      margin-bottom: 0.14in;
    }}
    .front-c .cover-title {{
      font-family: "EB Garamond", serif;
      font-weight: 500;
      font-size: 32.5pt;
      line-height: 1.07;
      letter-spacing: -0.01em;
      color: {p['ink']};
      white-space: nowrap;
    }}
    .front-c.lang-en .cover-title {{
      font-size: 37pt;
      line-height: 1.08;
      white-space: nowrap;
    }}
    .front-c .cover-rule {{
      width: 0.85in;
      height: 1.3pt;
      background: {p['accent']};
      margin: 0.26in auto 0.22in auto;
    }}
    .front-c .cover-subtitle {{
      font-family: "EB Garamond", serif;
      font-style: italic;
      font-weight: 400;
      font-size: 13pt;
      line-height: 1.36;
      color: {p['sub']};
    }}
    .front-c .art-block-c {{
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }}
    .front-c .refl-svg {{
      width: 3.45in;
      height: auto;
      display: block;
    }}
    .front-c .cover-author {{
      font-family: "Lato", sans-serif;
      font-weight: 400;
      font-size: 9.8pt;
      letter-spacing: 0.30em;
      color: {p['muted']};
    }}

    /* ---- FINAL STYLE: MIRROR SEAM (Full-bleed gouache painting + crisp top-aligned editorial type) ---- */
    .mirror-bg-back-spine {{
      position: absolute;
      left: 0;
      top: 0;
      width: {BLEED_IN + TRIM_W_IN + spine_in:.4f}in;
      height: {page_h_in:.4f}in;
      object-fit: cover;
      display: block;
    }}
    .mirror-bg-front-print {{
      position: absolute;
      left: {BLEED_IN + TRIM_W_IN + spine_in:.4f}in;
      top: 0;
      width: {TRIM_W_IN + BLEED_IN:.4f}in;
      height: {page_h_in:.4f}in;
      object-fit: cover;
      display: block;
    }}
    .mirror-bg-standalone {{
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }}
    .front-mirror {{
      padding: 0.56in 0.50in 0 0.50in;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }}
    .front-mirror.is-kindle {{
      padding: 0.62in 0.50in 0 0.50in;
    }}
    .front-mirror .mirror-top-block {{
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }}
    .front-mirror .mirror-author {{
      font-family: "Lato", sans-serif;
      font-weight: 500;
      font-size: 9.2pt;
      letter-spacing: 0.32em;
      color: {p['muted']};
      margin-bottom: 0.28in;
    }}
    .front-mirror.lang-en .mirror-author {{
      margin-bottom: 0.32in;
    }}
    .front-mirror .cover-kicker {{
      font-family: "Lato", sans-serif;
      font-weight: 600;
      font-size: 10pt;
      letter-spacing: 0.34em;
      text-transform: uppercase;
      color: {p['accent']};
      margin-bottom: 0.10in;
    }}
    .front-mirror .cover-title {{
      font-family: "EB Garamond", serif;
      font-weight: 600;
      font-size: 34.5pt;
      line-height: 1.05;
      letter-spacing: -0.01em;
      color: {p['ink']};
      white-space: nowrap;
    }}
    .front-mirror.lang-en .cover-title {{
      font-size: 38.5pt;
      line-height: 1.06;
      white-space: nowrap;
    }}
    .front-mirror .cover-rule {{
      width: 0.78in;
      height: 1.2pt;
      background: {p['accent']};
      margin: 0.22in auto 0.18in auto;
    }}
    .front-mirror .cover-subtitle {{
      font-family: "EB Garamond", serif;
      font-style: italic;
      font-weight: 400;
      font-size: 13pt;
      line-height: 1.35;
      color: {p['sub']};
    }}

    /* ---- BACK COVER (KDP safe margins: 0.55in side, 2.00"x1.20" barcode reserved bottom-right) ---- */
    .back-inner {{
      position: relative;
      width: 100%;
      height: 100%;
      padding: 0.68in 0.58in 0.42in 0.58in;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }}
    .back-c {{
      padding: 0.74in 0.64in 0.48in 0.64in;
    }}
    .back-top-rule {{
      width: 0.62in;
      height: 1.5pt;
      background: {p['accent']};
      margin-bottom: 0.20in;
    }}
    .back-lead {{
      font-family: "EB Garamond", serif;
      font-weight: 600;
      font-size: 12.2pt;
      line-height: 1.36;
      color: {p['ink']};
      margin-bottom: 0.16in;
    }}
    .back-p {{
      font-family: "EB Garamond", serif;
      font-weight: 400;
      font-size: 10.1pt;
      line-height: 1.44;
      color: {p['sub']};
      margin-bottom: 0.12in;
      text-align: left;
    }}
    .back-footer {{
      position: relative;
      width: 100%;
      min-height: 1.40in;
      display: flex;
      align-items: flex-end;
    }}
    /* Keep bio strictly on the left 2.15in so bottom-right 2.00"x1.20" (+0.25" margins) stays 100% clear for KDP barcode */
    .back-bio-wrap {{
      width: 2.15in;
    }}
    .back-bio-rule {{
      width: 0.42in;
      height: 1pt;
      background: {p['rule_soft']};
      margin-bottom: 0.10in;
    }}
    .back-bio {{
      font-family: "Lato", sans-serif;
      font-weight: 400;
      font-size: 7.4pt;
      line-height: 1.48;
      color: {p['muted']};
    }}
    .back-bio strong {{
      font-weight: 700;
      color: {p['ink']};
    }}
    .barcode-guide {{
      position: absolute;
      right: -0.33in;
      bottom: -0.17in;
      width: 2.00in;
      height: 1.20in;
      border: 0.75pt dashed {p['accent']};
      background: {p['barcode_bg']};
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-family: "Lato", sans-serif;
      font-size: 7pt;
      letter-spacing: 0.08em;
      color: {p['muted']};
    }}
    """


def render_front_png(ed_key: str, style: str, out_png: Path, dpi: int = 220, is_kindle: bool = False) -> None:
    w_in = TRIM_W_IN
    h_in = 8.80 if is_kindle else TRIM_H_IN  # 1:1.6 ratio for Kindle (5.5 x 8.8)
    css = cover_css(style, w_in, h_in, is_wrap=False)
    bg_img_html = ""
    if style == "mirror":
        art_file = (
            ASSETS / "cover_art_mirror_seam_kindle.png"
            if is_kindle
            else ASSETS / "cover_art_mirror_seam_print.png"
        )
        bg_img_html = f'<img class="mirror-bg-standalone" src="file://{art_file.resolve()}" />'
    body = f'<div class="standalone-front">{bg_img_html}{build_front_panel_html(ed_key, style, is_kindle=is_kindle)}</div>'
    doc_html = f"""<!DOCTYPE html>
<html lang="{EDITIONS[ed_key]['lang']}">
<head><meta charset="utf-8" /><style>{css}</style></head>
<body>{body}</body>
</html>"""
    with tempfile.TemporaryDirectory() as td:
        tmp_pdf = Path(td) / "front.pdf"
        weasyprint.HTML(string=doc_html, base_url=str(DESIGN)).write_pdf(str(tmp_pdf))
        prefix = Path(td) / "page"
        subprocess.run(["pdftoppm", "-png", "-r", str(dpi), "-singlefile", str(tmp_pdf), str(prefix)], check=True)
        img = Image.open(f"{prefix}.png").convert("RGB")
        if is_kindle:
            img = img.resize((1600, 2560), Image.Resampling.LANCZOS)
            img.save(out_png, format="JPEG", quality=95, subsampling=0, dpi=(300, 300))
        else:
            img.save(out_png, format="PNG")


def build_paperback_wrap(ed_key: str, style: str, out_pdf: Path, show_barcode_guide: bool = False) -> dict:
    ed = EDITIONS[ed_key]
    spine_in = ed["spine_in"]
    wrap_w_in = BLEED_IN + TRIM_W_IN + spine_in + TRIM_W_IN + BLEED_IN
    wrap_h_in = BLEED_IN + TRIM_H_IN + BLEED_IN

    css = cover_css(style, wrap_w_in, wrap_h_in, spine_in=spine_in, is_wrap=True)
    bg_layers = ""
    if style == "mirror":
        tex_path = (ASSETS / "cover_bg_slate_texture.png").resolve()
        art_path = (ASSETS / "cover_art_mirror_seam_print.png").resolve()
        bg_layers = (
            f'<img class="mirror-bg-back-spine" src="file://{tex_path}" />'
            f'<img class="mirror-bg-front-print" src="file://{art_path}" />'
        )
    body = f"""
    <div class="wrap-canvas">
      {bg_layers}
      <div class="panel-back">{build_back_panel_html(ed_key, style, show_barcode_guide=show_barcode_guide)}</div>
      <div class="panel-spine">{build_spine_panel_html(ed_key, style)}</div>
      <div class="panel-front">{build_front_panel_html(ed_key, style, is_kindle=False)}</div>
    </div>
    """
    doc_html = f"""<!DOCTYPE html>
<html lang="{ed['lang']}">
<head><meta charset="utf-8" /><style>{css}</style></head>
<body>{body}</body>
</html>"""
    weasyprint.HTML(string=doc_html, base_url=str(DESIGN)).write_pdf(str(out_pdf))
    return {
        "pdf": out_pdf,
        "w_in": wrap_w_in,
        "h_in": wrap_h_in,
        "spine_in": spine_in,
        "w_px": round(wrap_w_in * 300),
        "h_px": round(wrap_h_in * 300),
    }


def make_comparison_board(ed_key: str, out_dir: Path) -> Path:
    """Create a sleek gallery comparison sheet showing Options A, B, C + Amazon mobile thumbnails."""
    out_dir.mkdir(parents=True, exist_ok=True)
    covers = {}
    for st in ("a", "b", "c"):
        p = out_dir / f"front_{ed_key}_{st}.png"
        render_front_png(ed_key, st, p, dpi=220, is_kindle=False)
        covers[st] = p

    title_hdr = (
        "Propuestas de Portada · Edición en Español (5.5\" × 8.5\" Mate)"
        if ed_key == "es"
        else "Cover Design Proposals · English Edition (5.5\" × 8.5\" Matte)"
    )
    sub_hdr = (
        "Comparativa editorial a escala + prueba de legibilidad en miniatura de Amazon (110 px)"
        if ed_key == "es"
        else "Full-scale editorial comparison + live Amazon search thumbnail legibility check (110 px)"
    )
    cards = []
    for st in ("a", "b", "c"):
        label = PALETTES[st]["name_es"] if ed_key == "es" else PALETTES[st]["name_en"]
        badge = (
            ('<span class="rec-badge">RECOMENDADA</span>' if ed_key == "es" else '<span class="rec-badge">RECOMMENDED</span>')
            if st == "a"
            else ""
        )
        cards.append(f"""
        <div class="card">
          <div class="card-head"><span class="card-title">{html.escape(label)}</span>{badge}</div>
          <div class="book-shadow"><img class="book-big" src="file://{covers[st].resolve()}" /></div>
          <div class="thumb-row">
            <span class="thumb-label">Amazon 110px</span>
            <img class="book-thumb" src="file://{covers[st].resolve()}" />
          </div>
        </div>
        """)

    board_html = f"""<!DOCTYPE html>
<html>
<head><meta charset="utf-8" />
<style>
  @page {{ size: 16in 10.6in; margin: 0; }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    width: 16in; height: 10.6in;
    background: #E7E3DC;
    font-family: "Lato", sans-serif;
    color: #1D1F21;
    padding: 0.45in 0.52in;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  header {{ text-align: center; margin-bottom: 0.22in; }}
  header h1 {{ font-family: "EB Garamond", serif; font-weight: 600; font-size: 24pt; color: #181A1C; margin-bottom: 4pt; }}
  header p {{ font-size: 10pt; color: #5C574F; letter-spacing: 0.04em; }}
  .grid {{
    display: flex;
    justify-content: space-between;
    gap: 0.42in;
    flex: 1;
    align-items: center;
  }}
  .card {{
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
  }}
  .card-head {{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8pt;
    height: 22pt;
    margin-bottom: 0.16in;
    white-space: nowrap;
  }}
  .card-title {{
    font-weight: 700;
    font-size: 10pt;
    letter-spacing: 0.03em;
    color: #242628;
    white-space: nowrap;
  }}
  .rec-badge {{
    background: #A33D2E;
    color: #F6F3EC;
    font-size: 7pt;
    font-weight: 700;
    letter-spacing: 0.12em;
    padding: 2.5pt 6pt;
    border-radius: 2pt;
    white-space: nowrap;
  }}
  .book-shadow {{
    box-shadow: 0 14px 32px rgba(24, 26, 28, 0.22), 0 2px 6px rgba(24, 26, 28, 0.12);
    border: 0.5pt solid rgba(24, 26, 28, 0.10);
    line-height: 0;
  }}
  .book-big {{
    width: 4.15in;
    height: 6.4136in;
    display: block;
  }}
  .thumb-row {{
    margin-top: 0.24in;
    display: flex;
    align-items: center;
    gap: 10pt;
    background: #FFFFFF;
    padding: 8pt 14pt;
    border-radius: 4pt;
    border: 0.5pt solid #D5D0C7;
  }}
  .thumb-label {{
    font-size: 8pt;
    color: #6B655D;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }}
  .book-thumb {{
    width: 0.90in;
    height: auto;
    border: 0.5pt solid #DDD;
    display: block;
  }}
</style>
</head>
<body>
  <header>
    <h1>{html.escape(title_hdr)}</h1>
    <p>{html.escape(sub_hdr)}</p>
  </header>
  <div class="grid">{"".join(cards)}</div>
</body>
</html>"""

    board_png = out_dir / f"propuestas_portada_{ed_key}.png"
    with tempfile.TemporaryDirectory() as td:
        tmp_pdf = Path(td) / "board.pdf"
        weasyprint.HTML(string=board_html, base_url=str(DESIGN)).write_pdf(str(tmp_pdf))
        prefix = Path(td) / "board"
        subprocess.run(["pdftoppm", "-png", "-r", "150", "-singlefile", str(tmp_pdf), str(prefix)], check=True)
        Image.open(f"{prefix}.png").save(board_png, format="PNG")
    return board_png


def make_wrap_preview(ed_key: str, style: str, out_png: Path) -> Path:
    with tempfile.TemporaryDirectory() as td:
        tmp_pdf = Path(td) / "wrap.pdf"
        build_paperback_wrap(ed_key, style, tmp_pdf, show_barcode_guide=True)
        prefix = Path(td) / "wrap"
        subprocess.run(["pdftoppm", "-png", "-r", "150", "-singlefile", str(tmp_pdf), str(prefix)], check=True)
        Image.open(f"{prefix}.png").save(out_png, format="PNG")
    return out_png


def make_final_showcase(style: str, out_dir: Path) -> Path:
    """Create a bilingual gallery presentation showing ES & EN final covers + Amazon 110px check."""
    out_dir.mkdir(parents=True, exist_ok=True)
    fronts = {}
    for ed in ("es", "en"):
        p = out_dir / f"front_{ed}_{style}.png"
        render_front_png(ed, style, p, dpi=240, is_kindle=False)
        fronts[ed] = p

    board_html = f"""<!DOCTYPE html>
<html>
<head><meta charset="utf-8" />
<style>
  @page {{ size: 13.5in 10.6in; margin: 0; }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    width: 13.5in; height: 10.6in;
    background: #E8E4DC;
    font-family: "Lato", sans-serif;
    color: #1D1F21;
    padding: 0.45in 0.72in;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  header {{ text-align: center; margin-bottom: 0.22in; }}
  header h1 {{ font-family: "EB Garamond", serif; font-weight: 600; font-size: 24pt; color: #181A1C; margin-bottom: 4pt; }}
  header p {{ font-size: 10pt; color: #5C574F; letter-spacing: 0.04em; }}
  .grid {{
    display: flex;
    justify-content: center;
    gap: 0.85in;
    flex: 1;
    align-items: center;
  }}
  .card {{
    display: flex;
    flex-direction: column;
    align-items: center;
  }}
  .card-head {{
    font-weight: 700;
    font-size: 10.5pt;
    letter-spacing: 0.05em;
    color: #242628;
    margin-bottom: 0.16in;
  }}
  .book-shadow {{
    box-shadow: 0 18px 38px rgba(18, 25, 32, 0.30), 0 4px 10px rgba(18, 25, 32, 0.16);
    line-height: 0;
  }}
  .book-big {{
    width: 4.30in;
    height: 6.6455in;
    display: block;
  }}
  .thumb-row {{
    margin-top: 0.24in;
    display: flex;
    align-items: center;
    gap: 12pt;
    background: #FFFFFF;
    padding: 8pt 16pt;
    border-radius: 4pt;
    border: 0.5pt solid #D5D0C7;
  }}
  .thumb-label {{
    font-size: 8pt;
    color: #6B655D;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }}
  .book-thumb {{
    width: 0.90in;
    height: auto;
    border: 0.5pt solid #DDD;
    display: block;
  }}
</style>
</head>
<body>
  <header>
    <h1>Portadas Finales · Edición Español &amp; Inglés (5.5" × 8.5" Mate)</h1>
    <p>Obra pictórica original a sangre completa + tipografía vectorial EB Garamond &amp; Lato + prueba de miniatura Amazon (110 px)</p>
  </header>
  <div class="grid">
    <div class="card">
      <div class="card-head">EDICIÓN EN ESPAÑOL · Amazon.es ({EDITIONS['es']['pages']} págs.)</div>
      <div class="book-shadow"><img class="book-big" src="file://{fronts['es'].resolve()}" /></div>
      <div class="thumb-row">
        <span class="thumb-label">Amazon 110px</span>
        <img class="book-thumb" src="file://{fronts['es'].resolve()}" />
      </div>
    </div>
    <div class="card">
      <div class="card-head">ENGLISH EDITION · Amazon.com ({EDITIONS['en']['pages']} pages)</div>
      <div class="book-shadow"><img class="book-big" src="file://{fronts['en'].resolve()}" /></div>
      <div class="thumb-row">
        <span class="thumb-label">Amazon 110px</span>
        <img class="book-thumb" src="file://{fronts['en'].resolve()}" />
      </div>
    </div>
  </div>
</body>
</html>"""

    out_png = out_dir / f"portadas_finales_{style}.png"
    with tempfile.TemporaryDirectory() as td:
        tmp_pdf = Path(td) / "showcase.pdf"
        weasyprint.HTML(string=board_html, base_url=str(DESIGN)).write_pdf(str(tmp_pdf))
        prefix = Path(td) / "showcase"
        subprocess.run(["pdftoppm", "-png", "-r", "150", "-singlefile", str(tmp_pdf), str(prefix)], check=True)
        Image.open(f"{prefix}.png").save(out_png, format="PNG")
    return out_png


def main():
    parser = argparse.ArgumentParser(description="Build KDP book covers (ES & EN).")
    parser.add_argument("--preview", action="store_true", help="Generate comparison boards for options A, B, C")
    parser.add_argument("--preview-dir", type=Path, default=ROOT / "design" / "previews", help="Output dir for previews")
    parser.add_argument("--build", choices=("a", "b", "c", "mirror"), help="Build final KDP print PDFs and Kindle JPGs for chosen style")
    parser.add_argument("--showcase-dir", type=Path, default=None, help="Also generate bilingual showcase & QA wrap PNGs in this dir")
    parser.add_argument("--guide", action="store_true", help="Include dashed barcode guide on print PDF (QA only)")
    args = parser.parse_args()

    if args.preview:
        for ed in ("es", "en"):
            board = make_comparison_board(ed, args.preview_dir)
            print(f"[PREVIEW] {board}")
            wrap_png = make_wrap_preview(ed, "a", args.preview_dir / f"pliego_completo_{ed}_a.png")
            print(f"[WRAP-PREVIEW] {wrap_png}")

    if args.build:
        st = args.build
        for ed in ("es", "en"):
            cfg = EDITIONS[ed]
            pdf_out = BUILD / cfg["pdf_out"]
            jpg_out = BUILD / cfg["kindle_out"]
            info = build_paperback_wrap(ed, st, pdf_out, show_barcode_guide=args.guide)
            render_front_png(ed, st, jpg_out, dpi=320, is_kindle=True)
            im = Image.open(jpg_out)
            print(
                f"[PRINT {ed.upper()}] {pdf_out.name} -> {info['w_in']:.4f}\" x {info['h_in']:.4f}\" "
                f"(spine {info['spine_in']:.4f}\", 300 DPI equiv {info['w_px']}x{info['h_px']} px)"
            )
            print(f"[KINDLE {ed.upper()}] {jpg_out.name} -> {im.size[0]}x{im.size[1]} px, mode={im.mode}")

        if args.showcase_dir:
            sc = make_final_showcase(st, args.showcase_dir)
            print(f"[SHOWCASE] {sc}")
            for ed in ("es", "en"):
                wp = make_wrap_preview(ed, st, args.showcase_dir / f"pliego_final_{ed}_{st}.png")
                print(f"[WRAP-QA] {wp}")


if __name__ == "__main__":
    main()
