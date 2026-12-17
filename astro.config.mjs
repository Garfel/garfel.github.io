// Configuración del blog. No hace falta tocar nada aquí para publicar escritos.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// En GitHub Pages la dirección se calcula sola a partir del usuario y del repositorio.
// Repositorio "usuario.github.io" -> https://usuario.github.io/
// Cualquier otro nombre, como "blog" -> https://usuario.github.io/blog/
const dueño = (process.env.GITHUB_REPOSITORY_OWNER || '').toLowerCase();
const repo = (process.env.GITHUB_REPOSITORY || '').split('/')[1] || '';
const esSitioDeUsuario = repo.toLowerCase() === `${dueño}.github.io`;

export default defineConfig({
  site: process.env.SITE_URL || (dueño ? `https://${dueño}.github.io` : 'http://localhost:4321'),
  base: process.env.BASE_PATH || (repo && !esSitioDeUsuario ? `/${repo}` : '/'),
  trailingSlash: 'always',
  // Cada página se pide por adelantado cuando su enlace aparece en pantalla, así el cambio es inmediato.
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  integrations: [sitemap({ filter: (pagina) => !/\/feel\/?$/.test(pagina) })],
});
