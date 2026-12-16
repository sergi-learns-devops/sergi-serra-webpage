#!/usr/bin/env python3
"""Extracción/aplicación de traducciones sobre el HTML de la guía.

Idea: el HTML en español es la plantilla. Cada fragmento de texto traducible recibe
`data-i="<id>"` (id = sha1 del texto original). Las traducciones viven en
`i18n/<idioma>.json` con la forma {"t": {id: html}, "a": {id: texto}} y se incrustan
en la página; un pequeño JS sustituye el contenido al cambiar de idioma.
La estructura (SVG, tablas, comandos) nunca se reescribe: solo se cambia el texto.
"""
import hashlib, html, json, os, re

TOK = re.compile(r'<!--.*?-->|<![^>]*>|<[^>]+>|[^<]+', re.S)
VOID = {"br", "img", "input", "meta", "link", "hr"}
INLINE = {"b", "i", "em", "strong", "code", "a", "span", "br", "small", "mark", "u", "sub", "sup", "kbd", "tspan", "abbr"}
SKIP = {"pre", "script", "style", "defs"}
ATTRS = ("aria-label", "data-title", "placeholder", "alt")
ATTR_RE = re.compile(r'(?<![-\w])(' + "|".join(ATTRS) + r')="([^"]*)"')
LETTER = re.compile(r"[^\W\d_]")


class N:
    __slots__ = ("tag", "open", "close", "kids")

    def __init__(self, tag, open_, close=""):
        self.tag, self.open, self.close, self.kids = tag, open_, close, []


def parse(src):
    root = N("#root", "")
    stack = [root]
    for tok in TOK.findall(src):
        if tok.startswith("<!--") or tok.startswith("<!"):
            stack[-1].kids.append(tok)
        elif tok.startswith("</"):
            name = tok[2:-1].strip().lower()
            for i in range(len(stack) - 1, 0, -1):
                if stack[i].tag == name:
                    stack[i].close = tok
                    del stack[i:]
                    break
        elif tok.startswith("<"):
            name = re.match(r"<\s*([A-Za-z][\w:-]*)", tok).group(1).lower() if re.match(r"<\s*[A-Za-z]", tok) else ""
            n = N(name, tok)
            stack[-1].kids.append(n)
            if not (tok.endswith("/>") or name in VOID):
                stack.append(n)
        else:
            stack[-1].kids.append(tok)
    return root


def render(n):
    if isinstance(n, str):
        return n
    return n.open + "".join(render(k) for k in n.kids) + n.close


def is_inline_only(n):
    for k in n.kids:
        if isinstance(k, str):
            continue
        if k.tag not in INLINE or not is_inline_only(k):
            return False
    return True


def has_letters(inner):
    t = re.sub(r"<code>.*?</code>", "", inner, flags=re.S)
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    return bool(LETTER.search(t))


def hid(s):
    return hashlib.sha1(s.encode("utf-8")).hexdigest()[:8]


def add_attr(open_tag, extra):
    if open_tag.endswith("/>"):
        return open_tag[:-2].rstrip() + " " + extra + "/>"
    return open_tag[:-1] + " " + extra + ">"


def process(src):
    """Devuelve (plantilla_html, textos_es{t:{id:html}, a:{id:texto}})."""
    root = parse(src)
    T, A = {}, {}

    def reg(d, key, val):
        assert d.setdefault(key, val) == val, f"colisión de hash {key}"

    def tag_attrs(n):
        found = []
        def sub(m):
            val = html.unescape(m.group(2))
            if LETTER.search(val):
                i = hid(val)
                reg(A, i, val)
                found.append(f"{m.group(1)}:{i}")
            return m.group(0)
        ATTR_RE.sub(sub, n.open)
        if found:
            n.open = add_attr(n.open, 'data-ia="' + "|".join(found) + '"')

    def walk(n):
        if n.tag in SKIP:
            return
        if n.open:
            tag_attrs(n)
        if n.tag != "#root" and is_inline_only(n):
            inner = "".join(render(k) for k in n.kids)
            s = inner.strip()
            if s and has_letters(s):
                i = hid(s)
                reg(T, i, s)
                lead = inner[: len(inner) - len(inner.lstrip())]
                trail = inner[len(inner.rstrip()):]
                n.kids = [lead + s + trail]
                n.open = add_attr(n.open, f'data-i="{i}"')
            else:
                for k in n.kids:
                    if not isinstance(k, str):
                        walk(k)
            return
        new = []
        for k in n.kids:
            if isinstance(k, str):
                s = k.strip()
                if s and not k.startswith("<!") and has_letters(s):
                    i = hid(s)
                    reg(T, i, s)
                    lead = k[: len(k) - len(k.lstrip())]
                    trail = k[len(k.rstrip()):]
                    new.append(f'{lead}<span data-i="{i}">{s}</span>{trail}')
                    continue
                new.append(k)
            else:
                walk(k)
                new.append(k)
        n.kids = new

    walk(root)
    return render(root), {"t": T, "a": A}


def js_json(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def load_langs(base, langs):
    out = {}
    for l in langs:
        p = os.path.join(base, "i18n", f"{l}.json")
        if os.path.exists(p):
            out[l] = json.load(open(p, encoding="utf-8"))
    return out
