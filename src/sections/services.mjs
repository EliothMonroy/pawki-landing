import { automation, mobile, web } from '../icons.mjs';

const copy = {
  en: {
    eyebrow: 'WHAT WE BUILD', title: 'Software for the work<br>you do every day.', intro: 'An app for your customers or your team, a system you open in the browser, or a fix for the task you still do by hand.',
    cards: [
      { title: 'Mobile apps', description: 'Your customers place orders from their phone. Your team checks stock next to the shelf, or marks a delivery as done at the door.', tags: 'iOS and Android' },
      { title: 'Web apps', description: 'See today’s orders, what is left in stock and where each delivery is, all in one place. Reports come from the same data, so nobody puts them together by hand.', tags: 'Orders · Stock · Reports' },
      { title: 'AI and automation', description: 'Stop copying data from one tool to another. A new order can update your stock and your spreadsheet on its own. AI can read invoices or draft replies for you to check.', tags: 'Your current tools · AI where it helps' },
    ],
  },
  es: {
    eyebrow: 'QUÉ CREAMOS', title: 'Software para el trabajo<br>de todos los días.', intro: 'Una app para tus clientes o tu equipo, un sistema que abres en el navegador, o una solución para eso que todavía haces a mano.',
    cards: [
      { title: 'Apps móviles', description: 'Tus clientes hacen pedidos desde su celular. Tu equipo revisa el inventario junto al estante, o marca una entrega como hecha en la puerta.', tags: 'iOS y Android' },
      { title: 'Apps web', description: 'Mira en un solo lugar los pedidos de hoy, lo que queda en inventario y por dónde va cada entrega. Los reportes salen de esos mismos datos, sin armarlos a mano.', tags: 'Pedidos · Inventario · Reportes' },
      { title: 'IA y automatización', description: 'Deja de copiar datos de una herramienta a otra. Un pedido nuevo puede actualizar tu inventario y tu hoja de cálculo automáticamente. La IA puede leer facturas o preparar respuestas para que las revises.', tags: 'Tus herramientas actuales · IA donde ayuda' },
    ],
  },
};
const icons = [mobile, web, automation];

export default lang => {
  const t = copy[lang];
  return `<section id="services" class="services section wrap"><div class="section-heading"><div><p class="eyebrow">${t.eyebrow}</p><h2>${t.title}</h2></div><p>${t.intro}</p></div><div class="service-grid">${t.cards.map((card, i) => `<article class="service-card"><div class="card-top">${icons[i]}</div><h3>${card.title}</h3><p>${card.description}</p><div class="tags">${card.tags}</div></article>`).join('')}</div></section>`;
};
