const params = new URLSearchParams(location.search);
let saved;
try { saved = localStorage.getItem('pawki-language'); } catch {}
let language = ['en','es'].includes(params.get('lang')) ? params.get('lang') : ['en','es'].includes(saved) ? saved : navigator.language.startsWith('es') ? 'es' : 'en';
export const getLang = () => language;
export const t = (en,es) => language === 'es' ? es : en;
export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export const number = value => new Intl.NumberFormat(language === 'es' ? 'es-MX' : 'en-US').format(value);
export const money = value => new Intl.NumberFormat(language === 'es' ? 'es-MX' : 'en-US',{style:'currency',currency:'USD',currencyDisplay:'narrowSymbol',maximumFractionDigits:2}).format(value);
export function link(path) { return `${path}${path.includes('?') ? '&' : '?'}lang=${language}`; }
const paths = {
  box:'<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Z"/><path d="m3 8 9 5 9-5M12 13v9M7.5 5.5l9 5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',back:'<path d="M20 12H4m6-6-6 6 6 6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',
  activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  truck:'<path d="M3 6h11v12H3zM14 10h4l3 4v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  play:'<path d="m8 4 12 8-12 8V4Z"/>',pause:'<path d="M8 5v14M16 5v14"/>',
  refresh:'<path d="M20 7v5h-5M4 17v-5h5M5.5 8a7 7 0 0 1 12-3L20 8M4 16l2.5 3a7 7 0 0 0 12-3"/>',
  check:'<path d="m5 12 4 4L19 6"/>',edit:'<path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14v6Z"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon:'<path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/>',monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
};
export function icon(name) { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.box}</svg>`; }
const brand = '<svg viewBox="0 0 38 38" aria-hidden="true"><path d="M6 32V6h14a10 10 0 0 1 0 20h-6v6H6Zm8-14h6a2 2 0 0 0 0-4h-6v4Z" fill="currentColor"/><path d="M27 28h6v6h-6z" fill="currentColor"/></svg><span>pawki<small>TECHNOLOGIES</small></span>';
export function initShell({title,subtitle,onLanguageChange,onReset,isGallery}) {
  const host = document.querySelector('#demo-shell');
  // Sits after the demo, outside the part each demo re-renders.
  const contact = document.createElement('aside');
  contact.className = 'demo-contact';
  document.querySelector('#demo-app').after(contact);
  function renderShell() {
    const preference = window.PawkiTheme.getPreference();
    const labels = {light:t('Light','Claro'),dark:t('Dark','Oscuro'),system:t('System','Sistema')};
    document.documentElement.lang = language;
    document.title = `${title[language]} — Pawki Demos`;
    host.innerHTML = `<a class="skip-link" href="#demo-app">${t('Skip to demo','Ir a la demo')}</a><header class="demo-header"><a class="demo-brand" href="/${language}/" aria-label="Pawki Technologies">${brand}</a><nav aria-label="${t('Demo navigation','Navegación de demos')}"><a href="${link('/demos/index.html')}">${icon('grid')}<span>Demos</span></a></nav><div class="demo-preferences"><div class="demo-language" role="group" aria-label="${t('Language','Idioma')}"><button data-demo-lang="en" aria-pressed="${language==='en'}" aria-label="English">EN</button><span>/</span><button data-demo-lang="es" aria-pressed="${language==='es'}" aria-label="Español">ES</button></div><label class="demo-theme"><span aria-hidden="true">${icon(preference==='system'?'monitor':preference==='dark'?'moon':'sun')}</span><select data-demo-theme aria-label="${t('Color theme','Tema de color')}">${Object.entries(labels).map(([value,label])=>`<option value="${value}" ${preference===value?'selected':''}>${label}</option>`).join('')}</select></label></div></header><div class="demo-intro"><div><p class="demo-eyebrow">${t('PAWKI / INTERACTIVE DEMOS','PAWKI / DEMOS INTERACTIVAS')}</p><h1>${escapeHtml(title[language])}</h1><p>${escapeHtml(subtitle[language])}</p></div>${onReset?`<button class="btn reset-demo" data-demo-reset>${icon('refresh')}${t('Reset demo','Reiniciar demo')}</button>`:''}</div><div class="demo-disclosure">${icon('box')}<span>${t('Fictional data. Real interactions. Everything stays in your browser.','Datos ficticios. Interacciones reales. Todo se queda en tu navegador.')}</span></div><dialog class="reset-dialog" aria-labelledby="reset-title"><h2 id="reset-title">${t('Start fresh?','¿Empezar de nuevo?')}</h2><p>${t('This restores the original sample data for this demo. Your other demos and preferences stay as they are.','Se restaurarán los datos de ejemplo de esta demo. Tus otras demos y preferencias se conservan.')}</p><div class="dialog-actions"><button class="btn" data-cancel-reset>${t('Keep exploring','Seguir explorando')}</button><button class="btn btn-primary" data-confirm-reset>${t('Reset demo','Reiniciar demo')}</button></div></dialog>`;
    const back = isGallery
      ? `<a class="btn btn-ghost" href="/${language}/">${t('Back to Pawki Technologies','Volver a Pawki Technologies')}</a>`
      : `<a class="btn btn-ghost" href="${link('/demos/index.html')}">${icon('grid')}${t('See all demos','Ver todas las demos')}</a>`;
    contact.setAttribute('aria-label', t('Contact Pawki','Contacta a Pawki'));
    contact.innerHTML = `<div><h2>${t('Want something like this for your business?','¿Quieres algo así para tu negocio?')}</h2><p>${t('Tell us what you need and we’ll work out how to build it together.','Cuéntanos qué necesitas y vemos juntos cómo crearlo.')}</p></div><div class="demo-contact-actions"><a class="btn btn-primary" href="/${language}/#contact">${t('Let’s talk','Hablemos')}${icon('arrow')}</a>${back}</div>`;
    host.querySelectorAll('[data-demo-lang]').forEach(button=>button.addEventListener('click',()=>{
      language=button.dataset.demoLang;
      try{localStorage.setItem('pawki-language',language);}catch{}
      const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState({},'',url);
      renderShell();onLanguageChange?.();host.querySelector(`[data-demo-lang="${language}"]`).focus({preventScroll:true});
    }));
    host.querySelector('[data-demo-theme]').addEventListener('change',event=>{
      window.PawkiTheme.setPreference(event.target.value);
      host.querySelector('.demo-theme>span').innerHTML=icon(event.target.value==='system'?'monitor':event.target.value==='dark'?'moon':'sun');
    });
    const dialog=host.querySelector('.reset-dialog');
    host.querySelector('[data-demo-reset]')?.addEventListener('click',()=>dialog.showModal());
    host.querySelector('[data-cancel-reset]').addEventListener('click',()=>dialog.close());
    host.querySelector('[data-confirm-reset]').addEventListener('click',()=>{
      dialog.close();onReset?.();
      const announcement=document.querySelector('#demo-announcement');
      if(announcement)announcement.textContent=t('Sample data restored.','Datos de ejemplo restaurados.');
    });
  }
  renderShell();
}
export function phoneFrame(content,bottomNav='') {
  return `<div class="phone-frame"><div class="phone-status" aria-hidden="true"><span>9:41</span><i></i><span>▰</span></div><div class="phone-content">${content}</div><nav class="phone-nav" aria-label="${t('App navigation','Navegación de la app')}">${bottomNav}</nav><div class="phone-home" aria-hidden="true"></div></div>`;
}
