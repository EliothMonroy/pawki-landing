import { arrow } from '../icons.mjs';
import { picture } from './demos.mjs';

const copy = {
  en: {
    title: 'Inventory, delivery and business apps. <span>Built around how you work.</span>',
    intro: 'Pawki builds web apps, mobile apps and automation for businesses that have outgrown spreadsheets and chat messages.',
    start: 'Tell us what you need', demo: 'Try a live demo', visual: 'Open the live inventory demo',
    desktop: 'Inventory app with stock totals and a product table', phone: 'The inventory on a phone, with units in stock and items to restock',
  },
  es: {
    title: 'Apps para tu inventario, tus entregas y tu negocio. <span>Hechas a tu manera de trabajar.</span>',
    intro: 'En Pawki creamos apps web, apps móviles y automatizaciones para negocios que ya no caben en hojas de cálculo ni en mensajes de chat.',
    start: 'Cuéntanos qué necesitas', demo: 'Prueba una demo', visual: 'Abrir la demo de inventario',
    desktop: 'App de inventario con totales de existencias y tabla de productos', phone: 'El inventario en un teléfono, con las unidades disponibles y lo que falta reponer',
  },
};
const visual = (t, lang) => `<a class="hero-visual" href="/demos/inventory/index.html?lang=${lang}" aria-label="${t.visual}"><span class="hero-desktop">${picture('inventory', lang, t.desktop, ' fetchpriority="high"')}</span><span class="hero-phone">${picture('mobile', lang, t.phone)}</span></a>`;

export default lang => {
  const t = copy[lang];
  return `<section class="hero wrap" aria-labelledby="hero-heading"><div class="hero-copy"><h1 id="hero-heading">${t.title}</h1><p class="hero-intro">${t.intro}</p><div class="hero-actions"><a class="button primary" href="#contact">${t.start}${arrow}</a><a class="text-link" href="#demos">${t.demo}${arrow}</a></div></div>${visual(t, lang)}</section>`;
};
