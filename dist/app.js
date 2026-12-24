const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const diagonal = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5"/></svg>';
const logo = '<svg class="brand-mark" viewBox="0 0 38 38" fill="none" aria-hidden="true"><path d="M6 32V6h14a10 10 0 0 1 0 20h-6v6H6Zm8-14h6a2 2 0 0 0 0-4h-6v4Z" fill="currentColor"/><path d="M27 28h6v6h-6z" fill="currentColor"/></svg>';
const icons = [
  '<rect x="7" y="3" width="14" height="24" rx="3"/><path d="M12 23h4M12 7h4"/>',
  '<rect x="2" y="5" width="26" height="20" rx="3"/><path d="M2 11h26M7 8h1M11 8h1M11 16l-3 3 3 3M19 16l3 3-3 3"/>',
  '<path d="m17 2-12 16h9l-1 10 12-16h-9l1-10Z"/>'
];
const themeIcons = {
  light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  dark: '<path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/>',
  system: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
};
const themeIcon = (preference) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${themeIcons[preference]}</svg>`;
const copy = {
  en: {
    themeLabel: 'Color theme', themes: { light: 'Light', dark: 'Dark', system: 'System' },
    skip: 'Skip to content', pageTitle: 'From idea to reality',
    services: 'What we build', approach: 'How we work', talk: 'Let’s talk', start: 'Let’s build your idea', explore: 'Explore our services',
    eyebrow: 'IDEAS, BUILT WITH PURPOSE', hero: 'Your next big idea.<br><span>Made real.</span>',
    intro: 'Mobile apps, powerful web experiences, and smarter business processes. We bring your vision to life with modern technology and AI.',
    note: 'Your vision. Our craft. A product that matters.',
    diagramTop: 'FROM POSSIBILITY TO PRODUCT', idea: 'Your idea', diagramSub: 'A challenge worth solving', core: 'Design + technology + AI', mobile: 'Mobile', web: 'Web', automation: 'Automation', diagramFoot: 'One partner. From the first sketch to launch.',
    servicesLabel: '01 / OUR EXPERTISE', servicesTitle: 'The right technology.<br>The right outcome.', servicesIntro: 'From the app in your customer’s hand to the systems behind your business.',
    cards: [
      { title: 'Mobile applications', description: 'Thoughtful iOS and Android experiences that put your customers first, wherever they are.', tags: 'iOS & Android · Cross-platform' },
      { title: 'Web applications', description: 'Fast, intuitive web products that turn complex ideas into experiences people enjoy using.', tags: 'Web platforms · Business tools' },
      { title: 'AI & automation', description: 'Connect your tools, simplify repetitive work, and apply AI where it makes a meaningful difference.', tags: 'Connected workflows · Applied AI' }
    ],
    processLabel: '02 / OUR APPROACH', processTitle: 'A clear path from<br>“what if” to launch.',
    steps: [ ['Understand', 'We start with your idea, your users, and the problem worth solving.'], ['Shape & build', 'We turn the essentials into a working product, with you involved at every step.'], ['Launch & evolve', 'We help you launch, learn from real use, and decide what comes next.'] ],
    contactLabel: 'HAVE SOMETHING IN MIND?', contactTitle: 'Great things start<br>with a conversation.', contactBody: 'Tell us what you’re imagining. Let’s find the right way to build it.',
    footer: 'Ideas into reality.', rights: 'Pawki Technologies',
    dialogTitle: 'Let’s start a conversation', dialogBody: 'Pawki’s contact details are being finalized. Please check back soon.', close: 'Close', langLabel: 'Language', meta: 'Pawki Technologies turns ideas into mobile apps, web applications, and smarter business processes with modern technology and AI.'
  },
  es: {
    themeLabel: 'Tema de color', themes: { light: 'Claro', dark: 'Oscuro', system: 'Sistema' },
    skip: 'Ir al contenido', pageTitle: 'Ideas hechas realidad',
    services: 'Qué creamos', approach: 'Cómo trabajamos', talk: 'Hablemos', start: 'Hagamos realidad tu idea', explore: 'Explora nuestros servicios',
    eyebrow: 'IDEAS QUE COBRAN VIDA', hero: 'Tu próxima gran idea.<br><span>Hecha realidad.</span>',
    intro: 'Apps móviles, experiencias web y procesos de negocio más inteligentes. Damos vida a tu visión con tecnología moderna e inteligencia artificial.',
    note: 'Tu visión. Nuestro oficio. Un producto que importa.',
    diagramTop: 'DE LA POSIBILIDAD AL PRODUCTO', idea: 'Tu idea', diagramSub: 'Un reto que vale la pena resolver', core: 'Diseño + tecnología + IA', mobile: 'Móvil', web: 'Web', automation: 'Automatización', diagramFoot: 'Un solo equipo. Del primer boceto al lanzamiento.',
    servicesLabel: '01 / NUESTRA ESPECIALIDAD', servicesTitle: 'La tecnología indicada.<br>El resultado que buscas.', servicesIntro: 'Desde la app que usa tu cliente hasta los sistemas que mueven tu negocio.',
    cards: [
      { title: 'Aplicaciones móviles', description: 'Experiencias para iOS y Android pensadas para tus clientes, dondequiera que estén.', tags: 'iOS y Android · Multiplataforma' },
      { title: 'Aplicaciones web', description: 'Productos web ágiles e intuitivos que convierten ideas complejas en experiencias fáciles de usar.', tags: 'Plataformas web · Herramientas de negocio' },
      { title: 'IA y automatización', description: 'Conectamos tus herramientas, simplificamos el trabajo repetitivo y aplicamos IA donde aporta valor.', tags: 'Flujos conectados · IA aplicada' }
    ],
    processLabel: '02 / NUESTRA FORMA DE TRABAJAR', processTitle: 'Un camino claro<br>de la idea al lanzamiento.',
    steps: [ ['Entender', 'Comenzamos con tu idea, tus usuarios y el problema que quieres resolver.'], ['Diseñar y construir', 'Convertimos lo esencial en un producto funcional, contigo en cada paso.'], ['Lanzar y evolucionar', 'Te acompañamos al lanzar, aprender del uso real y definir lo que sigue.'] ],
    contactLabel: '¿TIENES ALGO EN MENTE?', contactTitle: 'Todo empieza<br>con una conversación.', contactBody: 'Cuéntanos lo que imaginas. Encontremos la mejor forma de construirlo.',
    footer: 'Ideas hechas realidad.', rights: 'Pawki Technologies',
    dialogTitle: 'Empecemos una conversación', dialogBody: 'Estamos preparando los datos de contacto de Pawki. Vuelve pronto para encontrarlos.', close: 'Cerrar', langLabel: 'Idioma', meta: 'Pawki Technologies transforma ideas en apps móviles, aplicaciones web y procesos de negocio más inteligentes con tecnología moderna e IA.'
  }
};
const params = new URLSearchParams(location.search);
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
  document.documentElement.lang = lang;
  document.title = `Pawki Technologies — ${t.pageTitle}`;
  document.querySelector('meta[name="description"]').content = t.meta;
  document.getElementById('app').innerHTML = `
    <a class="skip-link" href="#main">${t.skip}</a>
    <header class="site-header wrap"><a class="brand" href="?lang=${lang}" aria-label="Pawki Technologies">${logo}<span>pawki<span class="brand-sub">TECHNOLOGIES</span></span></a><nav class="main-nav" aria-label="${lang === 'es' ? 'Principal' : 'Main'}"><a href="#services">${t.services}</a><a href="#approach">${t.approach}</a><a class="demos-link" href="/demos/index.html?lang=${lang}">Demos</a></nav><div class="header-actions"><div class="language" role="group" aria-label="${t.langLabel}"><button data-lang="en" lang="en" aria-label="English" aria-pressed="${lang === 'en'}">EN</button><span>/</span><button data-lang="es" lang="es" aria-label="Español" aria-pressed="${lang === 'es'}">ES</button></div>${themePicker(t)}${contactButton(t.talk, 'header-contact')}</div></header>
    <main id="main">
      <section class="hero wrap" aria-labelledby="hero-heading"><div class="hero-copy"><p class="eyebrow">${t.eyebrow}</p><h1 id="hero-heading">${t.hero}</h1><p class="hero-intro">${t.intro}</p><div class="hero-actions">${contactButton(t.start)}<a class="text-link" href="#services">${t.explore}${arrow}</a></div><p class="hero-note">${t.note}</p></div>${heroVisual(t)}</section>
      <section id="services" class="services section wrap"><div class="section-heading"><div><p class="eyebrow">${t.servicesLabel}</p><h2>${t.servicesTitle}</h2></div><p>${t.servicesIntro}</p></div><div class="service-grid">${t.cards.map((card,i) => `<article class="service-card"><div class="card-top">${icon(i)}<span>0${i+1}</span></div><h3>${card.title}</h3><p>${card.description}</p><div class="tags">${card.tags}</div></article>`).join('')}</div></section>
      <section id="approach" class="approach section"><div class="wrap approach-layout"><div><p class="eyebrow">${t.processLabel}</p><h2>${t.processTitle}</h2></div><ol class="steps">${t.steps.map((s,i) => `<li><span class="step-number">0${i+1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('')}</ol></div></section>
      <section class="contact section wrap"><div><p class="eyebrow">${t.contactLabel}</p><h2>${t.contactTitle}</h2><p>${t.contactBody}</p></div>${contactButton(t.start)}</section>
    </main><footer class="site-footer wrap"><a class="brand" href="#main">${logo}<span>pawki<span class="brand-sub">TECHNOLOGIES</span></span></a><span>${t.footer}</span><small>© ${new Date().getFullYear()} ${t.rights}</small></footer>
    <dialog aria-labelledby="contact-title"><button class="dialog-close" aria-label="${t.close}">×</button><p class="eyebrow">PAWKI TECHNOLOGIES</p><h2 id="contact-title">${t.dialogTitle}</h2><p>${t.dialogBody}</p><button class="button primary dialog-done">${t.close}</button></dialog>`;
  bindEvents();
}
function themePicker(t) {
  const preference = window.PawkiTheme.getPreference();
  return `<label class="theme-picker" title="${t.themeLabel}: ${t.themes[preference]}"><span class="theme-icon" aria-hidden="true">${themeIcon(preference)}</span><select data-theme-select aria-label="${t.themeLabel}">${Object.entries(t.themes).map(([value, label]) => `<option value="${value}" ${value === preference ? 'selected' : ''}>${label}</option>`).join('')}</select></label>`;
}
function heroVisual(t) {
  return `<div class="blueprint"><div class="blueprint-head"><span>${t.diagramTop}</span><span>PT—01</span></div><div class="idea-node"><span class="node-icon">✳</span><strong>${t.idea}</strong><span>${t.diagramSub}</span></div><div class="connector"></div><div class="core-node">${t.core}</div><div class="branches"><span></span><span></span><span></span></div><div class="outcomes">${[t.mobile,t.web,t.automation].map((v,i)=>`<div>${icon(i)}<span>${v}</span></div>`).join('')}</div><div class="blueprint-footer"><span>${t.diagramFoot}</span>${diagonal}</div></div>`;
}
function updateUrl() {
  const url = new URL(location.href);
  url.searchParams.delete('concept');
  url.searchParams.set('lang', lang);
  history.replaceState({}, '', url);
}
function bindEvents() {
  document.querySelector('[data-theme-select]').addEventListener('change', (event) => {
    const preference = event.target.value;
    window.PawkiTheme.setPreference(preference);
    document.querySelector('.theme-icon').innerHTML = themeIcon(preference);
    const t = copy[lang];
    document.querySelector('.theme-picker').title = `${t.themeLabel}: ${t.themes[preference]}`;
  });
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => { lang = button.dataset.lang; try { localStorage.setItem('pawki-language', lang); } catch {} updateUrl(); render(); document.querySelector(`[data-lang="${lang}"]`).focus({preventScroll:true}); }));
  document.querySelectorAll('.service-card').forEach((card,i) => card.id = `service-${i}`);
  const dialog = document.querySelector('dialog');
  document.querySelectorAll('[data-contact]').forEach(button => button.addEventListener('click', () => { if (contactEmail) location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(lang === 'es' ? 'Una idea para Pawki' : 'An idea for Pawki')}`; else dialog.showModal(); }));
  document.querySelectorAll('.dialog-close, .dialog-done').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', e => { if (e.target === dialog) { const b = dialog.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close(); } });
}
// Keep links from the concept review working with the selected design.
if (params.has('concept')) updateUrl();
render();
