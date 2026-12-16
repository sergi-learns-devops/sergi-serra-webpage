#!/usr/bin/env python3
"""Valida y fusiona i18n/work/out_<lang>_<NN>.json en i18n/<lang>.json.

Comprueba que cada traducción conserva exactamente las mismas etiquetas HTML (misma secuencia),
el contenido de <code> y las entidades. Lo que no cumple se descarta (queda en español) y se lista.
Uso: python3 i18n_merge.py [idioma ...]
"""
import glob, json, os, re, sys

base = os.path.dirname(os.path.abspath(__file__))
work = os.path.join(base, "i18n", "work")
langs = sys.argv[1:] or ["ca", "en", "de", "zh", "ja"]
TAG = re.compile(r"<[^>]+>")
CODE = re.compile(r"<code>(.*?)</code>", re.S)
ENT = re.compile(r"&[a-z]+;|&#\d+;")


def sig(s):
    return [re.sub(r"\s+", " ", t.strip()) for t in TAG.findall(s)]


for lang in langs:
    src, out, bad, missing = {}, {"t": {}, "a": {}}, [], []
    for f in sorted(glob.glob(os.path.join(work, "chunk_*.json"))):
        src.update(json.load(open(f, encoding="utf-8")))
    tr = {}
    for f in sorted(glob.glob(os.path.join(work, f"out_{lang}_*.json"))):
        try:
            tr.update(json.load(open(f, encoding="utf-8")))
        except Exception as e:
            print(f"[{lang}] JSON inválido en {os.path.basename(f)}: {e}")
    for key, es in src.items():
        v = tr.get(key)
        if not isinstance(v, str) or not v.strip():
            missing.append(key)
            continue
        kind, i = key.split(":", 1)
        if kind == "t":
            if sig(es) != sig(v) or sorted(CODE.findall(es)) != sorted(CODE.findall(v)) or sorted(ENT.findall(es)) != sorted(ENT.findall(v)):
                bad.append(key)
                continue
        elif TAG.search(v):
            bad.append(key)
            continue
        out[kind][i] = v
    json.dump(out, open(os.path.join(base, "i18n", f"{lang}.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump({"missing": missing, "bad": bad}, open(os.path.join(work, f"report_{lang}.json"), "w"), indent=1)
    print(f"[{lang}] ok={len(out['t'])+len(out['a'])}/{len(src)} faltan={len(missing)} etiquetas_incorrectas={len(bad)}")
