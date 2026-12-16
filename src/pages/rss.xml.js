import rss from '@astrojs/rss';
import { SITIO } from '../sitio';
import { escritosEnLista } from '../utils';

export async function GET(context) {
  const escritos = await escritosEnLista();
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: SITIO.nombre,
    description: SITIO.descripcion,
    site: new URL(`${base}/`, context.site).href,
    items: escritos.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: e.data.date,
      link: `${base}/escritos/${e.id}/`,
    })),
    customData: '<language>es</language>',
  });
}
