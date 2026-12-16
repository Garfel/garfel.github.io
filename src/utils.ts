import { getCollection, type CollectionEntry } from 'astro:content';

export type Escrito = CollectionEntry<'escritos'>;

// Une la dirección base del sitio con una ruta interna.
export const ruta = (p = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpio = p.replace(/^\//, '');
  return `${base}/${limpio}`;
};

export async function escritosPublicados(): Promise<Escrito[]> {
  const todos = await getCollection('escritos', (e) => !e.data.borrador);
  return todos.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Para las listas: un escrito con versión en dos idiomas aparece una sola vez,
// en español, con la marca ES · EN.
export async function escritosEnLista(): Promise<Escrito[]> {
  const todos = await escritosPublicados();
  const ids = new Set(todos.map((e) => e.id));
  return todos.filter((e) => !(e.data.idioma !== 'es' && e.data.traduccion && ids.has(e.data.traduccion)));
}

export const etiquetaIdioma = { es: 'Español', en: 'English' } as const;

const opciones = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } as const;
const fmtCorto = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', timeZone: 'UTC' });
export const fecha = (d: Date, idioma = 'es') => new Intl.DateTimeFormat(idioma, opciones).format(d);
export const fechaCorta = (d: Date) => fmtCorto.format(d).replace('.', '');

// Minutos de lectura, a unas 220 palabras por minuto.
export const minutos = (texto = '') => {
  const palabras = texto
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 220));
};
