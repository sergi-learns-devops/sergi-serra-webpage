#!/usr/bin/env node
/**
 * Static per-language build of the Google Cloud visual guides.
 *
 * Source of truth: guia_visual_pca/ and guia_visual_pne/ (sections/ + assets/ +
 * i18n/<lang>.json). The Spanish HTML is the template; i18n/<lang>.json holds
 * {"t": {id: html}, "a": {id: text}} where id = sha1(text)[:8], marked in the
 * template as data-i / data-ia attributes (see each guide's i18n.py).
 *
 * This script ports that marking logic to JS, applies every available
 * translation at build time and emits one self-contained page per language:
 *
 *   public/guias/<guide>/<lang>/index.html   (es, ca, en, de, zh, ja)
 *
 * Each page keeps the guide's own chrome (sidebar, search, theme toggle,
 * scrollspy) with no inline translation JSON (~1.6 MB -> ~400 KB) and:
 * - theme is synced with the site (same `theme` localStorage key);
 * - the language switcher navigates between the per-language pages;
 * - canonical + hreflang + OG meta are added for SEO.
 *
 * Usage: node scripts/build-guides.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import puppeteer from "puppeteer-core";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const GUIDES = [
  {
    id: "pca",
    dir: "guia_visual_pca",
    cert: "Professional Cloud Architect",
    certUpper: "PROFESSIONAL CLOUD ARCHITECT",
    certLink: "https://cloud.google.com/learn/certification/guides/professional-cloud-architect",
  },
  {
    id: "pne",
    dir: "guia_visual_pne",
    cert: "Professional Cloud Network Engineer",
    certUpper: "PROFESSIONAL CLOUD NETWORK ENGINEER",
    certLink: "https://cloud.google.com/learn/certification/guides/cloud-network-engineer",
  },
];
const LANGS = ["es", "ca", "en", "de", "zh", "ja"];
const SITE = "https://sserra.dev";

/* ------------------------------------------------------------------ *
 * i18n.py port: tokenizer, parser and marking (data-i / data-ia)
 * ------------------------------------------------------------------ */
const TOK = /<!--[\s\S]*?-->|<![^>]*>|<[^>]+>|[^<]+/g;
const VOID = new Set(["br", "img", "input", "meta", "link", "hr"]);
const INLINE = new Set(["b", "i", "em", "strong", "code", "a", "span", "br", "small", "mark", "u", "sub", "sup", "kbd", "tspan", "abbr"]);
const SKIP = new Set(["pre", "script", "style", "defs"]);
const ATTRS = ["aria-label", "data-title", "placeholder", "alt"];
const ATTR_RE = new RegExp("(?<![-\\w])(" + ATTRS.join("|") + ')="([^"]*)"', "g");
const LETTER = /[^\W\d_]/;

class N {
  constructor(tag, open, close = "") {
    this.tag = tag;
    this.open = open;
    this.close = close;
    this.kids = [];
  }
}

function parse(src) {
  const root = new N("#root", "");
  const stack = [root];
  for (const tok of src.match(TOK)) {
    if (tok.startsWith("<!--") || tok.startsWith("<!")) {
      stack.at(-1).kids.push(tok);
    } else if (tok.startsWith("</")) {
      const name = tok.slice(2, -1).trim().toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === name) {
          stack[i].close = tok;
          stack.length = i;
          break;
        }
      }
    } else if (tok.startsWith("<")) {
      const m = /^<\s*([A-Za-z][\w:-]*)/.exec(tok);
      const name = m ? m[1].toLowerCase() : "";
      const n = new N(name, tok);
      stack.at(-1).kids.push(n);
      if (!(tok.endsWith("/>") || VOID.has(name))) stack.push(n);
    } else {
      stack.at(-1).kids.push(tok);
    }
  }
  return root;
}

function render(n) {
  if (typeof n === "string") return n;
  return n.open + n.kids.map(render).join("") + n.close;
}

function isInlineOnly(n) {
  return n.kids.every((k) => typeof k === "string" || (INLINE.has(k.tag) && isInlineOnly(k)));
}

function hasLetters(inner) {
  const t = inner.replaceAll(/<code>[\s\S]*?<\/code>/g, "").replaceAll(/<[^>]+>/g, "");
  return LETTER.test(t);
}

function hid(s) {
  return createHash("sha1").update(s, "utf8").digest("hex").slice(0, 8);
}

function addAttr(openTag, extra) {
  return openTag.endsWith("/>")
    ? openTag.slice(0, -2).trimEnd() + " " + extra + "/>"
    : openTag.slice(0, -1) + " " + extra + ">";
}

function process(src) {
  const root = parse(src);
  const T = {};
  const A = {};
  const reg = (d, key, val) => {
    if (d[key] !== undefined && d[key] !== val) throw new Error(`hash collision ${key}`);
    d[key] = val;
  };
  const walk = (n) => {
    if (SKIP.has(n.tag)) return;
    if (n.tag !== "#root") {
      // mark translatable attributes on every element (same as i18n.py tag_attrs)
      const found = [];
      n.open = n.open.replace(ATTR_RE, (m, attr, val) => {
        if (!LETTER.test(val)) return m;
        const id = hid(val);
        reg(A, id, val);
        found.push(`${attr}:${id}`);
        return m;
      });
      if (found.length) n.open = addAttr(n.open, 'data-ia="' + found.join("|") + '"');
    }
    if (n.tag !== "#root" && isInlineOnly(n)) {
      const inner = n.kids.map(render).join("");
      const s = inner.trim();
      if (s && hasLetters(s)) {
        const id = hid(s);
        reg(T, id, s);
        n.kids = [inner.slice(0, inner.length - inner.trimStart().length) + s + inner.slice(inner.trimEnd().length)];
        n.open = addAttr(n.open, `data-i="${id}"`);
      }
      return;
    }
    const out = [];
    for (const k of n.kids) {
      if (typeof k === "string") {
        const s = k.trim();
        if (s && !k.startsWith("<!") && hasLetters(s)) {
          const id = hid(s);
          reg(T, id, s);
          out.push(k.slice(0, k.length - k.trimStart().length) + `<span data-i="${id}">${s}</span>` + k.slice(k.trimEnd().length));
          continue;
        }
        out.push(k);
      } else {
        walk(k);
        out.push(k);
      }
    }
    n.kids = out;
  };
  walk(root);
  return { root, T, A };
}

/* ------------------------------------------------------------------ *
 * Build-time translation application (client setLang -> static output)
 * ------------------------------------------------------------------ */
const escapeAttr = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function renderTranslated(n, dict) {
  if (typeof n === "string") return n;
  let open = n.open;
  const ia = /data-ia="([^"]*)"/.exec(open);
  if (ia) {
    for (const pair of ia[1].split("|")) {
      const i = pair.indexOf(":");
      const attr = pair.slice(0, i);
      const id = pair.slice(i + 1);
      const t = (dict.a || {})[id];
      if (t == null) continue;
      open = open.replace(new RegExp(`(?<![-\\w])${attr}="[^"]*"`), `${attr}="${escapeAttr(t)}"`);
    }
  }
  const mi = /data-i="([0-9a-f]{8})"/.exec(open);
  if (mi) {
    const t = (dict.t || {})[mi[1]];
    if (t != null) return open + t + n.close;
  }
  return open + n.kids.map((k) => renderTranslated(k, dict)).join("") + n.close;
}

/* ------------------------------------------------------------------ *
 * Guide UI strings (ported from build.py; PNE derives from PCA by cert swap)
 * ------------------------------------------------------------------ */
const UI = {
  es: { guide: "Guía visual", search: "Buscar (p. ej. Spanner, VPN…)", theme: "🌓 Tema", expand: "Expandir todo", collapse: "Colapsar todo", top: "Volver arriba", lang: "Idioma", menu: "☰ Menú", title: "Guía visual · Google Cloud Professional Cloud Architect", footer: "Guía elaborada a partir del documento «Google Cloud Certified Professional Cloud Architect» y actualizada con la documentación oficial de Google Cloud (Developer Knowledge MCP). Verifica siempre la guía oficial del examen:", tip: "💡 Consejo", warn: "⚠️ Cuidado", exam: "🎯 Clave de examen", update: "🔄 Actualizado (verificado con documentación oficial)", info: "ℹ️ Nota" },
  ca: { guide: "Guia visual", search: "Cerca (p. ex. Spanner, VPN…)", theme: "🌓 Tema", expand: "Desplega-ho tot", collapse: "Plega-ho tot", top: "Torna amunt", lang: "Idioma", menu: "☰ Menú", title: "Guia visual · Google Cloud Professional Cloud Architect", footer: "Guia elaborada a partir del document «Google Cloud Certified Professional Cloud Architect» i actualitzada amb la documentació oficial de Google Cloud (Developer Knowledge MCP). Verifica sempre la guia oficial de l'examen:", tip: "💡 Consell", warn: "⚠️ Compte", exam: "🎯 Clau d'examen", update: "🔄 Actualitzat (verificat amb documentació oficial)", info: "ℹ️ Nota" },
  en: { guide: "Visual guide", search: "Search (e.g. Spanner, VPN…)", theme: "🌓 Theme", expand: "Expand all", collapse: "Collapse all", top: "Back to top", lang: "Language", menu: "☰ Menu", title: "Visual guide · Google Cloud Professional Cloud Architect", footer: 'Guide built from the document “Google Cloud Certified Professional Cloud Architect” and updated with official Google Cloud documentation (Developer Knowledge MCP). Always check the official exam guide:', tip: "💡 Tip", warn: "⚠️ Watch out", exam: "🎯 Exam key", update: "🔄 Updated (verified against official documentation)", info: "ℹ️ Note" },
  de: { guide: "Visueller Leitfaden", search: "Suchen (z. B. Spanner, VPN…)", theme: "🌓 Design", expand: "Alle aufklappen", collapse: "Alle zuklappen", top: "Nach oben", lang: "Sprache", menu: "☰ Menü", title: "Visueller Leitfaden · Google Cloud Professional Cloud Architect", footer: "Leitfaden auf Basis des Dokuments „Google Cloud Certified Professional Cloud Architect“, aktualisiert mit der offiziellen Google-Cloud-Dokumentation (Developer Knowledge MCP). Prüfe immer den offiziellen Prüfungsleitfaden:", tip: "💡 Tipp", warn: "⚠️ Achtung", exam: "🎯 Prüfungsrelevant", update: "🔄 Aktualisiert (anhand der offiziellen Dokumentation geprüft)", info: "ℹ️ Hinweis" },
  zh: { guide: "可视化指南", search: "搜索（例如 Spanner、VPN…）", theme: "🌓 主题", expand: "全部展开", collapse: "全部收起", top: "返回顶部", lang: "语言", menu: "☰ 菜单", title: "可视化指南 · Google Cloud Professional Cloud Architect", footer: "本指南基于文档《Google Cloud Certified Professional Cloud Architect》编写，并依据 Google Cloud 官方文档（Developer Knowledge MCP）更新。请务必查阅官方考试指南：", tip: "💡 提示", warn: "⚠️ 注意", exam: "🎯 考试要点", update: "🔄 已更新（已对照官方文档核实）", info: "ℹ️ 说明" },
  ja: { guide: "ビジュアルガイド", search: "検索（例: Spanner、VPN…）", theme: "🌓 テーマ", expand: "すべて展開", collapse: "すべて折りたたむ", top: "トップへ戻る", lang: "言語", menu: "☰ メニュー", title: "ビジュアルガイド · Google Cloud Professional Cloud Architect", footer: "本ガイドは文書「Google Cloud Certified Professional Cloud Architect」を基に作成し、Google Cloud 公式ドキュメント（Developer Knowledge MCP）で更新しています。必ず公式の試験ガイドを確認してください：", tip: "💡 ヒント", warn: "⚠️ 注意", exam: "🎯 試験のポイント", update: "🔄 更新済み（公式ドキュメントで確認）", info: "ℹ️ 補足" },
};
const swapCert = (u, cert) => Object.fromEntries(Object.entries(u).map(([k, v]) => [k, v.replaceAll("Professional Cloud Architect", cert)]));

const META_DESC = {
  pca: {
    es: "Resumen visual y actualizado del temario del examen Google Cloud Professional Cloud Architect: IAM, almacenamiento, redes, cómputo, GKE, datos y DevOps, con trucos de examen y autoevaluación.",
    ca: "Resum visual i actualitzat del temari de l'examen Google Cloud Professional Cloud Architect: IAM, emmagatzematge, xarxes, còmput, GKE, dades i DevOps, amb trucs d'examen i autoavaluació.",
    en: "An up-to-date visual summary of the Google Cloud Professional Cloud Architect exam syllabus: IAM, storage, networking, compute, GKE, data and DevOps, with exam tricks and self-assessment questions.",
    de: "Eine aktuelle visuelle Zusammenfassung des Prüfungsstoffs für Google Cloud Professional Cloud Architect: IAM, Storage, Netzwerke, Compute, GKE, Daten und DevOps mit Prüfungstipps und Selbsttest.",
    zh: "Google Cloud Professional Cloud Architect 考试大纲的最新可视化摘要：IAM、存储、网络、计算、GKE、数据与 DevOps，附考试要点与自测题。",
    ja: "Google Cloud Professional Cloud Architect 試験範囲の最新ビジュアル要約：IAM、ストレージ、ネットワーキング、コンピューティング、GKE、データ、DevOps を試験ポイントと自己確認問題付きで解説。",
  },
  pne: {
    es: "Resumen visual y actualizado del temario del examen Google Cloud Professional Cloud Network Engineer: VPC, enrutamiento, balanceo, seguridad de red, híbrido y automatización, con trucos de examen y autoevaluación.",
    ca: "Resum visual i actualitzat del temari de l'examen Google Cloud Professional Cloud Network Engineer: VPC, encaminament, balanceig, seguretat de xarxa, híbrid i automatització, amb trucs d'examen i autoavaluació.",
    en: "An up-to-date visual summary of the Google Cloud Professional Cloud Network Engineer exam syllabus: VPC, routing, load balancing, network security, hybrid and automation, with exam tricks and self-assessment questions.",
    de: "Eine aktuelle visuelle Zusammenfassung des Prüfungsstoffs für Google Cloud Professional Cloud Network Engineer: VPC, Routing, Load Balancing, Netzwerksicherheit, Hybrid und Automatisierung mit Prüfungstipps und Selbsttest.",
    zh: "Google Cloud Professional Cloud Network Engineer 考试大纲的最新可视化摘要：VPC、路由、负载均衡、网络安全、混合云与自动化，附考试要点与自测题。",
    ja: "Google Cloud Professional Cloud Network Engineer 試験範囲の最新ビジュアル要約：VPC、ルーティング、ロードバランシング、ネットワークセキュリティ、ハイブリッド、自動化を試験ポイントと自己確認問題付きで解説。",
  },
};
const LANG_NAME = { es: "Español", ca: "Català", en: "English", de: "Deutsch", zh: "中文（简体）", ja: "日本語" };

/* ------------------------------------------------------------------ *
 * Page assembly
 * ------------------------------------------------------------------ */
const b64 = (p) => readFileSync(p).toString("base64");
const jsSafe = (s) => s.replaceAll("</", "<\\/");

const APP_LITE = `
(function(){
  const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
  const root=document.documentElement;
  let allOpen=false;
  let saved=null; try{saved=localStorage.getItem('theme')}catch(e){}
  if(saved)root.dataset.theme=saved;
  $('#theme').addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}});
  const side=$('.sidebar');
  $('.menu-btn').addEventListener('click',()=>side.classList.toggle('open'));
  $$('.sidebar nav a').forEach(a=>a.addEventListener('click',()=>side.classList.remove('open')));
  const links=$$('.sidebar nav a');
  const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id))}})},{rootMargin:'-20% 0px -70% 0px'});
  secs.forEach(s=>io.observe(s));
  const input=$('#q');
  const blocks=$$('.chapter .card,.chapter .callout,.chapter .table-wrap,.chapter details.qa,.chapter figure');
  const runSearch=()=>{const q=input.value.trim().toLowerCase();blocks.forEach(b=>b.classList.toggle('hidden-by-search',q.length>1&&!b.textContent.toLowerCase().includes(q)));$$('.chapter').forEach(c=>c.classList.toggle('hidden-by-search',!!q&&q.length>1&&!c.textContent.toLowerCase().includes(q)))};
  input.addEventListener('input',runSearch);
  const EXPAND=JSON.parse(document.getElementById('labels').textContent);
  $('#toggleAll').addEventListener('click',()=>{const ds=$$('details');allOpen=ds.some(d=>!d.open);ds.forEach(d=>d.open=allOpen);$('#toggleAll').textContent=allOpen?EXPAND.collapse:EXPAND.expand});
  const bar=$('#progress'),top=$('#totop');
  const upd=()=>{const p=root.scrollTop/(root.scrollHeight-root.clientHeight||1);bar.style.width=(p*100)+'%';top.classList.toggle('show',root.scrollTop>600)};
  addEventListener('scroll',upd,{passive:true});upd();
  top.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
  $('#lang').addEventListener('change',(e)=>{location.href=location.pathname.replace(/\\/(es|ca|en|de|zh|ja)\\/?$/,'/'+e.target.value+'/')});
})();
`;
// guard: the embedded app script must compile
new Function(APP_LITE);

function buildGuide(g) {
  const base = join(ROOT, g.dir);
  const css = readFileSync(join(base, "assets/styles.css"), "utf8");
  const logoUri = "data:image/svg+xml;base64," + b64(join(base, "assets/google-cloud-logo.svg"));
  const iconUri = "data:image/svg+xml;base64," + b64(join(base, "assets/google-cloud-icon.svg"));
  const files = readdirSync(join(base, "sections")).filter((f) => f.endsWith(".html")).sort();
  const colors = ["#1a73e8", "#ea4335", "#f9ab00", "#188038", "#8e44ad", "#00897b"];

  // concatenate + accent colors + cert badge (same as build.py)
  let body = "";
  let ci = 0;
  for (const f of files) {
    let txt = readFileSync(join(base, "sections", f), "utf8");
    const c = colors[ci % colors.length];
    ci++;
    txt = txt.replace(/<section class="chapter"[^>]*>/g, (m) => m.replace('<section class="chapter"', `<section style="--accent:${c}" class="chapter"`));
    txt = txt.replace('<div class="dots"></div>', `<div class="dots"></div><div class="gc-logo"><img src="${logoUri}" alt="Google Cloud"></div><span class="cert">${g.certUpper}</span>`);
    body += txt;
  }

  const { root, T, A } = process(body);

  for (const lang of LANGS) {
    let dict = { t: {}, a: {} };
    if (lang !== "es") {
      dict = JSON.parse(readFileSync(join(base, "i18n", `${lang}.json`), "utf8"));
    }
    const mainHtml = renderTranslated(root, dict);
    const U = g.id === "pca" ? UI[lang] : swapCert(UI[lang], g.cert);

    // sidebar nav: id + icon + translated title
    const nav = [];
    let m;
    const fullRe = /<section style="[^"]*" class="chapter" id="([^"]+)" data-title="([^"]*)"(?: data-icon="([^"]*)")?/g;
    while ((m = fullRe.exec(mainHtml))) {
      nav.push(`<a href="#${m[1]}" data-nav="${m[1]}"><span class="n">${m[3] || "•"}</span><span class="t">${m[2]}</span></a>`);
    }

    const options = LANGS.map((l) => `<option value="${l}"${l === lang ? " selected" : ""}>${LANG_NAME[l]}</option>`).join("");
    const canonical = `${SITE}/guias/${g.id}/${lang}/`;
    const hreflang = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}/guias/${g.id}/${l}/">`).join("\n");
    const calloutCss = `html[lang="${lang}"]{` + ["tip", "warn", "exam", "update", "info"].map((k) => `--t-${k}:${JSON.stringify(U[k])};`).join("") + "}";

    const page = `<!doctype html>
<html lang="${lang}" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${U.title}</title>
<meta name="description" content="${META_DESC[g.id][lang].replaceAll('"', "&quot;")}">
<link rel="canonical" href="${canonical}">
${hreflang}
<meta property="og:type" content="article">
<meta property="og:title" content="${U.title.replaceAll('"', "&quot;")}">
<meta property="og:description" content="${META_DESC[g.id][lang].replaceAll('"', "&quot;")}">
<meta property="og:url" content="${canonical}">
<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<style>${css}
${calloutCss}</style>
</head>
<body>
<div id="progress"></div>
<button class="btn menu-btn" aria-label="${U.menu}">${U.menu}</button>
<aside class="sidebar">
  <div class="brand"><img src="${iconUri}" alt="Google Cloud"><div><span>${U.guide}</span><br><small>${g.cert}</small></div></div>
  <select id="lang" aria-label="${U.lang} / Language">${options}</select>
  <input id="q" type="search" placeholder="${U.search.replaceAll('"', "&quot;")}" aria-label="${U.search.replaceAll('"', "&quot;")}">
  <div class="tools"><button class="btn" id="theme">${U.theme}</button><button class="btn" id="toggleAll">${U.expand}</button></div>
  <nav>${nav.join("")}</nav>
</aside>
<main>
${mainHtml}
<footer class="foot"><img src="${logoUri}" alt="Google Cloud"><span>${U.footer}</span> <a href="${g.certLink}">cloud.google.com/learn/certification</a></footer>
</main>
<button id="totop" title="${U.top}" aria-label="${U.top}">↑</button>
<script type="application/json" id="labels">${jsSafe(JSON.stringify({ expand: U.expand, collapse: U.collapse }))}</script>
<script>${jsSafe(APP_LITE)}</script>
</body>
</html>`;

    const out = join(ROOT, "public", "guias", g.id, lang, "index.html");
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, page);
    // Markdown export: H1 title + translated body (diagrams degrade to their caption)
    const md = toMarkdown(mainHtml, U.title);
    writeFileSync(join(dirname(out), "guia.md"), md);
    console.log(`OK ${out} (${Math.round(page.length / 1024)} KB, ${nav.length} chapters, md ${Math.round(md.length / 1024)} KB)`);
  }
}

/* ------------------------------------------------------------------ *
 * Markdown export (turndown over the translated HTML)
 * ------------------------------------------------------------------ */
function toMarkdown(mainHtml, title) {
  // strip decorative chrome the text export cannot represent
  const html = mainHtml
    .replaceAll(/<div class="gc-logo">[\s\S]*?<\/div>/g, "")
    .replaceAll(/<span class="cert">[\s\S]*?<\/span>/g, "")
    .replaceAll(/<svg[\s\S]*?<\/svg>/g, "");
  const td = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-" });
  td.use(gfm);
  // SVG diagrams were stripped: keep their caption as an italic line
  td.addRule("figure", {
    filter: "figure",
    replacement: (_content, node) => {
      const cap = node.querySelector("figcaption");
      return cap ? `\n*${cap.textContent.trim()}*\n` : "\n";
    },
  });
  // <details> -> bold summary line + content (works for .qa and .fold)
  td.addRule("details", {
    filter: "details",
    replacement: (content, node) => {
      const sum = node.querySelector("summary");
      const sumText = sum ? sum.textContent.trim() : "";
      let body = content.trim();
      if (sumText && body.startsWith(sumText)) body = body.slice(sumText.length).trim();
      return `\n${sumText ? `**${sumText}**` : ""}${body ? `\n\n${body}` : ""}\n`;
    },
  });
  return `# ${title}\n\n${td.turndown(html).replaceAll(/\n{3,}/g, "\n\n").trim()}\n`;
}

/* ------------------------------------------------------------------ *
 * PDF export (system Chrome/Edge headless over the generated pages)
 * ------------------------------------------------------------------ */
const CHROME_CANDIDATES = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium-browser",
];

const PDF_CSS = `
  /* print-only restyle: shadows, gradients and color-emoji glyphs rasterize
     into ~2,000 image XObjects per PDF (40 MB); dropping them yields ~3.5 MB */
  .sidebar, .menu-btn, #progress, #totop { display: none !important; }
  main { margin-left: 0 !important; }
  * { box-shadow: none !important; text-shadow: none !important; background-image: none !important; }
  .chapter { break-before: page; }
  .chapter:first-of-type { break-before: auto; }
  pre, .table-wrap, figure { break-inside: avoid; }
`;
/** Decorative pictographs rasterize into PDF images; the text keeps its meaning without them. */
const stripEmoji = (s) => s.replaceAll(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{2190}-\u{21FF}]/gu, "");

async function generatePdfs(jobs) {
  const executablePath = CHROME_CANDIDATES.find((p) => {
    try {
      readFileSync(p);
      return true;
    } catch {
      return false;
    }
  });
  if (!executablePath) {
    console.warn("PDF skipped: no Chrome/Edge found in the usual locations");
    return;
  }
  const browser = await puppeteer.launch({ executablePath, headless: true, defaultViewport: null });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(120000);
    for (const { file, out, lang, calloutVars } of jobs) {
      console.log(`PDF ${out} ...`);
      await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
      await page.evaluate(() => {
        document.documentElement.removeAttribute("data-theme"); // light, print-friendly
        document.querySelectorAll("details").forEach((d) => (d.open = true));
      });
      // emoji glyphs rasterize into color images in print; replace them in text nodes
      await page.evaluate(() => {
        const rx = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{2190}-\u{21FF}]/gu;
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          if (rx.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(rx, "");
        }
        document.querySelectorAll("[aria-label]").forEach((el) => {
          const v = el.getAttribute("aria-label");
          if (rx.test(v)) el.setAttribute("aria-label", v.replace(rx, ""));
        });
      });
      await page.addStyleTag({ content: PDF_CSS });
      // callout titles are CSS var content strings; feed them pre-stripped
      await page.addStyleTag({
        content: `html{${["tip", "warn", "exam", "update", "info"]
          .map((k) => `--t-${k}:"${stripEmoji(calloutVars[k])}"`)
          .join(";")}}`,
      });
      await page.evaluate(() => document.fonts.ready);
      await page.pdf({
        path: out,
        format: "A4",
        printBackground: true,
        margin: { top: "14mm", bottom: "14mm", left: "11mm", right: "11mm" },
        displayHeaderFooter: true,
        headerTemplate: "<div></div>",
        footerTemplate:
          '<div style="width:100%;text-align:center;font-size:9px;color:#888;"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      });
      console.log(`PDF ${out}`);
    }
  } finally {
    await browser.close();
  }
}

for (const g of GUIDES) buildGuide(g);

// PDF pass: browser runs once, one page per HTML file just generated
const pdfJobs = [];
for (const g of GUIDES) {
  for (const lang of LANGS) {
    const dir = join(ROOT, "public", "guias", g.id, lang);
    pdfJobs.push({
      file: join(dir, "index.html"),
      out: join(dir, "guia.pdf"),
      lang,
      calloutVars: g.id === "pca" ? UI[lang] : swapCert(UI[lang], g.cert),
    });
  }
}
await generatePdfs(pdfJobs);
