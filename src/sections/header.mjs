import { site } from '../site.mjs';
import { arrow, logo, monitor } from '../icons.mjs';

const copy = {
  en: { nav: 'Main', services: 'What we build', approach: 'How we work', talk: 'Let’s talk', language: 'Language', theme: 'Color theme', themes: { light: 'Light', dark: 'Dark', system: 'System' } },
  es: { nav: 'Principal', services: 'Qué creamos', approach: 'Cómo trabajamos', talk: 'Hablemos', language: 'Idioma', theme: 'Tema de color', themes: { light: 'Claro', dark: 'Oscuro', system: 'Sistema' } },
};
const languageLink = (code, label, name, lang) => `<a href="/${code}/" lang="${code}" hreflang="${code}" aria-label="${name}" data-lang="${code}"${code === lang ? ' aria-current="true"' : ''}>${label}</a>`;

export default lang => {
  const t = copy[lang];
  return `<header class="site-header wrap"><a class="brand" href="/${lang}/" aria-label="${site.name}">${logo}<span>pawki<span class="brand-sub">TECHNOLOGIES</span></span></a><nav class="main-nav" aria-label="${t.nav}"><a href="#services">${t.services}</a><a href="#approach">${t.approach}</a><a class="demos-link" href="/demos/index.html?lang=${lang}">Demos</a></nav><div class="header-actions"><div class="language" role="group" aria-label="${t.language}">${languageLink('en', 'EN', 'English', lang)}<span aria-hidden="true">/</span>${languageLink('es', 'ES', 'Español', lang)}</div><label class="theme-picker" title="${t.theme}"><span class="theme-icon" aria-hidden="true">${monitor}</span><select data-theme-select aria-label="${t.theme}">${Object.entries(t.themes).map(([value, label]) => `<option value="${value}"${value === 'system' ? ' selected' : ''}>${label}</option>`).join('')}</select></label><a class="header-contact" href="#contact">${t.talk}${arrow}</a></div></header>`;
};
