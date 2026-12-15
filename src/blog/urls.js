export const SITE_ORIGIN = "https://puneethvarma111.github.io";

export function publishedMarkdownUrl(slug) {
  return `${SITE_ORIGIN}${import.meta.env.BASE_URL}blog/${slug}.md`;
}

export function markdownPath(slug) {
  return `${import.meta.env.BASE_URL}blog/${slug}.md`;
}

export function assistantPrompt(slug) {
  return `Read ${publishedMarkdownUrl(slug)} and answer questions about it.`;
}

export function assistantHref(origin, slug) {
  return `${origin}${encodeURIComponent(assistantPrompt(slug))}`;
}
