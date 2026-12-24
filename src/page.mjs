import { head } from './head.mjs';
import header from './sections/header.mjs';
import hero from './sections/hero.mjs';
import services from './sections/services.mjs';
import demos from './sections/demos.mjs';
import approach from './sections/approach.mjs';
import about from './sections/about.mjs';
import faq from './sections/faq.mjs';
import contact from './sections/contact.mjs';
import footer from './sections/footer.mjs';

const skip = { en: 'Skip to content', es: 'Ir al contenido' };

// Each section receives the language and returns its own HTML.
export const renderPage = (lang, options) => `<!doctype html>
<html lang="${lang}">
  <head>
    ${head(lang, options)}
    <script src="/app.js" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#main">${skip[lang]}</a>
    ${header(lang)}
    <main id="main">
      ${[hero, services, demos, approach, about, faq, contact].map(section => section(lang)).filter(Boolean).join('\n      ')}
    </main>
    ${footer(lang)}
  </body>
</html>
`;

// The root address sends visitors to their language: ?lang, then the saved choice, then the browser.
export const renderRoot = options => `<!doctype html>
<html lang="en">
  <head>
    ${head('en', { ...options, path: '/' })}
    <script>
      (function () {
        var params = new URLSearchParams(location.search), choice = params.get('lang'), saved;
        try { saved = localStorage.getItem('pawki-language'); } catch (error) {}
        var known = function (value) { return value === 'en' || value === 'es'; };
        var lang = known(choice) ? choice : known(saved) ? saved : /^es/i.test(navigator.language) ? 'es' : 'en';
        params.delete('lang'); params.delete('concept');
        var query = params.toString();
        location.replace('/' + lang + '/' + (query ? '?' + query : '') + location.hash);
      })();
    </script>
  </head>
  <body>
    <main class="wrap section">
      <h1>Pawki Technologies</h1>
      <p><a class="text-link" href="/es/" lang="es" hreflang="es">Continuar en español</a></p>
      <p><a class="text-link" href="/en/" lang="en" hreflang="en">Continue in English</a></p>
    </main>
  </body>
</html>
`;
