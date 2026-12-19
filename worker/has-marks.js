// Speed: CSS :has() makes the browser re-check whole page regions on every class change (scroll reveals, lazy
// images), which cost seconds of style work on long pages. The worker works out those relationships once,
// on the server, and writes them as plain classes (xh-*); the stylesheets use the classes instead of :has().
const HERO = ['main > section.bg-navy:first-child', 'main > div[class*="_.wrap]:pb-40"] > section.bg-navy:first-child', 'main > div.search-hero > section.bg-navy:first-child'];
// [ancestor, descendant (full path), class]. The descendant marks the nearest open ancestor.
const RULES = [
  ['body', HERO[0], 'xh-dh1'],
  ['body', HERO[1], 'xh-dh2'],
  ['body', HERO[2], 'xh-dh3'],
  ['body', '.prose-crg', 'xh-prose'],
  ...HERO.map((h) => [h, h + ' h1[class*="lg:text-[84px]"]', 'xh-h1lg']),
  ...HERO.map((h) => [h, h + ' h1[class*="text-[84px]"]', 'xh-h184']),
  [HERO[0], HERO[0] + ' img', 'xh-img'],
  ['ul.grid', 'ul.grid > li > a.idx-card', 'xh-idxcard'],
  ['ul.grid > li', 'ul.grid > li > a.idx-card', 'xh-idxli'],
  ['ul.grid', 'ul.grid > li > a.idx-row', 'xh-idxrow'],
  ['section[class*="scroll-mt-36"]', 'section[class*="scroll-mt-36"] a.idx-row', 'xh-idxsec'],
  ['ul.grid', 'ul.grid > li > a.card.has-media', 'xh-media'],
  ['ul.grid', 'ul.grid > li > a[href^="/tools/"]', 'xh-toolul'],
  ['ul.grid > li', 'ul.grid > li > a[href^="/tools/"]', 'xh-toolli'],
  ['.pc-mark', '.pc-mark > img.mesh-img', 'xh-pcimg'],
  ['.mesh', '.mesh img.mesh-img', 'xh-meshimg'],
  ['.overflow-x-auto', '.overflow-x-auto > table', 'xh-table'],
  ['figure', 'figure > .car-photo-media', 'xh-carphoto'],
  ['ul.grid', 'ul.grid > li > a.photo-card', 'xh-photocard'],
  ['ul.grid', 'ul.grid > li > a.group > span.mesh.h-14', 'xh-meshul'],
  ['a.group', 'a.group > span.mesh.h-14', 'xh-meshcard'],
  ['a.card', 'a.card > span[class*="aspect-[3/2]"]', 'xh-a32'],
];
// [element, the element that must come straight after it, class]
const NEXT = [[HERO[0], 'main > section[class*="z-10 -mt-"]:nth-child(2)', 'xh-nextz']];

function counter(rw, sel, onEl) {
  let n = 0;
  rw.on(sel, { element(el) { onEl(el, n++); } });
}

export async function markHas(html) {
  const marks = RULES.map(() => new Set());
  const nexts = NEXT.map(() => new Set());
  const scan = new HTMLRewriter();
  RULES.forEach(([anc, desc], i) => {
    const stack = [];
    counter(scan, anc, (el, id) => { if (el.canHaveContent === false || el.selfClosing) return; stack.push(id); el.onEndTag(() => { stack.pop(); }); });
    scan.on(desc, { element() { if (stack.length) marks[i].add(stack[stack.length - 1]); } });
  });
  NEXT.forEach(([a, b], i) => {
    let last = -1;
    counter(scan, a, (el, id) => { last = id; });
    scan.on(b, { element() { if (last >= 0) nexts[i].add(last); } });
  });
  await scan.transform(new Response(html)).arrayBuffer();
  if (!marks.some((s) => s.size) && !nexts.some((s) => s.size)) return html;
  const add = (el, c) => el.setAttribute('class', ((el.getAttribute('class') || '') + ' ' + c).trim());
  const out = new HTMLRewriter();
  RULES.forEach(([anc, , c], i) => { if (marks[i].size) counter(out, anc, (el, id) => { if (marks[i].has(id)) add(el, c); }); });
  NEXT.forEach(([a, , c], i) => { if (nexts[i].size) counter(out, a, (el, id) => { if (nexts[i].has(id)) add(el, c); }); });
  return out.transform(new Response(html)).text();
}
