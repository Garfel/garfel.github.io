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

// La interfaz del blog está en inglés: las fechas también.
const fmtLargo = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const fmtCorto = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
export const fecha = (d: Date) => fmtLargo.format(d);
export const fechaCorta = (d: Date) => fmtCorto.format(d);

// Minutos de lectura, a unas 220 palabras por minuto.
export const minutos = (texto = '') => {
  const palabras = texto
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 220));
};

// Los dos lados del blog. Lo que viene de Tumblr va a Feel; el resto, a Think.
// Un escrito puede elegir su lado con `lado: think` o `lado: feel`.
export type Lado = 'think' | 'feel';
export const lado = (e: Escrito): Lado => e.data.lado ?? (e.data.origen ? 'feel' : 'think');
export const LADOS = { think: { nombre: 'Think' }, feel: { nombre: 'Feel' } } as const;

// Primer verso o primera frase, sin marcas de Markdown.
export const primeraLinea = (texto = '') => {
  const l = texto.split('\n').map((x) => x.trim()).find((x) => x && !x.startsWith('#')) ?? '';
  const limpia = l.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`>]/g, '').replace(/\\/g, '');
  return limpia.length > 110 ? limpia.slice(0, 107).replace(/\s+\S*$/, '') + '…' : limpia;
};

// Cuántas secciones (##) y cuántas fuentes citadas tiene un ensayo.
export const anatomia = (texto = '') => {
  const secciones = (texto.match(/^## /gm) || []).length;
  const tras = texto.split(/^### (?:Estudios citados|Studies cited|Fuentes|Sources)\s*$/m)[1] || '';
  const fuentes = (tras.match(/^- /gm) || []).length;
  return { secciones, fuentes };
};
