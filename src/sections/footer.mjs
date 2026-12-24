import { site } from '../site.mjs';
import { logo } from '../icons.mjs';

const copy = { en: 'Mobile apps, web apps and automation.', es: 'Apps móviles, web y automatización.' };

export default lang => `<footer class="site-footer wrap"><a class="brand" href="#main" aria-label="${site.name}">${logo}<span>pawki<span class="brand-sub">TECHNOLOGIES</span></span></a><span>${copy[lang]}</span><small>© ${new Date().getFullYear()} ${site.name}</small></footer>`;
