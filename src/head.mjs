import { site } from './site.mjs';

const copy = {
  en: { title: 'From idea to reality', description: 'Pawki Technologies turns ideas into mobile apps, web applications, and smarter business processes with modern technology and AI.' },
  es: { title: 'Ideas hechas realidad', description: 'Pawki Technologies transforma ideas en apps móviles, aplicaciones web y procesos de negocio más inteligentes con tecnología moderna e IA.' },
};
const favicon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%232f50ed'/%3E%3Cpath d='M20 46V18h14a10 10 0 0 1 0 20h-6v8zm8-16h6a2 2 0 0 0 0-4h-6z' fill='white'/%3E%3C/svg%3E";
const fonts = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&amp;family=Manrope:wght@400;500;600;650;700;750;800&amp;display=swap';

// Tags shared by the language pages and the root redirect page.
export function head(lang) {
  const t = copy[lang];
  return `<meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f7f8fb">
    <title>${site.name} — ${t.title}</title>
    <meta name="description" content="${t.description}">
    <link rel="icon" type="image/svg+xml" href="${favicon}">
    <script src="/theme.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="${fonts}">
    <link rel="stylesheet" href="/styles.css">`;
}
