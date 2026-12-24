const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const diagonal = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5"/></svg>';
const logo = '<svg class="brand-mark" viewBox="0 0 38 38" fill="none" aria-hidden="true"><path d="M6 32V6h14a10 10 0 0 1 0 20h-6v6H6Zm8-14h6a2 2 0 0 0 0-4h-6v4Z" fill="currentColor"/><path d="M27 28h6v6h-6z" fill="currentColor"/></svg>';
const icons = [
  '<rect x="7" y="3" width="14" height="24" rx="3"/><path d="M12 23h4M12 7h4"/>',
  '<rect x="2" y="5" width="26" height="20" rx="3"/><path d="M2 11h26M7 8h1M11 8h1M11 16l-3 3 3 3M19 16l3 3-3 3"/>',
  '<path d="m17 2-12 16h9l-1 10 12-16h-9l1-10Z"/>'
];
const copy = {
  en: {
    review: 'Explore the concepts', concept: 'Design concept', concepts: ['Precision', 'Momentum', 'Perspective'], skip: 'Skip to content',
    services: 'What we build', approach: 'How we work', talk: 'Let’s talk', start: 'Let’s build your idea', explore: 'Explore our services',
    eyebrow: 'IDEAS, BUILT WITH PURPOSE', hero: 'Your next big idea.<br><span>Made real.</span>',
    intro: 'Mobile apps, powerful web experiences, and smarter business processes. We bring your vision to life with modern technology and AI.',
    note: 'Your vision. Our craft. A product that matters.',
    diagramTop: 'FROM POSSIBILITY TO PRODUCT', idea: 'Your idea', diagramSub: 'A challenge worth solving', core: 'Design + technology + AI', mobile: 'Mobile', web: 'Web', automation: 'Automation', diagramFoot: 'One partner. From the first sketch to launch.',
    servicesLabel: '01 / OUR EXPERTISE', servicesTitle: 'The right technology.<br>The right outcome.', servicesIntro: 'From the app in your customer’s hand to the systems behind your business.',
    cards: [
      { title: 'Mobile applications', description: 'Thoughtful iOS and Android experiences that put your customers first, wherever they are.', tags: 'iOS & Android · Cross-platform', short: 'Built for life on the go.' },
      { title: 'Web applications', description: 'Fast, intuitive web products that turn complex ideas into experiences people enjoy using.', tags: 'Web platforms · Business tools', short: 'Powerful in every browser.' },
      { title: 'AI & automation', description: 'Connect your tools, simplify repetitive work, and apply AI where it makes a meaningful difference.', tags: 'Connected workflows · Applied AI', short: 'Less busywork. More possibility.' }
    ],
    processLabel: '02 / OUR APPROACH', processTitle: 'A clear path from<br>“what if” to launch.',
    steps: [ ['Understand', 'We start with your idea, your users, and the problem worth solving.'], ['Shape & build', 'We turn the essentials into a working product, with you involved at every step.'], ['Launch & evolve', 'We help you launch, learn from real use, and decide what comes next.'] ],
    contactLabel: 'HAVE SOMETHING IN MIND?', contactTitle: 'Great things start<br>with a conversation.', contactBody: 'Tell us what you’re imagining. Let’s find the right way to build it.',
    footer: 'Ideas into reality.', rights: 'Pawki Technologies',
    momentum: { eyebrow: 'INDEPENDENT THINKING. CONNECTED TECHNOLOGY.', hero: 'Build what’s<br><em>next.</em>', intro: 'Your ambition, engineered. We build mobile apps, web platforms, and AI-powered workflows that move your business forward.', cta: 'Make your next move', note: 'MOBILE FIRST. POSSIBILITY ALWAYS.', servicesTitle: 'Built to move<br>you forward.', processTitle: 'Big ambition.<br>Clear next steps.', contactTitle: 'Your next chapter<br>starts here.' },
    perspective: { eyebrow: 'A TECHNOLOGY PARTNER FOR YOUR NEXT CHAPTER', hero: 'An idea is just<br>the <em>beginning.</em>', intro: 'We’re Pawki Technologies. We turn your ideas into considered digital products — from mobile apps to web platforms and business automation.', cta: 'Tell us your idea', note: 'Thoughtfully designed. Purposefully built.', index: 'A FEW WAYS WE CAN HELP', servicesTitle: 'Good ideas deserve<br>great execution.', processTitle: 'Close collaboration.<br>Thoughtful progress.', contactTitle: 'What are you<br><em>imagining?</em>' },
    dialogTitle: 'Let’s start a conversation', dialogBody: 'Pawki’s contact details are being finalized. Please check back soon.', close: 'Close', langLabel: 'Language', meta: 'Pawki Technologies turns ideas into mobile apps, web applications, and smarter business processes with modern technology and AI.'
  },
  es: {
    review: 'Explora las propuestas', concept: 'Propuesta de diseño', concepts: ['Precisión', 'Impulso', 'Perspectiva'], skip: 'Ir al contenido',
    services: 'Qué creamos', approach: 'Cómo trabajamos', talk: 'Hablemos', start: 'Hagamos realidad tu idea', explore: 'Explora nuestros servicios',
    eyebrow: 'IDEAS QUE COBRAN VIDA', hero: 'Tu próxima gran idea.<br><span>Hecha realidad.</span>',
    intro: 'Apps móviles, experiencias web y procesos de negocio más inteligentes. Damos vida a tu visión con tecnología moderna e inteligencia artificial.',
    note: 'Tu visión. Nuestro oficio. Un producto que importa.',
    diagramTop: 'DE LA POSIBILIDAD AL PRODUCTO', idea: 'Tu idea', diagramSub: 'Un reto que vale la pena resolver', core: 'Diseño + tecnología + IA', mobile: 'Móvil', web: 'Web', automation: 'Automatización', diagramFoot: 'Un solo equipo. Del primer boceto al lanzamiento.',
    servicesLabel: '01 / NUESTRA ESPECIALIDAD', servicesTitle: 'La tecnología indicada.<br>El resultado que buscas.', servicesIntro: 'Desde la app que usa tu cliente hasta los sistemas que mueven tu negocio.',
    cards: [
      { title: 'Aplicaciones móviles', description: 'Experiencias para iOS y Android pensadas para tus clientes, dondequiera que estén.', tags: 'iOS y Android · Multiplataforma', short: 'Para una vida en movimiento.' },
      { title: 'Aplicaciones web', description: 'Productos web ágiles e intuitivos que convierten ideas complejas en experiencias fáciles de usar.', tags: 'Plataformas web · Herramientas de negocio', short: 'Potencia en cada navegador.' },
      { title: 'IA y automatización', description: 'Conectamos tus herramientas, simplificamos el trabajo repetitivo y aplicamos IA donde aporta valor.', tags: 'Flujos conectados · IA aplicada', short: 'Menos tareas. Más posibilidades.' }
    ],
    processLabel: '02 / NUESTRA FORMA DE TRABAJAR', processTitle: 'Un camino claro<br>de la idea al lanzamiento.',
    steps: [ ['Entender', 'Comenzamos con tu idea, tus usuarios y el problema que quieres resolver.'], ['Diseñar y construir', 'Convertimos lo esencial en un producto funcional, contigo en cada paso.'], ['Lanzar y evolucionar', 'Te acompañamos al lanzar, aprender del uso real y definir lo que sigue.'] ],
    contactLabel: '¿TIENES ALGO EN MENTE?', contactTitle: 'Todo empieza<br>con una conversación.', contactBody: 'Cuéntanos lo que imaginas. Encontremos la mejor forma de construirlo.',
    footer: 'Ideas hechas realidad.', rights: 'Pawki Technologies',
    momentum: { eyebrow: 'IDEAS PROPIAS. TECNOLOGÍA CONECTADA.', hero: 'Construye<br><em>lo que sigue.</em>', intro: 'Tu visión, hecha tecnología. Creamos apps móviles, plataformas web y flujos con IA que impulsan tu negocio.', cta: 'Da el siguiente paso', note: 'PRIMERO MÓVIL. SIEMPRE MÁS ALLÁ.', servicesTitle: 'Tecnología<br>para avanzar.', processTitle: 'Grandes ideas.<br>Pasos claros.', contactTitle: 'Tu próximo capítulo<br>empieza aquí.' },
    perspective: { eyebrow: 'TU ALIADO TECNOLÓGICO PARA LO QUE VIENE', hero: 'Una idea es solo<br>el <em>comienzo.</em>', intro: 'Somos Pawki Technologies. Transformamos tus ideas en productos digitales bien pensados: apps móviles, plataformas web y automatización de negocios.', cta: 'Cuéntanos tu idea', note: 'Diseño con intención. Tecnología con propósito.', index: 'ASÍ PODEMOS AYUDARTE', servicesTitle: 'Las buenas ideas merecen<br>una gran ejecución.', processTitle: 'Colaboración cercana.<br>Avances con intención.', contactTitle: '¿Qué estás<br><em>imaginando?</em>' },
    dialogTitle: 'Empecemos una conversación', dialogBody: 'Estamos preparando los datos de contacto de Pawki. Vuelve pronto para encontrarlos.', close: 'Cerrar', langLabel: 'Idioma', meta: 'Pawki Technologies transforma ideas en apps móviles, aplicaciones web y procesos de negocio más inteligentes con tecnología moderna e IA.'
  }
};
const concepts = ['precision', 'momentum', 'perspective'];
const params = new URLSearchParams(location.search);
let concept = concepts.includes(params.get('concept')) ? params.get('concept') : 'precision';
let savedLanguage;
try { savedLanguage = localStorage.getItem('pawki-language'); } catch {}
let lang = ['en', 'es'].includes(params.get('lang')) ? params.get('lang') : savedLanguage || (navigator.language.startsWith('es') ? 'es' : 'en');
if (!copy[lang]) lang = 'en';
// Set the confirmed business email here before publishing.
const contactEmail = '';
const icon = (index) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${icons[index]}</svg>`;
const contactButton = (label, cls = 'button primary') => `<button type="button" class="${cls}" data-contact>${label}${arrow}</button>`;
function render() {
  const t = copy[lang];
  const variant = t[concept] || t;
  document.documentElement.lang = lang;
  document.body.className = concept;
  document.title = `Pawki Technologies — ${t.concepts[concepts.indexOf(concept)]}`;
  document.querySelector('meta[name="description"]').content = t.meta;
  document.querySelector('meta[name="theme-color"]').content = concept === 'momentum' ? '#11141c' : concept === 'perspective' ? '#f8f7f3' : '#f7f8fb';
  document.getElementById('app').innerHTML = `
    <a class="skip-link" href="#main">${t.skip}</a>
    <div class="review-bar"><span class="review-label">${t.review}</span><nav class="concepts" aria-label="${t.concept}">${concepts.map((id,i) => `<a href="?concept=${id}&lang=${lang}" data-concept="${id}" ${id === concept ? 'aria-current="page"' : ''}><span class="concept-number">0${i+1}</span> ${t.concepts[i]}</a>`).join('')}</nav><span class="review-count">0${concepts.indexOf(concept)+1} / 03</span></div>
    <header class="site-header wrap"><a class="brand" href="?concept=${concept}&lang=${lang}" aria-label="Pawki Technologies">${logo}<span>pawki<span class="brand-sub">TECHNOLOGIES</span></span></a><nav class="main-nav" aria-label="${lang === 'es' ? 'Principal' : 'Main'}"><a href="#services">${t.services}</a><a href="#approach">${t.approach}</a></nav><div class="header-actions"><div class="language" role="group" aria-label="${t.langLabel}"><button data-lang="en" lang="en" aria-label="English" aria-pressed="${lang === 'en'}">EN</button><span>/</span><button data-lang="es" lang="es" aria-label="Español" aria-pressed="${lang === 'es'}">ES</button></div>${contactButton(t.talk, 'header-contact')}</div></header>
    <main id="main">
      <section class="hero wrap" aria-labelledby="hero-heading"><div class="hero-copy"><p class="eyebrow">${variant.eyebrow}</p><h1 id="hero-heading">${variant.hero}</h1><p class="hero-intro">${variant.intro}</p><div class="hero-actions">${contactButton(variant.cta || t.start)}<a class="text-link" href="#services">${t.explore}${arrow}</a></div><p class="hero-note">${variant.note}</p></div>${heroVisual(t)}</section>
      ${concept === 'momentum' ? `<div class="capability-strip wrap"><span>01 / ${t.mobile}</span><span>02 / ${t.web}</span><span>03 / ${t.automation}</span><span class="strip-end">PAWKI TECHNOLOGIES ${diagonal}</span></div>` : ''}
      <section id="services" class="services section wrap"><div class="section-heading"><div><p class="eyebrow">${t.servicesLabel}</p><h2>${variant.servicesTitle || t.servicesTitle}</h2></div><p>${t.servicesIntro}</p></div><div class="service-grid">${t.cards.map((card,i) => `<article class="service-card"><div class="card-top">${icon(i)}<span>0${i+1}</span></div><h3>${card.title}</h3><p>${card.description}</p><div class="tags">${card.tags}</div></article>`).join('')}</div></section>
      <section id="approach" class="approach section"><div class="wrap approach-layout"><div><p class="eyebrow">${t.processLabel}</p><h2>${variant.processTitle || t.processTitle}</h2></div><ol class="steps">${t.steps.map((s,i) => `<li><span class="step-number">0${i+1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('')}</ol></div></section>
      <section class="contact section wrap"><div><p class="eyebrow">${t.contactLabel}</p><h2>${variant.contactTitle || t.contactTitle}</h2><p>${t.contactBody}</p></div>${contactButton(variant.cta || t.start)}</section>
    </main><footer class="site-footer wrap"><a class="brand" href="#main">${logo}<span>pawki<span class="brand-sub">TECHNOLOGIES</span></span></a><span>${t.footer}</span><small>© ${new Date().getFullYear()} ${t.rights}</small></footer>
    <dialog aria-labelledby="contact-title"><button class="dialog-close" aria-label="${t.close}">×</button><p class="eyebrow">PAWKI TECHNOLOGIES</p><h2 id="contact-title">${t.dialogTitle}</h2><p>${t.dialogBody}</p><button class="button primary dialog-done">${t.close}</button></dialog>`;
  bindEvents();
}
function heroVisual(t) {
  if (concept === 'precision') return `<div class="blueprint"><div class="blueprint-head"><span>${t.diagramTop}</span><span>PT—01</span></div><div class="idea-node"><span class="node-icon">✳</span><strong>${t.idea}</strong><span>${t.diagramSub}</span></div><div class="connector"></div><div class="core-node">${t.core}</div><div class="branches"><span></span><span></span><span></span></div><div class="outcomes">${[t.mobile,t.web,t.automation].map((v,i)=>`<div>${icon(i)}<span>${v}</span></div>`).join('')}</div><div class="blueprint-footer"><span>${t.diagramFoot}</span>${diagonal}</div></div>`;
  if (concept === 'momentum') return `<div class="momentum-visual" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div><div class="orbit-center">P<span>↗</span></div><div class="orbit-label label-top">${t.idea.toUpperCase()}</div><div class="orbit-label label-bottom">${lang === 'es' ? 'HECHA REALIDAD' : 'MADE REAL'}</div><span class="visual-coordinate">PT / 001</span></div>`;
  return `<div class="perspective-index"><div class="index-heading"><span>${t.perspective.index}</span>${diagonal}</div>${t.cards.map((card,i) => `<a href="#service-${i}" data-service="${i}"><span class="index-number">0${i+1}</span><div><h3>${card.title}</h3><p>${card.short}</p></div>${diagonal}</a>`).join('')}<div class="index-footer">${t.perspective.note}</div></div>`;
}
function updateUrl() {
  const url = new URL(location.href); url.searchParams.set('concept', concept); url.searchParams.set('lang', lang); url.hash = '';
  history.replaceState({}, '', url);
}
function bindEvents() {
  document.querySelectorAll('[data-concept]').forEach(link => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); concept = link.dataset.concept; updateUrl(); render(); window.scrollTo({top:0, behavior:'instant'}); document.querySelector(`[data-concept="${concept}"]`).focus({preventScroll:true});
  }));
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => { lang = button.dataset.lang; try { localStorage.setItem('pawki-language', lang); } catch {} updateUrl(); render(); document.querySelector(`[data-lang="${lang}"]`).focus({preventScroll:true}); }));
  document.querySelectorAll('.service-card').forEach((card,i) => card.id = `service-${i}`);
  const dialog = document.querySelector('dialog');
  document.querySelectorAll('[data-contact]').forEach(button => button.addEventListener('click', () => { if (contactEmail) location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(lang === 'es' ? 'Una idea para Pawki' : 'An idea for Pawki')}`; else dialog.showModal(); }));
  document.querySelectorAll('.dialog-close, .dialog-done').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', e => { if (e.target === dialog) { const b = dialog.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close(); } });
}
render();
