# Instrucciones de traducción — Guía visual PCA

Origen: español de España. Cada lote `i18n/work/chunk_NN.json` es un objeto JSON `{ "t:ID": "texto", "a:ID": "texto" }`.
Debes escribir `i18n/work/out_<idioma>_NN.json` con **las mismas claves** y el valor traducido. Códigos de idioma: `ca` catalán, `en` inglés, `de` alemán, `zh` chino simplificado, `ja` japonés.

## Reglas estrictas (un script las valida y descarta lo que las incumpla)
1. Las claves `t:` contienen HTML en línea (`<b>`, `<code>`, `<a href="…">`, `<span class="badge">`, `<br>`…). **Conserva todas las etiquetas y atributos exactamente, en el mismo orden y cantidad.** Traduce solo el texto entre etiquetas (y el texto visible de los enlaces). No traduzcas valores de atributos (href, class…).
2. El contenido de `<code>…</code>` NO se traduce (comandos, nombres de roles/permisos, flags, identificadores).
3. Conserva entidades HTML tal cual (`&lt;`, `&gt;`, `&amp;`, `&nbsp;`).
4. Las claves `a:` son texto plano (atributos accesibles): sin etiquetas.
5. NO traducir: nombres de productos/servicios/funciones de Google Cloud (Cloud Storage, BigQuery, Compute Engine, GKE, Pub/Sub, Cloud Run, VPC, IAM, Autoclass, etc.), nombres de las cuatro empresas de los casos de estudio, comandos, URLs, siglas técnicas (RTO, RPO, SLA, SLO, IOPS, HA, VPN, DNS…), marcas, números, unidades y emojis (mantén los emojis en su posición).
6. Términos de Google Cloud con equivalente consolidado se traducen (p. ej. "cuenta de servicio" → *service account* en inglés; en de/zh/ja puedes escribir el término traducido seguido, la primera vez en un texto, del original inglés entre paréntesis solo cuando aporte claridad, p. ej. «サービス アカウント (service account)»). Sé coherente en toda la guía.
7. Mantén el tono: claro, directo, didáctico, orientado a preparar el examen. Frases cortas. No añadas ni quites información.
8. Textos muy cortos (etiquetas de diagramas, cabeceras de tabla) deben quedar igual de cortos para no romper el diseño.
9. Respeta la estructura: no unas ni dividas valores; cada clave de salida corresponde a la misma de entrada.
10. JSON válido en UTF-8: escapa las comillas dobles internas como `\"`.

## Estilo por idioma
- **ca**: catalán estándar (IEC), tono neutro/impersonal; «examen», «recurs», «núvol» solo si procede (en TI se usa «núvol»/«cloud»: prefiere «núvol»).
- **en**: inglés americano, técnico y conciso; usa la terminología oficial de Google Cloud.
- **de**: alemán, tono sachlich (Sie-Form o unpersönlich), terminología IT habitual; compuestos legibles.
- **zh**: chino simplificado, terminología técnica estándar de Google Cloud 中国文档; no mezcles espacios innecesarios; puntuación china（，。：；）.
- **ja**: japonés en です・ます調, terminología de la documentación oficial de Google Cloud en japonés; katakana para préstamos técnicos.
