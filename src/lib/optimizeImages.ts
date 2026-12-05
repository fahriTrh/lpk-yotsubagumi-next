/**
 * Enhance <img> tags in the static HTML with native lazy-loading and async
 * decoding. The first couple of images (logo + hero) stay eager so the
 * above-the-fold content is not delayed; the rest become lazy.
 */
export function optimizeImages(html: string): string {
  let index = 0;
  return html.replace(/<img\b([^>]*)>/gi, (_match, attrs: string) => {
    index += 1;
    let next = attrs;
    if (!/\bloading\s*=/i.test(next)) {
      const loading = index <= 2 ? "eager" : "lazy";
      next += ` loading="${loading}"`;
    }
    if (!/\bdecoding\s*=/i.test(next)) {
      next += ` decoding="async"`;
    }
    return `<img${next}>`;
  });
}
