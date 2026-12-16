# Blog en /blog

Blog dentro del propio sitio (decisión del usuario: no subdominio), con traducción automática al publicar.

## Specs

- S1: «me gustaría añadir las siguientes funcionalidades a la web: 1) un apartado de blog donde poder expresar mis ideas, mis vivencias, mis experiencias laborales y que se pueda acceder desde la propia web»
- S2: decisión de ubicación: «Sección /blog en el dominio» (usuario eligió esta opción sobre subdominio).
- S3: «las entradas las escribiré en catalán o castellano»
- S4: flujo de traducción elegido: «Traducción automática y publicar» — el agente genera las versiones en los idiomas que falten y las publica automáticamente al dejar el fichero .md.
- S5: las guías de certificaciones GCP quedan aplazadas: «lo veremos más adelante. Quiero darle una pensada al asunto».

## Tasks

- T1 (S1, S2): esquema de colección `src/content.config.ts` con frontmatter tipado (title, description, pubDate, lang, tags, draft).
- T2 (S1): `BaseLayout.astro` acepta `title`/`description`/`path` opcionales para SEO por página sin duplicar canonical/hreflang.
- T3 (S2): navegación "Blog" en el header, clave `nav.blog` en `i18n/{es,ca,en}.json`.
- T4 (S1, S2): listado `/blog` + `/ca/blog` + `/en/blog`, filtrando por idioma de la entrada.
- T5 (S1): página de entrada `/blog/[slug]` + `/ca/blog/[slug]` + `/en/blog/[slug]` con layout de artículo y estilos de prosa claro/oscuro.
- T6 (S1): RSS por idioma (`/rss.xml`, `/ca/rss.xml`, `/en/rss.xml`).
- T7 (S3, S4): documentación del flujo de publicación y traducción automática en README.
- T8 (S1): verificación: `npm run build` limpio con las rutas de los 3 idiomas, spellcheck sin nuevas faltas.

## Log

- L1 (petición original del usuario): «me gustaría añadir las siguientes funcionalidades a la web: 1) un apartado de blog donde poder expresar mis ideas, mis vivencias, mis experiencias laborales y que se pueda acceder desde la propia web. No se si es mejor montar un subdominio llamado blog.sserra.dev y allí ir colgando entradas o como. 2) me gustaría compartir unas guías basadas en los apuntes que tomé cuando estudié para dos certificaciones de Google Cloud. Esto creo que podríamos añadir una nueva sección llamada "Guías" y que la gente se pudiera descargar el documento. Quiero saber tu opinión. Lo ves viable?»
- L2: usuario eligió blog en `/blog` dentro del dominio; guías aplazadas.
- L3: usuario: «las entradas las escribiré en catalán o castellano. Estaría bien programar un agente para que cuando deje el fichero .md sea capaz de traducirlo a los idiomas que falten. Lo ves bien?»
- L4: usuario eligió «Traducción automática y publicar» como flujo de traducción.
- L5 (implementación): las traducciones de una misma entrada se enlazan mediante `translationKey` en el frontmatter (los slugs difieren por idioma, no sirven para agrupar). Obligatorio cuando la entrada existe en más de un idioma.
- L6 (verificación): `npm run build` limpio — 10 páginas: listados `/blog`, `/ca/blog`, `/en/blog`, entradas en los 3 idiomas, RSS en 3 idiomas, sitemap con blog, canonical/hreflang/x-default correctos por entrada, nav Blog en home, 404 y páginas de blog. `npm run spellcheck` NO ejecutado: hunspell no instalado en esta máquina (verificación no disponible; revisar copy manualmente o con diccionarios instalados).
- L7 (commits, rama `feat/blog`): 6d07ced (colección + SEO props + nav), cb56ada (páginas blog), 50de4eb (RSS), 1692024 (entrada de estreno + docs), e3c71a0 (tracking ODD).
- L8: el README documenta el flujo: crear `.md` en `src/content/blog/<lang>/`, pedir al agente «traduzca y publique la entrada» para generar el resto de idiomas.
