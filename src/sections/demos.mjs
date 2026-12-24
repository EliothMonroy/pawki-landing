import { arrow } from '../icons.mjs';

// Screenshot sizes in pixels, shared with scripts/capture.mjs.
export const shots = {
  inventory: { width: 2104, height: 1380 },
  delivery: { width: 784, height: 1584 },
  mobile: { width: 824, height: 1584 },
};

// Light and dark copies of a capture; CSS shows one. Both are lazy so the hidden one is never downloaded.
export const picture = (name, lang, alt, attributes = '') => ['light', 'dark']
  .map(theme => `<img class="shot shot-${theme}" src="/assets/${name}-${lang}-${theme}.webp" width="${shots[name].width}" height="${shots[name].height}" alt="${alt}" loading="lazy"${attributes}>`)
  .join('');

const copy = {
  en: {
    eyebrow: 'LIVE DEMOS', title: 'Try them yourself.', intro: 'Working examples with fictional data, not client projects.', open: 'Open demo',
    cards: {
      inventory: { title: 'Desktop inventory', description: 'Search products, move stock in and out, and spot what is running low.', alt: 'Inventory overview with a sidebar, stock totals and a product table' },
      delivery: { title: 'Delivery tracking', description: 'Start a simulated delivery and follow the courier across the map.', alt: 'Phone showing a courier halfway along a delivery route, with the estimated arrival time' },
      mobile: { title: 'Mobile inventory', description: 'Check and adjust stock from your phone, right next to the shelf.', alt: 'Phone showing total units in stock and the products that need restocking' },
    },
  },
  es: {
    eyebrow: 'DEMOS EN VIVO', title: 'Pruébalas aquí mismo.', intro: 'Son ejemplos que funcionan de verdad, con datos ficticios; no son proyectos de clientes.', open: 'Abrir demo',
    cards: {
      inventory: { title: 'Inventario en computadora', description: 'Busca productos, registra entradas y salidas y detecta lo que se está acabando.', alt: 'Resumen de inventario con menú lateral, totales de existencias y tabla de productos' },
      delivery: { title: 'Seguimiento de entregas', description: 'Inicia una entrega simulada y sigue al repartidor por el mapa.', alt: 'Teléfono con un repartidor a medio camino de la entrega y la hora estimada de llegada' },
      mobile: { title: 'Inventario en el celular', description: 'Consulta y ajusta existencias desde tu teléfono, junto al estante.', alt: 'Teléfono con el total de unidades y los productos que hay que reponer' },
    },
  },
};
const paths = { inventory: 'inventory', delivery: 'delivery', mobile: 'mobile-inventory' };

export default lang => {
  const t = copy[lang];
  const cards = Object.entries(t.cards).map(([name, card]) => `<article class="demo-card demo-card-${name}"><div class="demo-stage">${picture(name, lang, card.alt)}</div><div class="demo-text"><h3>${card.title}</h3><p>${card.description}</p><a class="demo-open" href="/demos/${paths[name]}/index.html?lang=${lang}" aria-label="${t.open}: ${card.title}">${t.open}${arrow}</a></div></article>`).join('');
  return `<section id="demos" class="demos section wrap" aria-labelledby="demos-heading"><div class="section-heading"><div><p class="eyebrow">${t.eyebrow}</p><h2 id="demos-heading">${t.title}</h2></div><p>${t.intro}</p></div><div class="demo-grid">${cards}</div></section>`;
};
