// Datos del blog. Cambia estos textos cuando quieras.
export const SITIO = {
  nombre: 'Mariano Garfel',
  descripcion: 'Essays and poems by Mariano Garfel.',
  presentacion:
    'An ordinary human being, trying to understand this world with the little I know and the much I feel. I write to give shape to what I can’t say out loud.',
  idioma: 'en',
  // Tus playlists públicas de Spotify: el nombre y el enlace que da «Compartir → Copiar enlace».
  // Ejemplo: { nombre: 'Para leer despacio', enlace: 'https://open.spotify.com/playlist/...' }
  playlists: [] as { nombre: string; enlace: string }[],
  // Familia de iconos del escritorio: 'grabado', 'sello' o 'geometrico'.
  iconos: 'grabado',
  // Dónde encontrarte. Agrega más con el mismo formato.
  redes: [
    { nombre: 'Instagram', usuario: 'garfelinho', enlace: 'https://www.instagram.com/garfelinho/' },
  ] as { nombre: string; usuario: string; enlace: string }[],
};
