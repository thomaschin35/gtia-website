/**
 * The URL of a file in public/. The site can be served from a subfolder
 * (GitHub Pages uses /gtia-website/), so a path written as
 * "/assets/images/..." needs the build's base path in front of it. Wrap
 * every such image path in this. Full URLs and empty values pass through.
 */
export const asset = (path) =>
  path?.startsWith("/") && !path.startsWith("//")
    ? import.meta.env.BASE_URL + path.slice(1)
    : path;
