/** True for absolute http(s) URLs - those open in a new tab; root-relative paths stay in-app. */
export const isExternal = (href: string) => /^https?:\/\//.test(href);
