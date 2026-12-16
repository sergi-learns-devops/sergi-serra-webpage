# Sergi Serra — Web personal

Web personal y portfolio profesional orientado a TI, construida con [Astro](https://astro.build). Multiidioma (catalán, inglés y castellano), con modo claro/oscuro y diseño accesible y responsive.

> **Nota de transparencia:** esta web está *vibe-codeada* — desarrollada con asistencia de inteligencia artificial. Este README documenta cómo se hizo, porque creo que el valor no está en "generar código", sino en dirigir las herramientas con criterio técnico, definir buenos requisitos y verificar el resultado.

---

## ¿Cómo se hizo? (Vibe Coding)

Esta web se construyó dirigiendo un flujo de agentes de IA que trabajan en la terminal. El proceso, en tres fases:

### 1. Orquestación vía prompt

Todo partió de una petición en lenguaje natural que definía los requisitos del producto:

> «Quiero crear mi propia página web con Astro para tener más visibilidad y disponer de un espacio donde poder explicar mi trayectoria actual. Sobre el diseño, que se vea atractivo, profesional y orientado a TI, agradable a la vista y de fácil lectura. Que esté disponible en catalán, inglés y castellano, con botones hacia mi LinkedIn y GitHub, y que se pueda alternar entre modo claro y oscuro.»

A partir de ahí se concretaron los requisitos técnicos: i18n nativo de Astro, modo claro/oscuro sin parpadeo, accesibilidad (contraste AA, HTML semántico) y diseño responsive.

### 2. Agentes especializados en pipeline

Se orquestaron varios agentes de IA especializados, cada uno encargado de su parte, en cadena:

```
desarrollo full-stack  →  diseño UI/UX  →  QA
```

- **fullstack-developer** — estructura del proyecto Astro, i18n, componentes y layout.
- **ui-designer** — paleta profesional, tipografía, tarjetas, estados hover/focus y responsive.
- **qa-agent** — verificación de requisitos y build.

### 3. Verificación y control humano

- `npm run build` limpio (generación estática de las 3 rutas de idioma).
- Pruebas visuales en navegador real con **Playwright** (verificación puntual durante el desarrollo; los tests no se incluyen en el repo).
- Revisión de accesibilidad: contraste AA, HTML semántico, atributos ARIA, *skip-link*.

**La decisión y la validación finales son humanas.** La IA ejecuta; el criterio, los requisitos y la revisión del resultado los pongo yo.

---

## Stack técnico

| Área            | Tecnología                        |
| --------------- | --------------------------------- |
| Framework       | Astro                             |
| Lenguaje        | TypeScript                        |
| i18n            | i18n nativo de Astro (CA/EN/ES)   |
| Estilos         | CSS con variables de tema         |
| Herramienta IA  | Agentes de IA en la terminal (orquestación) |
| QA              | Playwright (verificación puntual) |

---

## Estructura del proyecto

```
src/
├── components/      # Hero, About, Skills, Certifications, Projects, VibeCoding, Contact, BlogList
├── content/
│   └── blog/        # Entradas del blog: <lang>/<slug>.md (es, ca, en)
├── i18n/            # ca.json, en.json, es.json + ui.ts (utilidades)
├── layouts/         # BaseLayout.astro, BlogPostLayout.astro
├── pages/           # index.astro (es), ca/index.astro, en/index.astro, 404.astro
│   └── blog/        # /blog, /ca/blog, /en/blog + [slug] + rss.xml
├── styles/          # global.css (variables de tema claro/oscuro)
├── utils/           # rss.ts (generación de feeds)
└── config.ts        # Enlaces (LinkedIn, GitHub, Credly, repo), email y CVs
```

---

## Guías visuales de certificación

El sitio incluye dos guías visuales autocontenidas (Google Cloud **Professional Cloud Architect** y **Professional Cloud Network Engineer**), disponibles en 6 idiomas (es/ca/en/de/zh/ja) en `public/guias/<guia>/<idioma>/`.

- **Landing**: `/guias/` (más `/ca/guias/` y `/en/guias/`), con enlace «Leer online» y «Descargar (HTML)» por guía e idioma. Cada página HTML es autocontenida (CSS + JS inline, sin CDN): sirve para leerla online y para descargarla y usarla sin conexión.
- **Regenerar** (tras editar `guia_visual_pca*/sections/`, `assets/` o `i18n/<lang>.json`): `npm run guides` (`scripts/build-guides.mjs`). Aplica todas las traducciones en build — cada idioma es una página estática distinta, sin JSON de traducciones inline.
- **Temas**: las guías comparten la clave `theme` de `localStorage` con la web; el tema elegido en la web se mantiene dentro de la guía y viceversa.
- El build original (`build.py` de cada carpeta `guia_visual_*`) sigue funcionando para el HTML multiidioma monolítico con selector de idioma cliente; el script de Node es la variante que genera las páginas por idioma para la web.

---

## Blog

El blog vive en `/blog` (castellano), `/ca/blog` y `/en/blog`, con feed RSS en `/rss.xml`, `/ca/rss.xml` y `/en/rss.xml`.

### Pasos para crear una nueva entrada

1. **Crea el fichero Markdown** en `src/content/blog/<lang>/<slug>.md`, donde `<lang>` es `es`, `ca` o `en`. El slug del fichero es la URL final: `src/content/blog/es/mi-entrada.md` → `sserra.dev/blog/mi-entrada/`.

2. **Escribe el frontmatter** obligatorio al principio del fichero:

   ```yaml
   ---
   title: "Título de la entrada"
   description: "Resumen de una línea (SEO y listado)."
   pubDate: 2026-01-01
   lang: "es"
   tags: ["etiqueta1", "etiqueta2"]
   draft: false                   # opcional; true = no se publica ni se lista
   translationKey: "mi-entrada"   # obligatorio si la entrada tendrá traducciones
   ---
   ```

   - `title` y `description`: libres, en el idioma de la entrada.
   - `pubDate`: fecha de publicación (la que ordena el listado).
   - `lang`: debe coincidir con la carpeta (`es`, `ca`, `en`).
   - `translationKey`: cualquier identificador estable, igual en todas las traducciones de la misma entrada; enlaza los hreflang y el pie de "también disponible en". Los slugs pueden diferir por idioma.

3. **Escribe el cuerpo** en Markdown normal: encabezados `##`, listas, código con fences, citas, imágenes.

4. **Previsualiza en local**: `npm run dev` y abre `http://localhost:4321/blog/` (o `/ca/blog/`, `/en/blog/`).

5. **Publica**: `npm run build` y despliegue. El listado, el RSS, el sitemap, el canonical, los hreflang y el JSON-LD se generan solos; no hay que tocar nada más.

### Traducción de entradas

Las entradas se escriben en catalán o castellano. Cuando dejes el `.md` listo, **pide al agente que «traduzca y publique la entrada»**: genera las versiones que falten en los idiomas restantes — con el mismo `pubDate`, `tags` y `translationKey`, y slugs adaptados a cada idioma — y las publica automáticamente. Revisa si quieres ajustar el resultado antes o después: cada versión es un fichero independiente y editable.

### Borradores

Para escribir sin publicar, marca `draft: true` en el frontmatter: no se genera página ni aparece en el listado ni en el RSS hasta que lo cambies a `false` (o lo quites).

---

## Desarrollo local

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor de desarrollo (http://localhost:4321)
npm run build    # Build de producción (genera dist/)
npm run preview  # Previsualizar el build
```

---

## Idiomas

- **Castellano** (`es`) — idioma por defecto, sin prefijo: `/`
- **Catalán** (`ca`) — `/ca`
- **Inglés** (`en`) — `/en`

El contenido editable está en `src/i18n/{ca,en,es}.json`. Los enlaces externos, el correo y los CVs se configuran en `src/config.ts`.

---

## Licencia

Proyecto personal. El código es libre de consultar como referencia.
