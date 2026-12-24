import { automation, mobile, web } from '../icons.mjs';

const copy = {
  en: {
    eyebrow: 'OUR EXPERTISE', title: 'The right technology.<br>The right outcome.', intro: 'From the app in your customer’s hand to the systems behind your business.',
    cards: [
      { title: 'Mobile applications', description: 'Thoughtful iOS and Android experiences that put your customers first, wherever they are.', tags: 'iOS & Android · Cross-platform' },
      { title: 'Web applications', description: 'Fast, intuitive web products that turn complex ideas into experiences people enjoy using.', tags: 'Web platforms · Business tools' },
      { title: 'AI & automation', description: 'Connect your tools, simplify repetitive work, and apply AI where it makes a meaningful difference.', tags: 'Connected workflows · Applied AI' },
    ],
  },
  es: {
    eyebrow: 'NUESTRA ESPECIALIDAD', title: 'La tecnología indicada.<br>El resultado que buscas.', intro: 'Desde la app que usa tu cliente hasta los sistemas que mueven tu negocio.',
    cards: [
      { title: 'Aplicaciones móviles', description: 'Experiencias para iOS y Android pensadas para tus clientes, dondequiera que estén.', tags: 'iOS y Android · Multiplataforma' },
      { title: 'Aplicaciones web', description: 'Productos web ágiles e intuitivos que convierten ideas complejas en experiencias fáciles de usar.', tags: 'Plataformas web · Herramientas de negocio' },
      { title: 'IA y automatización', description: 'Conectamos tus herramientas, simplificamos el trabajo repetitivo y aplicamos IA donde aporta valor.', tags: 'Flujos conectados · IA aplicada' },
    ],
  },
};
const icons = [mobile, web, automation];

export default lang => {
  const t = copy[lang];
  return `<section id="services" class="services section wrap"><div class="section-heading"><div><p class="eyebrow">${t.eyebrow}</p><h2>${t.title}</h2></div><p>${t.intro}</p></div><div class="service-grid">${t.cards.map((card, i) => `<article class="service-card"><div class="card-top">${icons[i]}</div><h3>${card.title}</h3><p>${card.description}</p><div class="tags">${card.tags}</div></article>`).join('')}</div></section>`;
};
