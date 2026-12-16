# AGENTS.md — Contexto para IA/agentes · Guía visual PNE

> Lee este fichero antes de tocar nada. Es la fuente de verdad sobre qué es este proyecto y cómo se mantiene.

## 1. Qué es
Guía de estudio **visual, autocontenida y multiidioma** para la certificación **Google Cloud Professional Cloud Network Engineer (PCNE/PNE)**.
- Origen: `../Google Cloud Professional Network Engineer.docx` (apuntes en español). **Solo lectura: no modificar nunca el .docx.**
- Volcado de texto: `fuente_texto.txt` (1 233 líneas). Referencia de fidelidad.
- Entregable: **`Guia_Visual_PNE.html`** (≈1,1 MB, un solo fichero, sin CDN; logo/iconos en base64).
- Guía hermana: `../guia_visual/` (Professional Cloud Architect). Comparten arquitectura, CSS, JS y pipeline de traducción; **esta guía profundiza en redes** y la del PCA solo las resume en su cap-05.
- Idioma base: **español de España**. Selector: `es`, `ca`, `en`, `de`, `zh`, `ja`.

## 2. Estructura
```
guia_visual_pne/
├─ AGENTS.md               ← este fichero
├─ BRIEF.md                ← contrato de contenido: tabla de actualizaciones verificadas + reparto de líneas del fuente por fichero (remite al BRIEF de ../guia_visual para componentes CSS)
├─ fuente_texto.txt
├─ sections/NN-*.html      ← CONTENIDO editable
├─ assets/ (styles.css, app.js, logos)
├─ build.py · i18n.py · i18n_merge.py
├─ i18n/GUIA_TRADUCCION.md, i18n/<lang>.json, i18n/work/
└─ Guia_Visual_PNE.html    ← ARTEFACTO GENERADO: no editar a mano
```
### Capítulos
| Fichero | Ids | Fuente (líneas) | Contenido |
|---|---|---|---|
| 00-examen | cap-00 | — | Hero, examen vigente (nueva versión 24-abr-2026), 6 objetivos, mapa |
| 01-vpc | cap-01 | 1–288 | Rol del PNE, VPC, rutas, Private Service Access, Serverless VPC Access, Cloud IDS, Flow Logs |
| 02-dns | cap-02 | 289–405 | Cloud DNS: zonas, DNSSEC, split horizon, reenvío, políticas, peering, comandos |
| 03-balanceo | cap-03 | 406–496 | Balanceadores, draining, afinidad, health checks, logs, NEG |
| 04-hibrida | cap-04 | 497–698 | Peering, Interconnect (L2/L3, MACsec, SLA), Cloud VPN/HA VPN, Cloud Router/BGP |
| 05-seguridad | cap-05 | 699–830, 888–900 | Firewall/Cloud NGFW, VPC Service Controls, Shared VPC/peering, Cloud Armor |
| 06-servicios | cap-06 | 831–887, 901–1017, 1051–1088 | CDN, Traffic Director→Cloud Service Mesh, NAT, NCC, Network Service Tiers, Service Directory |
| 07-operaciones-gke | cap-07, cap-08 | 1018–1050, 1089–1151 | Network Intelligence Center + monitoreo; Networking en GKE |
| 08-anexo | cap-09 | 1152–1233 | Redes heredadas, IP forwarding, logs, health checks, URL firmada, PerfKit, Golden Signals, glosario |
| 09-chuleta | cap-10 | — | Decisiones rápidas, árbol de diagnóstico por capas, cambios vs. apuntes |

## 3. Cómo se construye
```bash
cd guia_visual_pne
python3 build.py              # → Guia_Visual_PNE.html
python3 build.py --extract    # regenera i18n/work/chunk_NN.json (textos en español)
python3 i18n_merge.py [ca en de zh ja]   # valida/fusiona traducciones
```
Solo Python 3 estándar. Mecanismo i18n: cada texto traducible lleva `data-i="<sha1[:8]>"` (atributos: `data-ia`); el JS sustituye `innerHTML` por el diccionario del idioma elegido; lo no traducido se muestra en español. Los textos de interfaz (menú, botones, pie, etiquetas de callouts) están en `UI` dentro de `build.py`.

## 4. Flujo de trabajo
- Editar `sections/NN-*.html` → `python3 build.py`. No editar el HTML generado.
- Cambios en textos ⇒ hay que retraducir lo nuevo: `--extract` → traducir lotes siguiendo `i18n/GUIA_TRADUCCION.md` (conservar etiquetas idénticas, no traducir `<code>`, comandos, nombres de producto, siglas, emojis) → `i18n_merge.py` → `build.py`.
- Componentes y criterios de diseño: ver `../guia_visual/BRIEF.md` (+ `BRIEF.md` de esta carpeta). Cada capítulo de contenido debe incluir ≥1 diagrama SVG si es grande, tabla «cuándo usar qué», `callout exam` y 4–6 preguntas `details.qa` de **escenario de ingeniería de red**.
- `callout update`/`badge upd` = diferencia verificada frente a los apuntes; «ampliación» = conocimiento general no verificado.

## 5. Hechos verificados (Developer Knowledge MCP, dic-2026) incorporados
- **Cloud Armor**: Managed Protection Plus → **Enterprise** (Annual 12 meses / Paygo); DDoS bill protection y response support solo en Enterprise Annual.
- **Cloud Service Mesh** = Anthos Service Mesh + Traffic Director (plano de control gestionado de TD); plano `ISTIOD` antiguo y de clúster deprecados el 28-sep-2026.
- **Cloud IDS**: solo detecta (Packet Mirroring, Palo Alto); prevenir ⇒ Cloud NGFW Enterprise.
- **Cloud NGFW**: Essentials (gratis) / Standard (FQDN, geo, threat intel) / Enterprise (IDPS, sandbox, URL filtering, TLS inspection); políticas jerárquicas, de red globales/regionales y de sistema regionales; recomendado usar políticas en vez de reglas de VPC.
- **Balanceadores**: Application (L7), Proxy Network (L4 proxy), Passthrough Network (L4 DSR); externo/interno; global/regional/cross-region/clásico; afinidades (`NONE`, `CLIENT_IP`, `GENERATED_COOKIE`, `HEADER_FIELD`, `HTTP_COOKIE`, `STRONG_COOKIE_AFFINITY`; el clásico solo tres; Proxy NLB: `NONE`/`CLIENT_IP`).
- **HA VPN 99,99 %**: mismo región, un túnel por interfaz (0↔0, 1↔1), sin Classic VPN, Cloud Router sin sesión Partner Interconnect.
- **Interconnect**: 99,99 % = 4 conexiones (multirregión con enrutamiento dinámico global, o una región con `PRODUCTION_CRITICAL`); 99,9 % = 2 conexiones. Partner L2 vs L3 (BGP, IPs, pre-activación, MED).
- **NCC**: hub global; spokes VPC, producer VPC, NCC Gateway e híbridos. **NIC**: Connectivity Tests, Network Topology, Performance Dashboard, Firewall Insights, Network Analyzer.
- **Cloud DNS**: destinos de reenvío tipo 1/2/3, enrutamiento estándar vs privado, hasta 50 destinos, caché ≤60 s, `169.254.169.254`, sin enrutamiento transitivo (usar peering zones; un solo salto transitivo), límites (1 000 peering zones/red, respuesta UDP 1 440 B, 100 000 consultas/10 s/zona/red, 1 RPZ por VPC).
- **Examen PNE**: 2 h, 50–60 preguntas, 200 USD, EN/JA, 3+ años recomendados; nueva versión desde 24-abr-2026; 6 objetivos; sección 1 ≈21 % (oficial).

## 6. No verificado / limitaciones conocidas
- Pesos de las secciones 2–6 (~20/16/16/14/13 %) proceden de fuentes no oficiales.
- MACsec para Cloud Interconnect, Cross-Cloud Interconnect y obsolescencia de redes heredadas: no contrastado en el MCP (conocimiento general).
- Prioridad de las reglas por defecto de firewall (el docx dice 65535; la doc oficial usa 65534 para las cuatro reglas predefinidas): señalado en el capítulo, sin cerrar.
- Muestreo de Flow Logs («1 de cada 10»), capacidades de adjuntos VLAN, SYN flood en Cloud Router, «< 3 Gbps por túnel», cifras de regiones/zonas (jun-2022): sin verificar.
- Ampliaciones sin contrastar: Private Service Connect, Packet Mirroring, Secure Web Proxy, `goto_next`, XDS/`INTERNAL_SELF_MANAGED`, comandos `gcloud` de NAT/tier, modos de caché de CDN, requisitos de NetworkPolicy en GKE, tabla CIDR por pods máx. por nodo, rangos `restricted/private.googleapis.com`.
- El árbol de decisión de LB, el flujo de troubleshooting por capas y los diagramas de tiers/ventajas de NAT son elaboración propia (las imágenes del docx —37— no están en el texto).
- Se corrigieron erratas del docx (p. ej. `CLINET_IP_NO_DESTINATION`, «50 Gbps»→50 Mbps en Partner Interconnect, `–flag`→`--flag`, `PerKit`→`PerfKit`, `upd`→`udp`) y se avisó con `callout info`.
- Traducciones por IA: estructura validada por script, calidad **no revisada por nativos** (revisar zh/ja).
- Revisión visual parcial: figuras sin desbordes (comprobado por script) y capturas puntuales; no se ha leído cada capítulo renderizado en cada idioma.

## 7. Reglas para agentes que modifiquen este proyecto
1. No tocar los `.docx` ni `fuente_texto.txt`; no editar `Guia_Visual_PNE.html` a mano.
2. Sin dependencias ni recursos externos (debe funcionar offline); solo biblioteca estándar de Python.
3. Conservar datos, cifras, comandos y límites del origen; avisar de toda corrección.
4. `gcloud storage` en lugar de `gsutil` en ejemplos nuevos; no uses Deployment Manager en ejemplos nuevos (→ Infrastructure Manager).
5. Tras cambios: `build.py`, validar HTML cerrado, abrir en navegador sirviendo con `python3 -m http.server` (no `file://`), comprobar consola y que los SVG no desborden su `viewBox`.
6. No encadenes en la misma tanda paralela un build con la escritura de los ficheros que consume (hubo una carrera que dejó fuera `00-examen` y `09-chuleta` en una primera build).
7. Limpia temporales (capturas, `__pycache__`, `.playwright-mcp/`, servidores locales).
8. Marca siempre qué es verificado y qué es ampliación; en el examen la terminología en inglés manda (el examen solo existe en inglés y japonés).
