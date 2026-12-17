// Cierra el lado Feel con contraseña.
//
// Los escritos de Feel NO viven en este repositorio: están en una carpeta privada.
// Este script los convierte en páginas con el mismo diseño del blog, los cifra
// (AES-GCM, llave derivada de la contraseña con PBKDF2-SHA256) y deja en
// public/feel/ solo datos cifrados. El navegador los abre con la contraseña.
//
// Uso:  FEEL_CLAVE='…' node scripts/cerrar-feel.mjs /ruta/a/blog-privado
//       (la carpeta privada tiene escritos/*.md y tumblr/*.jpg)
// Después: npm run build y subir. Hay que volver a correrlo al agregar o cambiar un escrito de Feel.
import { webcrypto as cripto } from 'node:crypto';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parse } from 'yaml';

const clave = process.env.FEEL_CLAVE;
const privado = process.argv[2];
if (!clave || !privado) { console.error('Falta FEEL_CLAVE o la carpeta privada.'); process.exit(1); }
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ITERACIONES = 600000;

// 1. Una copia del blog con los escritos privados adentro, solo para dibujarlos.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'feel-'));
for (const x of fs.readdirSync(raiz)) {
  if (['node_modules', 'dist', '.astro', '.git'].includes(x)) continue;
  fs.cpSync(path.join(raiz, x), path.join(tmp, x), { recursive: true });
}
fs.symlinkSync(path.join(raiz, 'node_modules'), path.join(tmp, 'node_modules'));
fs.rmSync(path.join(tmp, 'public/feel'), { recursive: true, force: true });
fs.cpSync(path.join(privado, 'escritos'), path.join(tmp, 'src/content/escritos'), { recursive: true });
fs.cpSync(path.join(privado, 'tumblr'), path.join(tmp, 'public/tumblr'), { recursive: true });
execSync('npx astro build', { cwd: tmp, stdio: 'ignore', env: { ...process.env, BASE_PATH: '/', SITE_URL: 'https://example.invalid' } });

// 2. Los escritos de Feel y su contenido ya dibujado.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const todos = fs.readdirSync(path.join(privado, 'escritos')).filter((f) => f.endsWith('.md')).map((f) => {
  const texto = fs.readFileSync(path.join(privado, 'escritos', f), 'utf8');
  const d = parse(texto.split(/^---\s*$/m)[1]);
  return { id: f.replace(/\.md$/, ''), ...d, date: new Date(d.date) };
}).filter((e) => !e.borrador).sort((a, b) => b.date - a.date);
const ids = new Set(todos.map((e) => e.id));
const sal = cripto.getRandomValues(new Uint8Array(16));
const nombreImagen = (archivo) => cripto.subtle.digest('SHA-256', new TextEncoder().encode(Buffer.from(sal).toString('hex') + archivo)).then((h) => Buffer.from(h).toString('hex').slice(0, 20));
const imagenes = new Map();
const piezas = {};
for (const e of todos) {
  const html = fs.readFileSync(path.join(tmp, 'dist/escritos', e.id, 'index.html'), 'utf8');
  let main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)[1];
  main = main
    .replace(/<div class="progreso"[^>]*><\/div>/, '')
    .replace(/<button[^>]*id="compartir"[\s\S]*?<\/button>/, '')
    .replace(/href="\/feel\/"/g, 'href="#"')
    .replace(/href="\/escritos\/([a-z0-9-]+)\/"/g, 'href="#$1"');
  for (const m of [...main.matchAll(/(href|src)="\/tumblr\/([^"]+)"/g)]) {
    if (!imagenes.has(m[2])) imagenes.set(m[2], await nombreImagen(m[2]));
  }
  main = main.replace(/<a href="\/tumblr\/([^"]+)"/g, (_, a) => `<a data-cifrada="${imagenes.get(a)}"`)
             .replace(/src="\/tumblr\/([^"]+)"/g, (_, a) => `src="data:," data-cifrada="${imagenes.get(a)}"`);
  if (/\/escritos\/|\/tumblr\//.test(main)) throw new Error(`Quedó un enlace sin cambiar en ${e.id}`);
  piezas[e.id] = { titulo: e.title, html: main };
}

// 3. La lista, agrupada por año, como el resto del lado Feel.
const corto = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const enLista = todos.filter((e) => !(e.idioma === 'en' && e.traduccion && ids.has(e.traduccion)));
const años = [];
for (const e of enLista) { const a = e.date.getUTCFullYear(); const g = años.at(-1); if (g && g[0] === a) g[1].push(e); else años.push([a, [e]]); }
const lista = años.map(([a, es]) => `<section class="año-feel"><h2>${a}</h2><ul class="lista-feel">${es.map((e) =>
  `<li><a href="#${e.id}"><span class="titulo" lang="${e.idioma || 'es'}">${esc(e.title)}</span><span class="meta">${corto.format(e.date)}</span></a></li>`).join('')}</ul></section>`).join('');

// 4. Cifrar.
const base = await cripto.subtle.importKey('raw', new TextEncoder().encode(clave.normalize('NFC').trim().toLowerCase()), 'PBKDF2', false, ['deriveKey']);
const llave = await cripto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: ITERACIONES }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const cifrar = async (bytes) => { const iv = cripto.getRandomValues(new Uint8Array(12)); return [iv, new Uint8Array(await cripto.subtle.encrypt({ name: 'AES-GCM', iv }, llave, bytes))]; };
const salida = path.join(raiz, 'public/feel');
fs.rmSync(salida, { recursive: true, force: true });
fs.mkdirSync(path.join(salida, 'i'), { recursive: true });
const [iv, datos] = await cifrar(new TextEncoder().encode(JSON.stringify({ lista, piezas })));
const b64 = (u) => Buffer.from(u).toString('base64');
fs.writeFileSync(path.join(salida, 'datos.json'), JSON.stringify({ v: 1, it: ITERACIONES, sal: b64(sal), iv: b64(iv), datos: b64(datos) }));
for (const [archivo, nombre] of imagenes) {
  const [ivI, c] = await cifrar(fs.readFileSync(path.join(privado, 'tumblr', archivo)));
  fs.writeFileSync(path.join(salida, 'i', nombre + '.bin'), Buffer.concat([ivI, c]));
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Feel cerrado: ${Object.keys(piezas).length} escritos, ${imagenes.size} imágenes.`);
