// A page's search description: its own when it has real words, otherwise the opening of the text
// (some imported posts have an empty description or a row of dashes)
export function seoDescription(given: string | undefined, html: string | undefined, max = 155): string {
  if (given && /[a-z]{3}/i.test(given)) return given;
  const opening = (html ?? '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
  return opening.length <= max ? opening : opening.slice(0, max).replace(/\s\S*$/, '') + '…';
}
