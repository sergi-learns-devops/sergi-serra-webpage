# AGENTS.md — Contexto para IA/agentes · Guía visual PCA

> Lee este fichero antes de tocar nada. Es la fuente de verdad sobre qué es este proyecto y cómo se mantiene.

## 1. Qué es
Guía de estudio **visual, autocontenida y multiidioma** para la certificación **Google Cloud Professional Cloud Architect (PCA)**.
- Origen: el documento `../Google Cloud Certified Professional Cloud Architect.docx` (apuntes en español, de 2022-2023). **Solo lectura: no modificar nunca el .docx.**
- Volcado de texto del docx: `fuente_texto.txt` (2 208 líneas). Es la referencia de fidelidad.
- Entregable: **`Guia_Visual_PCA.html`** (≈1,4 MB, un único fichero, sin CDN ni recursos externos; logo e iconos incrustados en base64).
- Guía hermana: `../guia_visual_pne/` (Professional Cloud Network Engineer), misma arquitectura.
- Idioma base: **español de España**. Idiomas del selector: `es`, `ca` (catalán), `en`, `de`, `zh` (chino simplificado), `ja`.

## 2. Estructura
```
guia_visual/
├─ AGENTS.md               ← este fichero
├─ BRIEF.md                ← contrato de diseño y de contenido (componentes CSS, calidad, tabla de actualizaciones verificadas)
├─ fuente_texto.txt        ← texto del docx original
├─ sections/NN-*.html      ← CONTENIDO (fragmentos <section class="chapter">), la única fuente editable del contenido
├─ assets/styles.css       ← sistema de diseño (variables CSS, componentes, modo oscuro, impresión)
├─ assets/app.js           ← búsqueda, tema, selector de idioma, scrollspy, progreso, expandir/colapsar
├─ assets/google-cloud-logo.svg / google-cloud-icon.svg
├─ build.py                ← ensambla todo en Guia_Visual_PCA.html (+ textos de interfaz UI por idioma)
├─ i18n.py                 ← extrae/aplica textos traducibles (parser propio, sin dependencias)
├─ i18n_merge.py           ← valida y fusiona traducciones de i18n/work/out_<lang>_NN.json → i18n/<lang>.json
├─ i18n/GUIA_TRADUCCION.md ← reglas que deben seguir los traductores
├─ i18n/<lang>.json        ← traducciones finales {"t":{id:html},"a":{id:texto}}
├─ i18n/work/              ← lotes de trabajo (chunk_NN.json, out_*.json, report_*.json); regenerable
└─ Guia_Visual_PCA.html    ← ARTEFACTO GENERADO: no editar a mano
```

### Capítulos (`sections/`)
| Fichero | Ids | Contenido |
|---|---|---|
| 00-examen | cap-00 | Cabecera/hero, examen vigente, Well-Architected, casos de estudio, mapa de la guía |
| 01-fundamentos | cap-01 | Jerarquía de recursos, proyectos, facturación |
| 02-iam | cap-02 | IAM, SSO/GCDS, Audit Logs, cuentas de servicio |
| 03-almacenamiento | cap-03 | Discos, SSD local, Cloud Storage, Filestore, transferencia |
| 04-bases-de-datos | cap-04 | Cloud SQL, Spanner, Bigtable, Firestore, Memorystore, BigQuery |
| 05-red | cap-05 | VPC, LB, DNS, híbrida, Armor, NAT… (versión resumida; el detalle está en la guía PNE) |
| 06-computo | cap-06 | Compute Engine, VMware, Bare Metal, Distributed Cloud |
| 07-gke | cap-07 | GKE y Kubernetes |
| 08-serverless-ops | cap-08, cap-08b | App Engine/Run/Functions y Observability |
| 09-datos-devops-ia | cap-09…cap-13 | Datos, CI/CD, IA/ML+APIs, despliegues, anexo/SRE |
| 10-chuleta | cap-14 | Decisiones rápidas, cambios vs. apuntes, glosario |

## 3. Cómo se construye
```bash
cd guia_visual
python3 build.py              # genera Guia_Visual_PCA.html con las traducciones existentes
python3 build.py --extract    # además regenera i18n/work/chunk_NN.json (textos en español a traducir)
python3 i18n_merge.py [ca en de zh ja]   # valida/fusiona out_<lang>_NN.json → i18n/<lang>.json
```
Solo **Python 3 estándar** (no hay `bs4`/`lxml`; no instales dependencias para esto). `build.py`:
1. Concatena `sections/*.html` en orden alfabético y asigna color de acento (`--accent`) por capítulo.
2. Inserta logo en el hero (`<div class="dots">`) y construye el menú lateral a partir de `data-title`/`data-icon` de cada `<section>`.
3. Pasa el HTML por `i18n.process()`: cada texto traducible recibe `data-i="<sha1[:8]>"`; atributos (`aria-label`, `data-title`, `placeholder`, `alt`) reciben `data-ia="attr:id|…"`.
4. Incrusta `ui-data` (textos de interfaz, definidos en `build.py`→`UI`) y `i18n-data` (diccionarios) como JSON, y el JS.
5. El JS cambia el idioma sustituyendo `innerHTML` por la traducción del id; si falta una traducción **se muestra el español**.

## 4. Flujo de trabajo habitual
- **Editar contenido** → modificar `sections/NN-*.html` (nunca el HTML generado) → `python3 build.py`.
- **Si cambias textos en español**: los ids son hash del texto; los textos nuevos/modificados quedan sin traducir (aparecen en español). Para traducirlos: `build.py --extract` → traducir lotes → `i18n_merge.py` → `build.py`. Traduce solo lo que falte (compara claves de `chunk_*.json` con `i18n/<lang>.json`).
- **Reglas para traductores**: `i18n/GUIA_TRADUCCION.md` (conservar etiquetas HTML idénticas y en el mismo orden, no traducir `<code>`, comandos, nombres de producto de Google Cloud, siglas, emojis; entidades intactas; JSON válido). `i18n_merge.py` descarta lo que incumpla (la comparación de `<code>` es por conjunto ordenado).
- **Nuevo idioma**: añadirlo a `LANGS` y a `UI` en `build.py`, traducir los lotes y fusionar. Para CJK ya existen fuentes y `line-height` en CSS.

## 5. Convenciones de diseño (resumen; detalle en BRIEF.md)
- Cada fichero: `<section class="chapter" id="cap-NN" data-title="…" data-icon="…">` con `chapter-head` (`chapter-num`, `h2`, `lead`).
- Componentes: `.grid cols-2|3|4` + `.card[ red|yellow|green|purple|teal ]`, `.callout tip|warn|exam|update|info`, `.table-wrap>table`, `pre.cmd`, `.flow/.step`, `.tree`, `.spectrum`, `figure.diagram>svg`, `details.qa` (autoevaluación), `details.fold`, `.badge[.upd]`, `.sm`.
- Etiquetas de los callouts salen de CSS (`content:var(--t-…)`, definidas por idioma en `build.py`); no las escribas en el HTML.
- SVG: `role="img"` + `aria-label`, `<marker id>` único por figura, clases `box/fill-*/line/arr`. Nada de `<script>`, nada de recursos remotos.
- `callout update` / `badge upd` = diferencia entre los apuntes originales y la realidad vigente (verificada). «Ampliación» = conocimiento general **no verificado** con documentación oficial.

## 6. Hechos verificados (Google Developer Knowledge MCP, dic-2026) que la guía incorpora
`gsutil`→`gcloud storage` (gsutil sale de la CLI tras mar-2027) · Autoclass (transiciones y reglas) · Hyperdisk (Balanced, HA, Extreme, Throughput, ML) · Deployment Manager sin soporte desde 1-abr-2026 y apagado 30-jun-2027 → Infrastructure Manager (Terraform) · Container Registry → Artifact Registry · Cloud Debugger apagado (31-may-2023) · Cloud Source Repositories en End of Sale · Cloud Functions → Cloud Run functions · Anthos → GKE Enterprise / Cloud Service Mesh · Stackdriver → Google Cloud Observability · examen PCA: 2 h, 50–60 preguntas, 200 USD, EN/JA, 2 casos de entre EHR Healthcare, Altostrat Media, Cymbal Retail y KnightMotives; Well-Architected Framework.

## 7. Lo que NO está verificado / limitaciones conocidas
- Pesos de las secciones 2–6 del examen PCA: no confirmados (solo ~30 % de la sección 1).
- Datalab → Vertex AI Workbench/Colab Enterprise, AlloyDB, Datastream, DMS, Cloud Deploy, Vertex AI/Gemini/Apigee, equivalentes `gcloud storage` de `rewrite/lifecycle/rsync/mv/sign-url` y sus flags: **ampliaciones sin contrastar**.
- El árbol «¿qué BBDD debería usar?» es elaboración propia (en el docx era una imagen sin texto).
- Los docx contienen imágenes (76) que no están en el texto; la guía las sustituye por diagramas SVG/tablas propios.
- Las traducciones (ca/en/de/zh/ja) las hicieron agentes de IA: la estructura está validada por script, **la calidad no está revisada por hablantes nativos** (revisar zh y ja especialmente).
- En el docx hay una incoherencia sobre «error de host» en SSD local (aparece en las dos listas); se conservó y se avisó.
- Revisión visual hecha solo en parte (cabecera, jerarquía de recursos, balanceo global en modo oscuro, japonés). No se ha auditado cada capítulo en cada idioma (posibles desbordes de etiquetas cortas de SVG en alemán).

## 8. Reglas para agentes que modifiquen este proyecto
1. No modificar los `.docx` ni `fuente_texto.txt`.
2. No editar `Guia_Visual_PCA.html`; regenerar con `build.py`.
3. No añadir dependencias ni recursos externos; el HTML debe seguir funcionando offline.
4. Conservar datos, cifras, comandos y roles del origen; si corriges un error del docx, avísalo con `callout info` o `update`.
5. Usar `gcloud storage` en vez de `gsutil` en ejemplos nuevos.
6. Tras cambios: `python3 build.py`, comprobar HTML bien cerrado y, si es posible, abrir en navegador (servir con `python3 -m http.server`; `file://` puede estar bloqueado en herramientas de navegador) y revisar consola y SVG.
7. Al ejecutar herramientas en paralelo, no encadenes en la misma tanda un build con la escritura de los ficheros que consume (ocurrió una carrera que dejó fuera dos capítulos).
8. Limpia temporales (capturas, `__pycache__`, `.playwright-mcp/`).
9. Mantén el tono: claro, directo, didáctico, orientado a examen; marca siempre qué es verificado y qué es ampliación.
