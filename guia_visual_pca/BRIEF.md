# BRIEF — Guía visual Google Cloud Professional Cloud Architect (PCA)

Idioma: **español**. Público: persona que prepara el examen PCA. Fuente: `fuente_texto.txt` (volcado del docx original, que NO se modifica).
Resultado: una guía HTML visual, autocontenida, sin dependencias externas (nada de CDN).

## Qué debe producir cada agente
Un **fragmento HTML** en `guia_visual/sections/NN-nombre.html` (solo `<section>…</section>`, sin `<html>`/`<head>`/`<body>`).
`build.py` los concatena por orden alfabético y los envuelve con `assets/styles.css` + `assets/app.js`.
**No toques** `assets/`, `build.py`, `BRIEF.md`, ni ficheros de otros agentes. Tampoco el .docx.

## Estructura obligatoria de cada fichero
```html
<section class="chapter" id="cap-NN" data-title="Título corto para el menú" data-icon="🗄️">
  <div class="chapter-head"><div class="chapter-num">NN</div>
    <div><h2>Título</h2><p class="lead">Una frase de qué cubre y por qué importa en el examen.</p></div></div>
  ... contenido ...
</section>
```
(Un fichero puede contener varias `<section>` solo si el fichero cubre varios capítulos; cada una con su id `cap-NN-x`.)

## Componentes CSS disponibles (usa SOLO estos; no escribas CSS propio salvo atributos `style` mínimos)
- Títulos: `h3` (tema), `h4` (subtema).
- Rejilla: `<div class="grid cols-2|cols-3|cols-4">` con `<div class="card [red|yellow|green|purple|teal]"><span class="icon">🔐</span><h4>…</h4><p>…</p><ul>…</ul></div>`
- Insignias: `<span class="badge [red|green|yellow|purple|teal|upd]">texto</span>` (`upd` = contenido actualizado).
- Avisos: `<div class="callout tip|warn|exam|update|info"><p>…</p></div>` (el título lo pone el CSS). `exam` = trampa/regla típica de examen; `update` = diferencia entre el documento original y la realidad vigente.
- Tablas: `<div class="table-wrap"><table><thead>…</thead><tbody>…</tbody></table></div>`
- Comandos: `<pre class="cmd"><span class="c"># comentario</span>\ncomando</pre>` (escapa `<` `>` como `&lt;` `&gt;`). Usa `gcloud storage` en lugar de `gsutil` (ver actualizaciones).
- Flujos: `<div class="flow"><div class="step [red|green|yellow|purple]"><b>Paso</b>detalle</div>…</div>` (`flow v` = vertical).
- Árbol/jerarquía: `<div class="tree"><div class="node">Org</div><div class="arrow">⬇</div><div class="row"><div class="node">…</div></div></div>`
- Espectro (p. ej. clases de almacenamiento): `<div class="spectrum"><div style="background:#1a73e8"><b>Standard</b>0 días</div>…</div>`
- Diagramas: `<figure class="diagram"><svg viewBox="0 0 W H" role="img" aria-label="…"><defs><marker id="ahNN" …/></defs>…</svg><figcaption>…</figcaption></figure>`
  Clases SVG: `box` (+`r y g p t`), `fill-b|r|y|g|p|t`, `line`, `arr`, `text.sm`. **IDs únicos** (el marker del CSS es `#ah`; define tu propio `<marker id="ah">` en cada SVG o usa un id con prefijo del capítulo y `style="marker-end:url(#ahNN)"`). Tamaño de letra legible (≥11px efectivos).
- Autoevaluación: `<details class="qa"><summary>Pregunta tipo examen…</summary><p>Respuesta + por qué.</p></details>` — al final de cada capítulo, **3–5 preguntas** de escenario como las del examen.
- Plegables largos: `<details class="fold"><summary>…</summary>…</details>`

## Criterios de calidad
1. **Visual primero**: cada tema grande lleva al menos un elemento visual (diagrama SVG, flujo, árbol, espectro, tabla comparativa o tarjetas). Evita muros de texto; frases cortas.
2. **Fidelidad**: conserva todos los conceptos, cifras, límites, comandos y roles del documento fuente. No inventes datos. Si dudas de un dato, déjalo como en la fuente con aviso `callout update` solo si está en la lista de actualizaciones.
3. **Orientado al examen PCA**: añade `callout exam` con reglas de decisión típicas ("si el enunciado dice X → elige Y") y una tabla "cuándo usar qué" en cada capítulo. Puedes ampliar con conocimiento fiable del examen, marcándolo cuando sea contenido nuevo (`badge upd` o `callout update`).
4. **Accesibilidad**: SVG con `role="img"` y `aria-label`; no dependas solo del color; texto con buen contraste (usa las clases, no colores fijos).
5. HTML válido y bien cerrado; sin `<script>`, sin recursos externos, sin emojis rotos.
6. Longitud razonable: densa pero escaneable (≈ 300–700 líneas HTML por capítulo grande).

## ACTUALIZACIONES VERIFICADAS (Google Developer Knowledge MCP + docs oficiales, fecha de la guía: dic-2026)
El documento original es de 2022-2023. Incorpora estas correcciones con `callout update` cuando toque el tema:

| Tema | En el documento original | Realidad verificada |
|---|---|---|
| CLI de Cloud Storage | `gsutil` | **`gcloud storage`** es el recomendado; `gsutil` es legado y tras marzo 2027 dejará de venir incluido en la gcloud CLI (solo PyPI). Equivalencias: `gsutil mb gs://b` → `gcloud storage buckets create gs://b`; `gsutil ls` → `gcloud storage ls`; `gsutil du` → `gcloud storage du`; `gsutil rm -r` → `gcloud storage rm -r`; `gsutil cp` → `gcloud storage cp`. |
| Clases de Cloud Storage | Standard/Nearline/Coldline/Archive | Siguen vigentes. Mínimos: Standard 0 d, Nearline 30 d, Coldline 90 d, Archive 365 d. Autoclass: transiciones Standard→Nearline a 30 d sin acceso, →Coldline a 90 d, →Archive a 365 d (clase terminal configurable: Nearline por defecto o Archive); leer un objeto (GET) lo devuelve a Standard; objetos < 128 KiB no se gestionan; no hay cargos por eliminación temprana/recuperación en objetos Autoclass (sí tarifa de gestión por objeto). |
| Discos persistentes | pd-standard/balanced/ssd/extreme | Siguen existiendo, pero **Hyperdisk** es la familia de nueva generación: Hyperdisk Balanced (la recomendada para la mayoría: apps empresariales, discos de arranque, Postgres/MySQL; hasta 160 000 IOPS / 2 400 MiB/s), Balanced High Availability (replica en 2 zonas, RPO 0), Extreme (hasta 350 000 IOPS; SAP HANA, SQL Server/Oracle exigentes), Throughput (analítica scale-out, Hadoop/Spark/Kafka, "cold"; IOPS derivadas del throughput), ML (HPC/IA, lectura masiva de un volumen hasta 2 500 instancias). Rendimiento (IOPS/throughput) configurable independiente del tamaño. |
| Deployment Manager | herramienta IaC de GCP | **Soporte discontinuado el 1-abr-2026**; nuevos usuarios bloqueados desde 30-jun-2026; deja de funcionar tras **30-jun-2027**. Reemplazo: **Infrastructure Manager (Infra Manager)** basado en **Terraform** (estado en Cloud Storage; `DM Convert` para migrar). |
| Container Registry | registro de imágenes | **Obsoleto** (deprecado 15-may-2023; cierre de escritura desde 18-mar-2025). Reemplazo: **Artifact Registry**. |
| Cloud Debugger | depuración en producción | **Apagado el 31-may-2023**. Alternativa: open-source Snapshot Debugger (archivado 7-sep-2023). No entra ya en el examen. |
| Cloud Source Repositories | repos Git | **End of Sale** (no disponible para nuevos clientes; apagado futuro anunciado con ≥1 año de aviso). Alternativas: Secure Source Manager, GitHub/GitLab/Bitbucket vía Developer Connect / Cloud Build repositories. |
| Cloud Functions | Cloud Functions | Renombrado el 21-ago-2024: **Cloud Run functions** (2.ª gen = Cloud Run functions; 1.ª gen = "Cloud Run functions (1st gen)"). Desde feb-2025 se despliegan desde Cloud Run (GA). |
| Anthos | Anthos / Anthos Service Mesh | Anthos se rebautizó **GKE Enterprise**; hoy las capacidades se han integrado en GKE estándar o como productos/funciones separadas (Config Sync, Policy Controller, Cloud Service Mesh, Google Distributed Cloud). Usa el término "Cloud Service Mesh" para Anthos Service Mesh. |
| Operaciones | Stackdriver → Cloud Operations | Marca vigente: **Google Cloud Observability** (Cloud Monitoring, Cloud Logging con **Log Analytics**, Cloud Trace, Error Reporting, Cloud Profiler, **Managed Service for Prometheus**, Ops Agent con receptor OTLP/OpenTelemetry). |
| Dataprep / Datalab | Dataprep by Trifacta, Datalab | Datalab está obsoleto (sustituido por **Vertex AI Workbench / Colab Enterprise**, no verificado en el MCP: tratar como conocimiento general). Dataprep sigue documentado con roles IAM propios; para preparación moderna: BigQuery data preparation con Gemini y Dataform. |
| Examen PCA | secciones antiguas | **Examen actual (guía v6.x, oct-2025)**: 2 h, 50–60 preguntas test/multi-selección, 200 USD, 2 casos de estudio (20–30 % del examen) tomados de 4: **EHR Healthcare, Altostrat Media, Cymbal Retail, KnightMotives Automotive**. Marco de referencia: **Google Cloud Well-Architected Framework** (excelencia operativa, seguridad, fiabilidad, optimización del rendimiento, optimización de costes, sostenibilidad). Seis áreas: (1) Diseñar y planificar la arquitectura de la solución cloud (~30 %), (2) Gestionar y aprovisionar la infraestructura, (3) Diseñar para seguridad y cumplimiento, (4) Analizar y optimizar procesos técnicos y de negocio, (5) Gestionar implementaciones, (6) Garantizar excelencia operativa y de la solución. (Los porcentajes de las secciones 2-6 no se verificaron; no los inventes.) |

Además puedes añadir (conocimiento general del examen, marcado como "ampliación"): IA generativa en GCP (Vertex AI, Gemini), Cloud Run como opción serverless preferente, Cloud Service Mesh, Workload Identity Federation, Organization Policy, Cloud KMS/CMEK, Cloud Build + Cloud Deploy, Terraform/Infra Manager, Network Connectivity Center, Private Service Connect, Cloud Armor, SRE (SLI/SLO/SLA, presupuesto de errores).

## Reparto de capítulos y rango del fuente (`fuente_texto.txt`, líneas)
| Fichero | Contenido | Líneas fuente |
|---|---|---|
| 01-fundamentos.html | GCP en cifras, jerarquía de recursos, proyectos, facturación/presupuestos | 1–144 |
| 02-iam.html | IAM, roles, miembros, SSO/GCDS, Audit Logs, cuentas de servicio | 145–245 |
| 03-almacenamiento.html | Discos persistentes, SSD local, Cloud Storage (clases, Autoclass, retención), Filestore, transferencia de datos | 246–546 |
| 04-bases-de-datos.html | Cloud SQL, Spanner, Bigtable, Firestore, Memorystore, BigQuery, Bare Metal Oracle, árbol "¿qué BBDD?" | 547–742 |
| 05-red.html | Todo el capítulo de red (VPC, firewall, LB, DNS, CDN, híbrida, Armor, NAT, NCC…) | 743–1044 |
| 06-computo.html | Compute Engine (VM, MIG, plantillas, preemptible, Shielded, Deployment Manager, descuentos), VMware Engine, Bare Metal, Distributed Cloud | 1045–1304 y 1372–1517 |
| 07-gke.html | Google Kubernetes Engine y definiciones de Kubernetes | 1305–1371 |
| 08-serverless-ops.html | App Engine, Cloud Run, Cloud Functions + Cloud Operations (Monitoring, Logging, Trace, Profiler…) | 1518–1869 |
| 09-datos-devops-ia.html | Pub/Sub, Tasks, Dataproc, Dataflow, Dataprep, Datalab, Composer, CI/CD, IA/ML, API/Endpoints, estrategias deploy/test, Anexo (URLs firmadas, Filestore, ASM, Binary Auth, Recommender, Golden Signals, SLI/SLO) | 1870–2208 |
| 00-examen.html y 10-chuleta.html | los escribe el coordinador | — |

Lee tu rango con `read_file` (offset/limit) o `sed -n`. Los títulos del fuente aparecen como líneas sueltas; las tablas del docx salen como celdas una por línea.
