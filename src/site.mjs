// Site-wide settings used by every generated page.

// The address the site is served from. Pages use root-relative links, so it cannot include a path.
export function publicAddress(value) {
  if (!value) return '';
  const url = URL.canParse(value) ? new URL(value) : null;
  if (!url || !/^https?:$/.test(url.protocol) || url.href !== `${url.origin}/`) {
    throw new Error(`The public address must look like https://example.com, got "${value}".`);
  }
  return url.origin;
}

export const site = {
  name: 'Pawki Technologies',
  contactEmail: 'eliothmonroy@gmail.com',
  // Public address, e.g. https://example.com. Search and sharing tags need it.
  url: publicAddress(process.env.SITE_URL || ''),
};
export const languages = ['en', 'es'];
