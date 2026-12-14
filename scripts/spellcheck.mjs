#!/usr/bin/env node
/**
 * Hunspell-based spelling check for the user-facing copy of the site.
 *
 * Every visible string lives in src/i18n/{ca,es,en}.json, so this script walks
 * the three files, feeds the strings to hunspell with the matching dictionary
 * and prints the words it does not know, grouped by language.
 *
 * Noise control:
 * - URLs, e-mails and code-ish tokens are stripped before checking.
 * - Acronyms (ALL CAPS), camelCase identifiers and one/two-letter tokens are
 *   ignored.
 * - Known project and brand names live in scripts/spellcheck-allow.txt.
 *
 * Usage:
 *   node scripts/spellcheck.mjs [--all]
 *   --all  also print the ignored tokens (useful for curating the allowlist)
 *
 * Dictionary strategy:
 *   es  -> es_ES,en_US   (English tech terms are intentional in the copy)
 *   ca  -> ca,en_US      (same)
 *   en  -> en_US only    (so a Spanish/Catalan leak into the English copy is flagged)
 *
 * Requirements:
 *   hunspell + dictionaries <dict>.dic/<dict>.aff in $DICPATH, ~/.local/share/hunspell
 *   or /usr/share/hunspell (this repo expects es_ES, ca and en_US).
 */
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const showAll = process.argv.includes("--all");

const LANGS = [
  { code: "es", dict: "es_ES,en_US", splitApostrophe: true },
  { code: "ca", dict: "ca,en_US", splitApostrophe: true },
  { code: "en", dict: "en_US", splitApostrophe: false },
];

/** Keys whose values are data, not copy. */
const DATA_KEYS = new Set(["status", "image", "url", "hreflang"]);

const allowFile = join(root, "scripts", "spellcheck-allow.txt");
const allow = new Set(
  existsSync(allowFile)
    ? readFileSync(allowFile, "utf8")
        .split("\n")
        .map((l) => l.replace(/#.*/, "").trim().toLowerCase())
        .filter(Boolean)
    : []
);

/** Collect every leaf string with its key path. */
function walk(node, path, out) {
  if (typeof node === "string") {
    out.push({ path, text: node });
    return out;
  }
  if (Array.isArray(node)) {
    node.forEach((value, i) => walk(value, `${path}[${i}]`, out));
    return out;
  }
  if (node && typeof node === "object") {
    for (const key of Object.keys(node)) {
      if (DATA_KEYS.has(key) && typeof node[key] === "string") continue;
      walk(node[key], path ? `${path}.${key}` : key, out);
    }
  }
  return out;
}

/** Text handed to hunspell: URLs, e-mails and paths would only add noise. */
function clean(text, splitApostrophe) {
  let out = text
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\b[\w.+-]+@[\w-]+\.[\w.]+\b/g, " ")
    .replace(/\b\S*[._/]\S*\b/g, " ")
    .replace(/\b\d[\w%]*\b/g, " ");
  // In ca/es an apostrophe joins a clitic to the next word (d'Astro, l'inici):
  // check both halves instead of the joined form.
  if (splitApostrophe) out = out.replace(/['’]/g, " ");
  return out;
}

function isNoise(word) {
  if (word.length <= 2) return true;
  if (/[0-9]/.test(word)) return true;
  if (allow.has(word.toLowerCase())) return true;
  if (/[A-Z].*[A-Z]/.test(word)) return true; // acronyms: GCP, NGINX, IAM
  if (/[a-z][A-Z]/.test(word)) return true; // camelCase: TerraMorph, ProgramacioDocent
  return false;
}

/** Locate the hunspell binary without depending on the caller's PATH. */
function findHunspell() {
  const candidates = [
    "hunspell",
    "/home/linuxbrew/.linuxbrew/bin/hunspell",
    "/usr/local/bin/hunspell",
    "/usr/bin/hunspell",
    join(homedir(), ".local", "bin", "hunspell"),
  ];
  for (const bin of candidates) {
    const probe = spawnSync(bin, ["-v"], { encoding: "utf8" });
    if (!probe.error && probe.status === 0) return bin;
  }
  return null;
}

/** Directory holding <dict>.dic/<dict>.aff, or null when none has them all. */
function findDictDir(dicts) {
  const dirs = [
    process.env.DICPATH,
    join(homedir(), ".local", "share", "hunspell"),
    join(homedir(), ".hunspell"),
    "/usr/share/hunspell",
    "/usr/share/myspell",
    "/usr/share/myspell/dicts",
  ].filter(Boolean);
  for (const dir of dirs) {
    if (dicts.every((d) => existsSync(join(dir, `${d}.dic`)) && existsSync(join(dir, `${d}.aff`)))) {
      return dir;
    }
  }
  return null;
}

const BIN = findHunspell();
if (!BIN) {
  console.error(
    "hunspell no está instalado. Instálalo (por ejemplo `brew install hunspell`) y añade los diccionarios es_ES, ca y en_US a ~/.local/share/hunspell."
  );
  process.exit(2);
}

const ALL_DICTS = [...new Set(LANGS.flatMap((l) => l.dict.split(",")))];
const DICT_DIR = findDictDir(ALL_DICTS);
if (!DICT_DIR) {
  console.error(
    `Faltan diccionarios de hunspell (${ALL_DICTS.join(", ")}). Buscados en $DICPATH, ~/.local/share/hunspell y /usr/share/hunspell.`
  );
  process.exit(2);
}

let total = 0;

for (const { code, dict, splitApostrophe } of LANGS) {
  const file = join(root, "src", "i18n", `${code}.json`);
  const entries = walk(JSON.parse(readFileSync(file, "utf8")), "", []);

  const lines = entries.map((e) => clean(e.text, splitApostrophe));
  const run = spawnSync(BIN, ["-d", dict, "-l", "-i", "utf-8"], {
    input: lines.join("\n") + "\n",
    encoding: "utf8",
    env: { ...process.env, DICPATH: DICT_DIR },
  });

  if (run.error) {
    console.error(`hunspell no disponible: ${run.error.message}`);
    process.exit(2);
  }
  if (run.status !== 0) {
    console.error(`hunspell (${dict}) falló con código ${run.status}:\n${run.stderr}`);
    process.exit(run.status ?? 2);
  }

  const raw = [...new Set(run.stdout.split("\n").map((w) => w.trim()).filter(Boolean))];
  const noise = raw.filter(isNoise).sort();
  const hits = raw.filter((w) => !isNoise(w)).sort();

  console.log(`\n## ${code} (${dict}) — ${entries.length} cadenas`);

  if (hits.length === 0) {
    console.log("  sin palabras desconocidas");
  }
  for (const word of hits) {
    const where = entries
      .filter((e) => clean(e.text, splitApostrophe).includes(word))
      .map((e) => e.path)
      .slice(0, 3);
    console.log(`  ${word}  ←  ${where.join(", ")}${where.length === 3 ? " (…)" : ""}`);
  }

  if (showAll && noise.length) {
    console.log(`  ignoradas (${noise.length}): ${noise.join(" ")}`);
  }

  total += hits.length;
}

console.log(`\nTotal: ${total} palabra(s) desconocida(s).`);
