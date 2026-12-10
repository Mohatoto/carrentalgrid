#!/usr/bin/env python3
"""Apply a rewritten guide (JSON) to its built page in site/guides/<slug>/index.html.

Usage: python3 seo/tools/apply_guide.py <content.json> [--date YYYY-MM-DD]

The JSON holds: slug, description, sections [{id, h2, html}], faq [{q, a}],
sources [{url, label}]. The script replaces the article body, rebuilds the
"On this page" list, the read time, FAQPage schema, the Article citation list,
dateModified and the "Last updated" line, swaps the old meta description
everywhere it appears (page, llms.txt, feed.xml) and bumps the sitemap lastmod.
It refuses to write if any expected anchor is missing.
"""
import html
import json
import math
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / 'site'
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
          'September', 'October', 'November', 'December']

PLUS = ('<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" class="shrink-0 text-muted '
        'transition-transform duration-200 group-open:rotate-45"><path d="M10 4v12M4 10h12" '
        'stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>')
TOC_LI = ('<li><a href="#{id}" data-toc="{id}" class="-ml-px block border-l-2 border-transparent py-1.5 pl-4 '
          'text-body transition-colors duration-300 hover:text-navy">{t}</a></li>')


def fail(msg):
    sys.exit('apply_guide: ' + msg)


def one(pattern, s, what, flags=re.S):
    m = list(re.finditer(pattern, s, flags))
    if len(m) != 1:
        fail(f'{what}: expected 1 match, found {len(m)}')
    return m[0]


def words(fragment):
    return len(html.unescape(re.sub(r'<[^>]+>', ' ', fragment)).split())


def build_article(d):
    out = []
    for s in d['sections']:
        out.append(f'<section id="{s["id"]}" class="scroll-mt-28"><h2>{html.escape(s["h2"], quote=False)}</h2>{s["html"]}</section>')
    faq = ''.join(
        '<details class="group py-1"><summary class="flex cursor-pointer list-none items-center justify-between '
        'gap-6 py-5 text-[18px] font-semibold text-navy transition-colors hover:text-accent-ink '
        '[&amp;::-webkit-details-marker]:hidden">' + html.escape(f['q'], quote=False) + PLUS + '</summary>'
        '<div class="pb-6 pr-10"><p class="text-[16px] leading-relaxed text-body">' + html.escape(f['a'], quote=False) +
        '</p></div></details>' for f in d['faq'])
    out.append('<section id="frequently-asked-questions" class="scroll-mt-28"><h2>Frequently asked questions</h2>'
               '<div class="mt-6 divide-y divide-line border-y border-line">' + faq + '</div></section>')
    src = ''.join(f'<li><a href="{html.escape(x["url"])}" rel="noopener" target="_blank">{html.escape(x["label"], quote=False)}</a></li>'
                  for x in d['sources'])
    out.append('<section id="sources" class="scroll-mt-28"><h2>Sources</h2><p>Every rule, fee and figure in this guide '
               'comes from these pages. Rental terms change: check the conditions of your own offer before you book.</p>'
               '<ul class="mt-4 space-y-2.5 text-[16px] leading-relaxed text-body">' + src + '</ul></section>')
    return ''.join(out)


def validate(d):
    for k in ('slug', 'description', 'sections', 'faq', 'sources'):
        if k not in d:
            fail('missing key ' + k)
    ids = [s['id'] for s in d['sections']]
    if len(set(ids)) != len(ids) or any(not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', i) for i in ids):
        fail('bad or duplicate section ids')
    if {'frequently-asked-questions', 'sources'} & set(ids):
        fail('reserved section id')
    for s in d['sections']:
        if re.search(r'<(script|style|img|iframe)|style=|on\w+=', s['html'], re.I):
            fail('disallowed markup in ' + s['id'])
        for href in re.findall(r'href="(/[^"#?]*)', s['html']):
            p = ROOT / href.lstrip('/') / 'index.html' if href.endswith('/') else ROOT / href.lstrip('/')
            if not p.exists():
                fail('internal link to missing page ' + href)
    if not 100 <= len(d['description']) <= 170:
        fail(f'description length {len(d["description"])}')
    if len(d['sources']) < 3:
        fail('fewer than 3 sources')


def main():
    args = sys.argv[1:]
    day = date.today().isoformat()
    if '--date' in args:
        i = args.index('--date')
        day = args[i + 1]
        del args[i:i + 2]
    d = json.load(open(args[0]))
    validate(d)
    slug = d['slug']
    page = ROOT / 'guides' / slug / 'index.html'
    s = page.read_text()
    url = f'https://carrentalgrid.com/guides/{slug}/'

    # Article body
    m = one(r'(<div class="prose-crg prose-article ">\s*)(.*?</section>)(\s*</div>\s*(?:<div class="mt-12 grid|<p class="mt-12 border-t))', s, 'article body')
    body = build_article(d)
    s = s[:m.start(2)] + body + s[m.end(2):]

    # On this page
    if '<ol class="toc' not in s:
        anchor = '<aside class="lg:col-span-4"><div class="space-y-5 lg:sticky lg:top-28">'
        if s.count(anchor) != 1:
            fail('no toc and no sidebar anchor')
        s = s.replace(anchor, anchor + '<nav class="card !p-6 max-lg:hidden" aria-label="On this page"><p class="text-[12.5px] '
                      'font-semibold tracking-[.01em] text-muted">On this page</p><ol class="toc mt-4 space-y-1 border-l '
                      'border-line text-[14.5px]"></ol></nav>')
    m = one(r'(<ol class="toc[^"]*">)(.*?)(</ol>)', s, 'toc')
    toc = ''.join(TOC_LI.format(id=x['id'], t=html.escape(x['h2'], quote=False)) for x in d['sections'])
    toc += TOC_LI.format(id='frequently-asked-questions', t='Frequently asked questions')
    s = s[:m.start(2)] + toc + s[m.end(2):]

    # Read time (about 220 words a minute, FAQ included)
    n = words(''.join(x['html'] for x in d['sections'])) + words(' '.join(f['q'] + ' ' + f['a'] for f in d['faq']))
    m = one(r'(\d+) min read', s, 'read time')
    s = s[:m.start(1)] + str(max(1, math.ceil(n / 220))) + s[m.end(1):]

    # Description everywhere
    old = html.unescape(one(r'<meta name="description" content="([^"]*)"', s, 'meta description').group(1))
    new = d['description']
    forms = [(html.escape(old), html.escape(new)), (html.escape(old, quote=False), html.escape(new, quote=False)),
             (json.dumps(old)[1:-1], json.dumps(new)[1:-1]), (old, new)]
    for a, b in forms:
        s = s.replace(a, b)
    for extra in ('llms.txt', 'feed.xml'):
        p = ROOT / extra
        t = p.read_text()
        for a, b in forms:
            t = t.replace(a, b)
        p.write_text(t)

    # JSON-LD: Article citations + dateModified, FAQPage
    def ld_edit(match):
        obj = json.loads(match.group(1))
        if obj.get('@type') == 'Article':
            obj['dateModified'] = day
            obj['citation'] = [{'@type': 'CreativeWork', 'name': x['label'], 'url': x['url']} for x in d['sources']]
        elif obj.get('@type') == 'FAQPage':
            return ''
        else:
            if 'dateModified' in obj and obj.get('url') == url:
                obj['dateModified'] = day
        return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>'
    s = re.sub(r'<script type="application/ld\+json">(.*?)</script>', ld_edit, s, flags=re.S)
    faq_ld = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': f['q'], 'acceptedAnswer': {'@type': 'Answer', 'text': f['a']}} for f in d['faq']]}
    m = one(r'<script type="application/ld\+json">\{"@context":"https://schema.org","@type":"BreadcrumbList".*?</script>', s, 'breadcrumb ld')
    s = s[:m.end()] + '<script type="application/ld+json">' + json.dumps(faq_ld, ensure_ascii=False, separators=(',', ':')) + '</script>' + s[m.end():]
    s = re.sub(r'"dateModified":"\d{4}-\d{2}-\d{2}"', f'"dateModified":"{day}"', s)

    # Visible date and meta
    y, mo, dd = day.split('-')
    s, k = re.subn(r'<time datetime="\d{4}-\d{2}-\d{2}" data-crg-modified>[^<]*</time>',
                   f'<time datetime="{day}" data-crg-modified>{int(dd)} {MONTHS[int(mo) - 1]} {y}</time>', s)
    if k < 1:
        fail('no Last updated time')
    s = re.sub(r'(<meta property="article:modified_time" content=")[^"]*', r'\g<1>' + day, s)
    page.write_text(s)

    # Sitemap lastmod
    sm = ROOT / 'sitemaps' / 'guides.xml'
    t = sm.read_text()
    t, k = re.subn(r'(<loc>' + re.escape(url) + r'</loc><lastmod>)[^<]*', r'\g<1>' + day, t)
    if k != 1:
        fail('sitemap entry not found')
    sm.write_text(t)
    print(f'{slug}: {n} words, {len(d["sections"])} sections, {len(d["faq"])} FAQs, {len(d["sources"])} sources')


if __name__ == '__main__':
    main()
