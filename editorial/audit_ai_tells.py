#!/usr/bin/env python3
"""Audit manuscript chapters for AI-writing tells, linguistic consistency, and word counts."""

import re
import statistics
import sys
from pathlib import Path

BANNED_ES = [
    r"\bvos\b", r"\btenés\b", r"\bsabés\b", r"\bquerés\b", r"\bpodés\b",
    r"\bhacés\b", r"\bvenís\b", r"\bdecís\b", r"\bacá\b", r"\bvalija\b",
    r"\brecién\s+(?:en|cuando|al)\b",
    r"\bcabe destacar\b", r"\bes crucial\b", r"\bresulta fundamental\b",
    r"\ben definitiva\b", r"\ben el mundo actual\b", r"\ben la sociedad contemporánea\b",
    r"\bdesde tiempos inmemoriales\b", r"\bpor consiguiente\b", r"\basimismo\b",
    r"\bno se trata de\b", r"\bvale la pena detenerse\b", r"\bmerece la pena reparar\b",
    r"\bconviene recordar\b", r"\bdesvela\b", r"\bconstituye\b", r"\bencarna\b",
]

BANNED_EN = [
    r"\bdelve\b", r"\btapestry\b", r"\btestament\b", r"\bunpack\b",
    r"\bin today.?s world\b", r"\bthroughout history\b", r"\bhave you ever wondered\b",
    r"\btrauma bond\b", r"\bred flags?\b", r"\bprotect your peace\b", r"\binner child\b",
    r"\bmyriad\b", r"\bnuanced\b", r"\bembark\b", r"\brealm\b", r"\bcrucial\b",
    r"\bit.?s important to note\b", r"\bin conclusion\b", r"\bnot just\b",
]


def audit_file(path: Path, lang: str = "es") -> None:
    text = path.read_text(encoding="utf-8")
    body = re.sub(r"^\*\*\*$", "", text, flags=re.M)
    body_no_headers = "\n".join(l for l in body.splitlines() if not l.startswith("#"))

    words = body_no_headers.split()
    n = max(len(words), 1)

    # Count non-dialogue em-dashes in ES (dialogue lines start with —)
    prose_lines = [l for l in body_no_headers.splitlines() if not l.lstrip().startswith("—")]
    prose_text = "\n".join(prose_lines)
    prose_em_dashes = prose_text.count("—")
    colons = body_no_headers.count(":")
    semicolons = body_no_headers.count(";")
    parens = body_no_headers.count("(")

    sents = [s.strip() for s in re.split(r"[.!?]+", body_no_headers) if len(s.split()) >= 2]
    slens = [len(s.split()) for s in sents]
    paras = [p.strip() for p in re.split(r"\n\s*\n", body_no_headers) if len(p.split()) >= 5]
    plens = [len(p.split()) for p in paras]

    bold = re.findall(r"\*\*[^*]+\*\*", body_no_headers)
    patterns = BANNED_ES if lang == "es" else BANNED_EN
    hits = []
    for pat in patterns:
        for m in re.finditer(pat, body_no_headers, re.I):
            hits.append(m.group(0))

    sino_count = len(re.findall(r"\bsino\b", body_no_headers, re.I)) if lang == "es" else 0
    triplets = len(re.findall(r",\s+[^,.;:\n]{2,35},\s+[^,.;:\n]{2,35}\s+(?:y|and)\s+", body_no_headers))

    print(f"=== {path.name} ({len(text.split())} total words) ===")
    print(
        f"  Prose em-dashes: {prose_em_dashes} ({prose_em_dashes*1000/n:.1f}/1k) | "
        f"Colons: {colons} ({colons*1000/n:.1f}/1k) | "
        f"Semicolons: {semicolons} ({semicolons*1000/n:.1f}/1k) | "
        f"Parens: {parens} ({parens*1000/n:.1f}/1k)"
    )
    if len(slens) > 1 and len(plens) > 1:
        print(
            f"  Sent len: mean={statistics.mean(slens):.1f}, sd={statistics.stdev(slens):.1f}, "
            f"range=[{min(slens)}, {max(slens)}] | "
            f"Para len: mean={statistics.mean(plens):.1f}, sd={statistics.stdev(plens):.1f}, "
            f"range=[{min(plens)}, {max(plens)}]"
        )
    print(f"  Triplets: {triplets} ({triplets*1000/n:.1f}/1k) | Bold: {len(bold)} | Sino: {sino_count}")
    if hits:
        print(f"  FLAGGED TERMS: {hits}")
    else:
        print("  FLAGGED TERMS: none")


if __name__ == "__main__":
    lang = "es"
    files = []
    for arg in sys.argv[1:]:
        if arg in ("--es", "--en"):
            lang = arg[2:]
        else:
            files.append(Path(arg))
    for f in files:
        audit_file(f, lang)
