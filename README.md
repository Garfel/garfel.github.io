# Blog de Mariano

Un blog sencillo hecho con [Astro](https://astro.build). Se publica gratis en GitHub Pages.

## Publicar un escrito nuevo (desde el teléfono o la computadora)

1. En GitHub, abre la carpeta `src/content/escritos/`.
2. Toca **Add file** y luego **Create new file**.
3. Ponle un nombre corto, sin espacios ni acentos, que termine en `.md`. Por ejemplo: `mi-segundo-ensayo.md`. Ese nombre será la dirección del escrito.
4. Pega esto arriba y cambia los textos:

```
---
title: "El título del escrito"
description: "Una o dos frases que lo resuman."
date: 2027-01-10
---

Aquí va el texto. Un párrafo por bloque, separados por una línea en blanco.

## Un subtítulo

Para **negrita** usa dos asteriscos, para *cursiva* uno, y para un enlace: [texto](https://ejemplo.com).
```

5. Toca **Commit changes**. En uno o dos minutos el escrito aparece en el blog.

¿Quieres guardarlo sin publicarlo todavía? Agrega la línea `borrador: true` debajo de `date`.

### Poemas y notas

Para un poema, agrega `forma: poema` debajo de `date`: cada salto de línea se respeta tal cual lo escribas, y una línea en blanco separa las estrofas. Para un texto muy breve, usa `forma: nota`.

### Un escrito en dos idiomas

Crea los dos archivos, por ejemplo `el-mundo-es-grande.md` y `the-world-is-vast.md`. En el de inglés agrega `idioma: en`. En cada uno agrega `traduccion:` con el nombre del otro archivo, sin `.md`:

```
traduccion: the-world-is-vast
```

Los dos escritos quedan unidos: arriba aparece un botón Español / English para pasar de uno a otro, y en la lista se muestra una sola vez, en español, con la marca ES · EN.

## Cambiar el nombre o la presentación

Edita `src/sitio.ts`.

## Cambiar colores o letras

El diseño se llama Barro: el blog es un escritorio dibujado a mano sobre la sierra de Mexicali.
Los colores están al principio de `src/styles/barro.css`. Los fondos de pantalla (tarde y noche,
para pantalla ancha y para teléfono) están en `public/barro/`.

## Música

Las playlists que aparecen en la ventana de Música se ponen en `src/sitio.ts`, en `playlists`:
el nombre de cada una y su enlace público de Spotify (Compartir → Copiar enlace).

## Dibujos en los ensayos

Los dibujos van dentro del `.md`, como `<figure class="dibujo">` con un SVG adentro. Usan las clases
`s` (tinta), `a` (barro) y los textos a mano, y cambian solos de color en modo noche.

## Probarlo en una computadora (opcional)

```
npm install
npm run dev
```

## El lado Feel es privado

Los escritos de Feel no están en este repositorio. Viven en una carpeta privada y aquí solo
quedan cifrados, en `public/feel/`. La página `/feel/` pide la contraseña y los abre en el navegador.
Para agregar o cambiar un escrito de Feel hay que volver a cifrarlos con `scripts/cerrar-feel.mjs`
(las instrucciones están al principio de ese archivo). Lo que se agrega en `src/content/escritos/`
aparece en Think, a la vista de todos.
