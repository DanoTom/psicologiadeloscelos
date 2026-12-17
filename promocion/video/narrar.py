# Genera la narración de un video con Qwen3-TTS (Alibaba, licencia Apache 2.0), clonando siempre la
# misma voz de referencia, así la voz es igual en todos los videos.
#
# Uso:  <python del entorno de voz> promocion/video/narrar.py promocion/video/voz/<id-del-video>
#       --rehacer m0,n1_1 --semilla 11   rehace esos tramos con otra semilla (si una frase salió mal)
#
# La plantilla didáctica (con `voz: true`) escribe en esa carpeta segmentos.json, con lo que se dice en
# cada tramo. Este script deja un .wav por tramo y manifest.json con su texto y su duración. Solo rehace
# los tramos cuyo texto cambió. Después, render_video.mjs arma el video al ritmo de la voz.
#
# La voz: promocion/video/voz/referencia.wav (unos 15 segundos) y referencia.txt (lo que dice). Salió
# del modelo VoiceDesign de Qwen3-TTS («narrador cálido de documental, acento latinoamericano neutro») y
# se bajó un semitono para darle más profundidad. Daniel la eligió el 9 de diciembre de 2026. La voz en
# inglés (referencia_en.wav) se hizo el 17 de diciembre con la misma descripción en inglés («neutral
# American English accent»), semilla 11; ya salió algo más grave (unos 100 Hz), así que no se bajó.
#
# Entorno, una vez por sesión (unos 5 minutos; corre en CPU, unas 5 veces la duración del audio):
#   uv venv -p python3.11 ~/.voz
#   VIRTUAL_ENV=~/.voz uv pip install --index-url https://download.pytorch.org/whl/cpu \
#     --extra-index-url https://pypi.org/simple --index-strategy unsafe-best-match torch qwen-tts soundfile
#   ~/.voz/bin/python promocion/video/narrar.py promocion/video/voz/<id>
import hashlib
import json
import sys
import time
from pathlib import Path

import numpy as np
import soundfile as sf
import torch
from qwen_tts import Qwen3TTSModel

MODEL = "Qwen/Qwen3-TTS-12Hz-1.7B-Base"
VOZ = Path(__file__).resolve().parent / "voz"


def trim(w, sr, pad=0.06):
    """Cut the silence at both ends, keeping a short margin."""
    a = np.abs(w)
    if a.max() == 0:
        return w
    on = np.flatnonzero(a > 0.02 * a.max())
    i0 = max(0, on[0] - int(pad * sr))
    i1 = min(len(w), on[-1] + int(pad * sr))
    return w[i0:i1]


def main():
    args = sys.argv[1:]
    d = Path(args[0]).resolve()
    redo = set(args[args.index("--rehacer") + 1].split(",")) if "--rehacer" in args else set()
    seed = int(args[args.index("--semilla") + 1]) if "--semilla" in args else 7
    spec = json.loads((d / "segmentos.json").read_text())
    # One reference voice per language: referencia.wav (Spanish, A1) and referencia_en.wav (English).
    suf = "_en" if spec.get("language") == "English" else ""
    ref_wav, ref_txt = VOZ / f"referencia{suf}.wav", (VOZ / f"referencia{suf}.txt").read_text().strip()
    ref_id = hashlib.sha1(ref_wav.read_bytes() + ref_txt.encode()).hexdigest()[:12]
    man_path = d / "manifest.json"
    man = json.loads(man_path.read_text()) if man_path.exists() else {}

    todo = [s for s in spec["segments"]
            if s["id"] in redo
            or not (man.get(s["id"], {}).get("text") == s["text"] and man[s["id"]].get("voz") == ref_id
                    and (d / f"{s['id']}.wav").exists())]
    if todo:
        print(f"{len(todo)} tramos para generar", flush=True)
        m = Qwen3TTSModel.from_pretrained(MODEL, device_map="cpu", dtype=torch.float32)
        prompt = m.create_voice_clone_prompt(ref_audio=str(ref_wav), ref_text=ref_txt)
        for s in todo:
            t = time.time()
            torch.manual_seed(seed if s["id"] in redo else man.get(s["id"], {}).get("semilla", 7))
            w, sr = m.generate_voice_clone(text=s["text"], language=spec.get("language", "Spanish"),
                                           voice_clone_prompt=prompt)
            w = trim(np.asarray(w[0], dtype=np.float32), sr)
            sf.write(d / f"{s['id']}.wav", w, sr)
            man[s["id"]] = {"text": s["text"], "dur": round(len(w) / sr, 3), "voz": ref_id,
                            "semilla": seed if s["id"] in redo else man.get(s["id"], {}).get("semilla", 7)}
            print(f"  {s['id']}: {len(w) / sr:.1f} s en {time.time() - t:.0f} s · {s['text']}", flush=True)
    keep = {s["id"] for s in spec["segments"]}
    man = {k: v for k, v in man.items() if k in keep}
    man_path.write_text(json.dumps(man, ensure_ascii=False, indent=1) + "\n")
    print(f"listo: {man_path}")


if __name__ == "__main__":
    main()
