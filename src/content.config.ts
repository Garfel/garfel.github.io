import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada archivo .md dentro de src/content/escritos/ es un escrito.
const escritos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/escritos' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    borrador: z.boolean().optional(),
    // ensayo: prosa · poema: respeta cada salto de línea · nota: texto breve
    forma: z.enum(['ensayo', 'poema', 'nota']).default('ensayo'),
    idioma: z.enum(['es', 'en']).default('es'),
    // Nombre del archivo (sin .md) de la versión en el otro idioma
    traduccion: z.string().optional(),
    // true: la traducción la hizo una máquina, no el autor (se muestra un aviso)
    traduccionAuto: z.boolean().optional(),
    origen: z.string().optional(),
    // think: ensayos e investigación · feel: poemas y reflexiones.
    // Si no se pone, lo que vino de Tumblr va a «feel» y lo demás a «think».
    lado: z.enum(['think', 'feel']).optional(),
    // Imagen original (dentro de public/), p. ej. una publicación de Tumblr hecha como imagen
    imagen: z.string().optional(),
    imagenTamano: z.tuple([z.number(), z.number()]).optional(),
    // Feel: los que llevan número van primero, en ese orden; los demás después, del más nuevo al más viejo
    orden: z.number().optional(),
  }),
});

export const collections = { escritos };
