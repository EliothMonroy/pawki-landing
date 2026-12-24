import { arrow, automation, diagonal, mobile, web } from '../icons.mjs';

const copy = {
  en: {
    eyebrow: 'IDEAS, BUILT WITH PURPOSE', title: 'Your next big idea.<br><span>Made real.</span>',
    intro: 'Mobile apps, powerful web experiences, and smarter business processes. We bring your vision to life with modern technology and AI.',
    start: 'Let’s build your idea', explore: 'Explore our services', note: 'Your vision. Our craft. A product that matters.',
    diagramTop: 'FROM POSSIBILITY TO PRODUCT', idea: 'Your idea', diagramSub: 'A challenge worth solving', core: 'Design + technology + AI', outcomes: ['Mobile', 'Web', 'Automation'], diagramFoot: 'One partner. From the first sketch to launch.',
  },
  es: {
    eyebrow: 'IDEAS QUE COBRAN VIDA', title: 'Tu próxima gran idea.<br><span>Hecha realidad.</span>',
    intro: 'Apps móviles, experiencias web y procesos de negocio más inteligentes. Damos vida a tu visión con tecnología moderna e inteligencia artificial.',
    start: 'Hagamos realidad tu idea', explore: 'Explora nuestros servicios', note: 'Tu visión. Nuestro oficio. Un producto que importa.',
    diagramTop: 'DE LA POSIBILIDAD AL PRODUCTO', idea: 'Tu idea', diagramSub: 'Un reto que vale la pena resolver', core: 'Diseño + tecnología + IA', outcomes: ['Móvil', 'Web', 'Automatización'], diagramFoot: 'Un solo equipo. Del primer boceto al lanzamiento.',
  },
};
const visual = t => `<div class="blueprint"><div class="blueprint-head"><span>${t.diagramTop}</span><span>PT—01</span></div><div class="idea-node"><span class="node-icon">✳</span><strong>${t.idea}</strong><span>${t.diagramSub}</span></div><div class="connector"></div><div class="core-node">${t.core}</div><div class="branches"><span></span><span></span><span></span></div><div class="outcomes">${[mobile, web, automation].map((icon, i) => `<div>${icon}<span>${t.outcomes[i]}</span></div>`).join('')}</div><div class="blueprint-footer"><span>${t.diagramFoot}</span>${diagonal}</div></div>`;

export default lang => {
  const t = copy[lang];
  return `<section class="hero wrap" aria-labelledby="hero-heading"><div class="hero-copy"><p class="eyebrow">${t.eyebrow}</p><h1 id="hero-heading">${t.title}</h1><p class="hero-intro">${t.intro}</p><div class="hero-actions"><a class="button primary" href="#contact">${t.start}${arrow}</a><a class="text-link" href="#services">${t.explore}${arrow}</a></div><p class="hero-note">${t.note}</p></div>${visual(t)}</section>`;
};
