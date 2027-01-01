export const PAGES = ['/', '/about', '/projects', '/resume', '/contact', '/privacy', '/terms'];

// ?redirect= is attacker-controlled, so only ever return a page from the list above.
export function safeRedirect(value) {
  const path = (value || '').replace(/\/+$/, '') || '/';
  return PAGES.includes(path) ? path : '/';
}
