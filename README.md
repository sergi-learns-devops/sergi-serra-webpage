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

## Blog

El blog vive en `/blog` (castellano), `/ca/blog` y `/en/blog`, con feed RSS en `/rss.xml`, `/ca/rss.xml` y `/en/rss.xml`.

### Publicar una entrada

1. Crea un fichero Markdown en `src/content/blog/<lang>/<slug>.md`, donde `<lang>` es `es`, `ca` o `en`. El slug del fichero es la URL final: `src/content/blog/es/mi-entrada.md` → `sserra.dev/blog/mi-entrada/`.
2. El frontmatter obligatorio es:

   ```yaml
   ---
   title: "Título de la entrada"
   description: "Resumen de una línea (SEO y listado)."
   pubDate: 2026-01-01
   lang: "es"
   tags: ["etiqueta1", "etiqueta2"]
   draft: false            # opcional; true = no se publica ni se lista
   translationKey: "mi-entrada"  # obligatorio si la entrada tiene traducciones
   ---
   ```

3. `npm run build` y a producción. El listado, el RSS, el sitemap, el canonical y los hreflang se generan solos.

Para escribir un borrador sin publicarlo, marca `draft: true`: no se genera página ni aparece en el listado hasta que lo cambies.

### Traducción de entradas

Las entradas se escriben en catalán o castellano. Al añadir (o modificar) un `.md`, pide al agente que «traduzca y publique la entrada»: genera las versiones que falten en los idiomas restantes, con el mismo `pubDate`, `tags` y `translationKey` (los slugs pueden diferir por idioma), y las publica. Revisa si quieres ajustar el resultado antes o después: cada versión es un fichero independiente y editable.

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
