import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Colección del blog.
 *
 * Las entradas viven en `src/content/blog/<lang>/<slug>.md`, donde `<lang>`
 * es `es`, `ca` o `en`. Con el loader `glob`, el `id` de cada entrada es la
 * ruta relativa sin extensión (`es/mi-entrada`), de modo que el idioma se
 * deriva del prefijo y el slug de la URL es lo que sigue a la barra.
 */
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    /** Idioma de la entrada. Debe coincidir con el prefijo de su carpeta. */
    lang: z.enum(["es", "ca", "en"]),
    tags: z.array(z.string()).default([]),
    /** Los borradores no se publican ni aparecen en el listado. */
    draft: z.boolean().default(false),
    /**
     * Clave compartida por las traducciones de una misma entrada. Obligatoria
     * en cuanto la entrada existe en más de un idioma: los hreflang y el pie
     * de traducciones se construyen con ella (los slugs difieren por idioma).
     */
    translationKey: z.string().optional(),
  }),
});

export const collections = { blog };
