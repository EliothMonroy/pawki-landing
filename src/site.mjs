// Site-wide settings used by every generated page.
export const site = {
  name: 'Pawki Technologies',
  contactEmail: 'eliothmonroy@gmail.com',
  // Public address without a trailing slash, e.g. https://example.com. Search and sharing tags need it.
  url: (process.env.SITE_URL || '').replace(/\/+$/, ''),
};
export const languages = ['en', 'es'];
