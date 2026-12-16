#!/usr/bin/env python3
"""Ensambla guia_visual/sections/*.html en un único HTML autocontenido y multiidioma.

Uso:
  python3 build.py            # genera Guia_Visual_PNE.html con los idiomas disponibles en i18n/*.json
  python3 build.py --extract  # además escribe i18n/work/ (textos en español a traducir, por lotes)
"""
import base64, glob, html, json, os, re, sys

import i18n

base = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(base, "assets/styles.css"), encoding="utf-8").read()
js = open(os.path.join(base, "assets/app.js"), encoding="utf-8").read()
files = sorted(glob.glob(os.path.join(base, "sections/*.html")))

LANGS = [("es", "Español (España)"), ("ca", "Català"), ("en", "English"), ("de", "Deutsch"), ("zh", "中文（简体）"), ("ja", "日本語")]

# Textos de la interfaz (menú, botones, pie, etiquetas de avisos)
UI = {
    "es": {"guide": "Guía visual", "search": "Buscar (p. ej. Spanner, VPN…)", "theme": "🌓 Tema", "expand": "Expandir todo", "collapse": "Colapsar todo",
           "top": "Volver arriba", "lang": "Idioma", "menu": "☰ Menú", "title": "Guía visual · Google Cloud Professional Cloud Network Engineer",
           "footer": "Guía elaborada a partir del documento «Google Cloud Certified Professional Cloud Network Engineer» y actualizada con la documentación oficial de Google Cloud (Developer Knowledge MCP). Verifica siempre la guía oficial del examen:",
           "tip": "💡 Consejo", "warn": "⚠️ Cuidado", "exam": "🎯 Clave de examen", "update": "🔄 Actualizado (verificado con documentación oficial)", "info": "ℹ️ Nota"},
    "ca": {"guide": "Guia visual", "search": "Cerca (p. ex. Spanner, VPN…)", "theme": "🌓 Tema", "expand": "Desplega-ho tot", "collapse": "Plega-ho tot",
           "top": "Torna amunt", "lang": "Idioma", "menu": "☰ Menú", "title": "Guia visual · Google Cloud Professional Cloud Network Engineer",
           "footer": "Guia elaborada a partir del document «Google Cloud Certified Professional Cloud Network Engineer» i actualitzada amb la documentació oficial de Google Cloud (Developer Knowledge MCP). Verifica sempre la guia oficial de l'examen:",
           "tip": "💡 Consell", "warn": "⚠️ Compte", "exam": "🎯 Clau d'examen", "update": "🔄 Actualitzat (verificat amb documentació oficial)", "info": "ℹ️ Nota"},
    "en": {"guide": "Visual guide", "search": "Search (e.g. Spanner, VPN…)", "theme": "🌓 Theme", "expand": "Expand all", "collapse": "Collapse all",
           "top": "Back to top", "lang": "Language", "menu": "☰ Menu", "title": "Visual guide · Google Cloud Professional Cloud Network Engineer",
           "footer": "Guide built from the document “Google Cloud Certified Professional Cloud Network Engineer” and updated with official Google Cloud documentation (Developer Knowledge MCP). Always check the official exam guide:",
           "tip": "💡 Tip", "warn": "⚠️ Watch out", "exam": "🎯 Exam key", "update": "🔄 Updated (verified against official documentation)", "info": "ℹ️ Note"},
    "de": {"guide": "Visueller Leitfaden", "search": "Suchen (z. B. Spanner, VPN…)", "theme": "🌓 Design", "expand": "Alle aufklappen", "collapse": "Alle zuklappen",
           "top": "Nach oben", "lang": "Sprache", "menu": "☰ Menü", "title": "Visueller Leitfaden · Google Cloud Professional Cloud Network Engineer",
           "footer": "Leitfaden auf Basis des Dokuments „Google Cloud Certified Professional Cloud Network Engineer“, aktualisiert mit der offiziellen Google-Cloud-Dokumentation (Developer Knowledge MCP). Prüfe immer den offiziellen Prüfungsleitfaden:",
           "tip": "💡 Tipp", "warn": "⚠️ Achtung", "exam": "🎯 Prüfungsrelevant", "update": "🔄 Aktualisiert (anhand der offiziellen Dokumentation geprüft)", "info": "ℹ️ Hinweis"},
    "zh": {"guide": "可视化指南", "search": "搜索（例如 Spanner、VPN…）", "theme": "🌓 主题", "expand": "全部展开", "collapse": "全部收起",
           "top": "返回顶部", "lang": "语言", "menu": "☰ 菜单", "title": "可视化指南 · Google Cloud Professional Cloud Network Engineer",
           "footer": "本指南基于文档《Google Cloud Certified Professional Cloud Network Engineer》编写，并依据 Google Cloud 官方文档（Developer Knowledge MCP）更新。请务必查阅官方考试指南：",
           "tip": "💡 提示", "warn": "⚠️ 注意", "exam": "🎯 考试要点", "update": "🔄 已更新（已对照官方文档核实）", "info": "ℹ️ 说明"},
    "ja": {"guide": "ビジュアルガイド", "search": "検索（例: Spanner、VPN…）", "theme": "🌓 テーマ", "expand": "すべて展開", "collapse": "すべて折りたたむ",
           "top": "トップへ戻る", "lang": "言語", "menu": "☰ メニュー", "title": "ビジュアルガイド · Google Cloud Professional Cloud Network Engineer",
           "footer": "本ガイドは文書「Google Cloud Certified Professional Cloud Network Engineer」を基に作成し、Google Cloud 公式ドキュメント（Developer Knowledge MCP）で更新しています。必ず公式の試験ガイドを確認してください：",
           "tip": "💡 ヒント", "warn": "⚠️ 注意", "exam": "🎯 試験のポイント", "update": "🔄 更新済み（公式ドキュメントで確認）", "info": "ℹ️ 補足"},
}


def b64(name):
    return base64.b64encode(open(os.path.join(base, "assets", name), "rb").read()).decode()


logo_uri = "data:image/svg+xml;base64," + b64("google-cloud-logo.svg")
icon_uri = "data:image/svg+xml;base64," + b64("google-cloud-icon.svg")
colors = ["#1a73e8", "#ea4335", "#f9ab00", "#188038", "#8e44ad", "#00897b"]
body, nav = [], []
ci = 0
for f in files:
    txt = open(f, encoding="utf-8").read()

    def tint(m):
        global ci
        c = colors[ci % len(colors)]
        ci += 1
        return m.group(0).replace('<section class="chapter"', f'<section style="--accent:{c}" class="chapter"')

    txt = re.sub(r'<section class="chapter"[^>]*>', tint, txt)
    txt = txt.replace('<div class="dots"></div>', f'<div class="dots"></div><div class="gc-logo"><img src="{logo_uri}" alt="Google Cloud"></div><span class="cert">PROFESSIONAL CLOUD ARCHITECT</span>')
    body.append(txt)
    for m in re.finditer(r'<section style="[^"]*" class="chapter" id="([^"]+)" data-title="([^"]*)"(?: data-icon="([^"]*)")?', txt):
        sid, title, icon = m.group(1), m.group(2), m.group(3) or "•"
        nav.append(f'<a href="#{sid}" data-nav="{sid}"><span class="n">{icon}</span><span class="t">{html.escape(title)}</span></a>')

main_html, es_texts = i18n.process("".join(body))

# --- extracción para traducir -------------------------------------------------
if "--extract" in sys.argv:
    work = os.path.join(base, "i18n", "work")
    os.makedirs(work, exist_ok=True)
    for old in glob.glob(os.path.join(work, "*.json")):
        os.remove(old)
    items = [("t", k, v) for k, v in es_texts["t"].items()] + [("a", k, v) for k, v in es_texts["a"].items()]
    chunks, cur, size = [], [], 0
    for kind, k, v in items:
        cur.append((kind, k, v))
        size += len(v)
        if size > 14000:
            chunks.append(cur)
            cur, size = [], 0
    if cur:
        chunks.append(cur)
    for n, ch in enumerate(chunks, 1):
        json.dump({f"{kind}:{k}": v for kind, k, v in ch}, open(os.path.join(work, f"chunk_{n:02d}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"extraído: {len(items)} textos, {sum(len(v) for _,_,v in items)} caracteres, {len(chunks)} lotes en {work}")

# --- diccionarios por idioma ----------------------------------------------------
dicts = i18n.load_langs(base, [l for l, _ in LANGS if l != "es"])
ui_json = i18n.js_json(UI)
dict_json = i18n.js_json(dicts)
callout_css = "".join(
    f'html[lang="{l}"]{{' + "".join(f'--t-{k}:{json.dumps(UI[l][k], ensure_ascii=False)};' for k in ("tip", "warn", "exam", "update", "info")) + "}\n"
    for l, _ in LANGS
)
options = "".join(f'<option value="{l}">{n}</option>' for l, n in LANGS)
U = UI["es"]

page = f"""<!doctype html>
<html lang="es" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{U['title']}</title>
<style>{css}
{callout_css}</style>
</head>
<body>
<div id="progress"></div>
<button class="btn menu-btn" data-ui="menu" aria-label="Menú">{U['menu']}</button>
<aside class="sidebar">
  <div class="brand"><img src="{icon_uri}" alt="Google Cloud"><div><span data-ui="guide">{U['guide']}</span><br><small>Professional Cloud Network Engineer</small></div></div>
  <select id="lang" aria-label="Idioma / Language">{options}</select>
  <input id="q" type="search" data-ui-ph="search" placeholder="{U['search']}" aria-label="Buscar">
  <div class="tools"><button class="btn" id="theme" data-ui="theme">{U['theme']}</button><button class="btn" id="toggleAll" data-ui="expand">{U['expand']}</button></div>
  <nav>{''.join(nav)}</nav>
</aside>
<main>
{main_html}
<footer class="foot"><img src="{logo_uri}" alt="Google Cloud"><span data-ui="footer">{U['footer']}</span> <a href="https://cloud.google.com/learn/certification/guides/cloud-network-engineer">cloud.google.com/learn/certification</a></footer>
</main>
<button id="totop" data-ui-title="top" title="{U['top']}" aria-label="{U['top']}">↑</button>
<script type="application/json" id="ui-data">{ui_json}</script>
<script type="application/json" id="i18n-data">{dict_json}</script>
<script>{js}</script>
</body>
</html>"""
out = os.path.join(base, "Guia_Visual_PNE.html")
open(out, "w", encoding="utf-8").write(page)
print(f"OK: {out} ({len(page)//1024} KB, {len(files)} ficheros, {len(nav)} capítulos, idiomas con traducción: {['es']+list(dicts)})")
