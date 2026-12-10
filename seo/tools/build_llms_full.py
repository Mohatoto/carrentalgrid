"""Build site/llms-full.txt: the article text of every guide as plain markdown, for AI crawlers.

Usage: python3 seo/tools/build_llms_full.py
Reads site/guides/*/index.html (indexable pages only) and writes site/llms-full.txt.
"""
import glob, html, json, re

B = 'https://carrentalgrid.com'


def md(fragment):
    t = re.sub(r'<(script|style|svg|figure|nav)\b.*?</\1>', '', fragment, flags=re.S)
    t = re.sub(r'<h2[^>]*>(.*?)</h2>', lambda m: '\n\n## ' + m.group(1) + '\n\n', t, flags=re.S)
    t = re.sub(r'<h3[^>]*>(.*?)</h3>', lambda m: '\n\n### ' + m.group(1) + '\n\n', t, flags=re.S)
    t = re.sub(r'<summary[^>]*>(.*?)</summary>', lambda m: '\n\n**' + m.group(1).strip() + '**\n\n', t, flags=re.S)
    t = re.sub(r'<li[^>]*>', '\n- ', t)
    t = re.sub(r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>',
               lambda m: '[' + m.group(2) + '](' + (B + m.group(1) if m.group(1).startswith('/') else m.group(1)) + ')', t, flags=re.S)
    t = re.sub(r'</(p|ul|ol|table|tr|details|div|section)>', '\n\n', t)
    t = re.sub(r'</t[dh]>', ' | ', t)
    t = re.sub(r'<[^>]+>', '', t)
    t = html.unescape(t)
    t = re.sub(r'[ \t]+', ' ', t)
    t = re.sub(r' *\n *', '\n', t)
    return re.sub(r'\n{3,}', '\n\n', t).strip()


def main():
    out = ['# CarRentalGrid: full text of the car rental guides', '',
           '> Independent car rental guides. Each guide lists its sources and the date it was last checked. '
           'CarRentalGrid is not a rental company; bookings are made with its affiliate partner Discover Cars.', '',
           'Index of all pages: ' + B + '/llms.txt', '']
    n = 0
    for f in sorted(glob.glob('site/guides/*/index.html')):
        s = open(f, encoding='utf-8').read()
        if 'content="noindex' in s:
            continue
        body = re.search(r'<div class="prose-crg prose-article ">(.*?)</article>', s, re.S)
        if not body:
            continue
        title = html.unescape(re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S).group(1))
        title = re.sub(r'<[^>]+>', '', title).strip()
        url = re.search(r'<link rel="canonical" href="([^"]+)"', s).group(1)
        mod = ''
        for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
            for node in (lambda d: d.get('@graph', [d]) if isinstance(d, dict) else d)(json.loads(m)):
                if isinstance(node, dict) and node.get('dateModified'):
                    mod = node['dateModified'][:10]
        out += ['---', '', '# ' + title, '', 'URL: ' + url] + (['Last updated: ' + mod] if mod else []) + ['', md(body.group(1)), '']
        n += 1
    open('site/llms-full.txt', 'w', encoding='utf-8').write('\n'.join(out).rstrip() + '\n')
    print(n, 'guides,', sum(len(x) for x in out) // 1024, 'KB')


if __name__ == '__main__':
    main()
