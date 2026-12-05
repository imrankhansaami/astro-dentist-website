// Prefix a root-relative path with the site's configured base URL.
// Required for GitHub Pages project sites (base: '/astro-dentist-website').
export function withBase(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return path.startsWith('/') ? base + path : `${base}/${path}`;
}
