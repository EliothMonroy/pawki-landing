import { languages, site } from './site.mjs';

const copy = {
  en: {
    locale: 'en_US',
    title: 'Inventory, delivery and business apps | Pawki Technologies',
    description: 'Web apps, mobile apps and automation for your inventory, deliveries and daily business tasks, built around how you work.',
    imageAlt: 'Pawki Technologies: inventory, delivery and business apps, shown with a sample inventory app.',
  },
  es: {
    locale: 'es_MX',
    title: 'Apps para tu inventario, entregas y negocio | Pawki',
    description: 'Apps web, apps móviles y automatización para tu inventario, tus entregas y tu negocio, hechas a tu manera de trabajar.',
    imageAlt: 'Pawki Technologies: apps para tu inventario, tus entregas y tu negocio, con una app de inventario de muestra.',
  },
};
const favicon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%232f50ed'/%3E%3Cpath d='M20 46V18h14a10 10 0 0 1 0 20h-6v8zm8-16h6a2 2 0 0 0 0-4h-6z' fill='white'/%3E%3C/svg%3E";
const fonts = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&amp;family=Manrope:wght@400;500;600;650;700;750;800&amp;display=swap';

const meta = (attribute, key, content) => `<meta ${attribute}="${key}" content="${content}">`;
const property = (key, content) => meta('property', key, content);

// Every language version of the page, plus the root address for visitors with neither.
const alternates = url => [...languages.map(lang => [lang, `${url}/${lang}/`]), ['x-default', `${url}/`]];
const alternateLink = (tag, [lang, href]) => `<${tag} rel="alternate" hreflang="${lang}" href="${href}"`;

// Search engines and chat apps only accept absolute addresses, so these tags need the public one.
function addressTags(lang, url, path) {
  if (!url) return [];
  return [
    `<link rel="canonical" href="${url}${path}">`,
    ...alternates(url).map(alternate => `${alternateLink('link', alternate)}>`),
    property('og:url', `${url}${path}`),
    property('og:image', `${url}/assets/og-${lang}.png`),
    property('og:image:width', 1200),
    property('og:image:height', 630),
    property('og:image:alt', copy[lang].imageAlt),
  ];
}

// Tags shared by the language pages and the root redirect page.
export function head(lang, { url = site.url, path = `/${lang}/` } = {}) {
  const t = copy[lang];
  return [
    '<meta charset="UTF-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="theme-color" content="#f7f8fb">',
    `<title>${t.title}</title>`,
    meta('name', 'description', t.description),
    property('og:type', 'website'),
    property('og:site_name', site.name),
    property('og:title', t.title),
    property('og:description', t.description),
    property('og:locale', t.locale),
    ...languages.filter(other => other !== lang).map(other => property('og:locale:alternate', copy[other].locale)),
    meta('name', 'twitter:card', 'summary_large_image'),
    ...addressTags(lang, url, path),
    `<link rel="icon" type="image/svg+xml" href="${favicon}">`,
    '<script src="/theme.js"></script>',
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    `<link rel="stylesheet" href="${fonts}">`,
    '<link rel="stylesheet" href="/styles.css">',
  ].join('\n    ');
}

export function sitemap(url) {
  const links = alternates(url).map(alternate => `    ${alternateLink('xhtml:link', alternate)}/>`).join('\n');
  const entries = ['/', ...languages.map(lang => `/${lang}/`)].map(path => `  <url>\n    <loc>${url}${path}</loc>\n${links}\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

export const robots = url => `User-agent: *
Allow: /

Sitemap: ${url}/sitemap.xml
`;
