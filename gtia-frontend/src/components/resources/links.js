/** True for links that leave the site. ResourceLink opens these in a new tab. */
export const isExternal = (href) => /^https?:\/\//.test(href);
