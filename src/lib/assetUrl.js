/** Turns a path from content.js into a URL that works in dev and on Netlify. */
export function assetUrl(path) {
  if (/^(https?:|data:)/.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
