"""Génération de la section « Conseils » (articles) de Makaho Shop.

Sources : fichiers Markdown dans tools/shop/articles/ (voir LISEZMOI.txt).
Sorties : boutique/conseils.html et boutique/conseil-<slug>.html (pages statiques, adaptées au référencement).
"""
import datetime
import html
import json
import math
import os
import re
import unicodedata

import markdown

CFG = {'DOMAIN': '', 'OUT': '', 'WA_ICON': '', 'SITE': 'Makaho Shop'}
MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']


def configure(**kw):
    CFG.update(kw)


def esc(s):
    return html.escape(str(s), quote=True)


def slugify_fr(value, sep='-'):
    v = unicodedata.normalize('NFKD', value).encode('ascii', 'ignore').decode()
    v = re.sub(r'[^\w\s-]', '', v).strip().lower()
    return re.sub(r'[-\s]+', sep, v)


def fr_date(d):
    return '%d %s %d' % (d.day, MOIS[d.month - 1], d.year)


# ---------------------------------------------------------------- lecture des sources
def parse_front(text):
    m = re.match(r'^---\s*\n(.*?)\n---\s*\n', text, re.S)
    if not m:
        raise ValueError("En-tête « --- » manquant")
    meta = {}
    for line in m.group(1).splitlines():
        if ':' in line:
            k, v = line.split(':', 1)
            meta[k.strip().lower()] = v.strip()
    return meta, text[m.end():]


def load_articles(src_dir):
    arts = []
    for fn in sorted(os.listdir(src_dir)):
        if not fn.endswith('.md') or fn.startswith('_'):
            continue
        meta, body = parse_front(open(os.path.join(src_dir, fn), encoding='utf-8').read())
        for k in ('titre', 'description', 'date'):
            if not meta.get(k):
                raise ValueError('%s : champ « %s » manquant' % (fn, k))
        slug = meta.get('slug') or re.sub(r'^\d+-', '', fn[:-3])
        words = len(re.findall(r'\w+', re.sub(r'<[^>]+>|[|#*_\[\]()]', ' ', body)))
        arts.append(dict(
            file=fn, slug=slug, titre=meta['titre'], titre_seo=meta.get('titre-seo', ''), description=meta['description'],
            date=datetime.date.fromisoformat(meta['date']),
            modif=datetime.date.fromisoformat(meta.get('modifie', meta['date'])),
            categorie=meta.get('categorie', 'Conseils'), mots=meta.get('mots-cles', ''), image=meta.get('image', ''),
            body=body, minutes=max(1, math.ceil(words / 200)), url='conseil-%s.html' % slug))
        if len(meta['description']) > 165:
            print('  ⚠ %s : description trop longue (%d car., idéal ≤ 160)' % (fn, len(meta['description'])))
        if len(meta['titre']) > 75:
            print('  ⚠ %s : titre long (%d car.)' % (fn, len(meta['titre'])))
    arts.sort(key=lambda a: (-a['date'].toordinal(), a['file']))
    return arts


def cover(a):
    p = a['image'] or 'assets/conseils/%s.jpg' % a['slug']
    return p if os.path.exists(os.path.join(CFG['OUT'], p)) else 'assets/og-shop.jpg'


# ---------------------------------------------------------------- cartes (accueil, liste, articles liés)
def card(a, delay=0):
    return ('<a class="art-card reveal" style="--d:%.2fs" href="%s"><span class="art-img"><img src="%s" alt="%s" loading="lazy" width="1200" height="630"></span>'
            '<span class="art-body"><span class="p-cat">%s</span><h3>%s</h3><p>%s</p><span class="read">%d min de lecture →</span></span></a>'
            % (delay, a['url'], cover(a), esc(a['titre']), esc(a['categorie']), esc(a['titre']), esc(a['description']), a['minutes']))


def home_section(arts, n=3):
    if not arts:
        return ''
    cards = ''.join(card(a, i * .08) for i, a in enumerate(arts[:n]))
    return ('<section class="section" style="background:var(--sand)"><div class="wrap">'
            '<div class="section-head reveal" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:1rem">'
            '<div><p class="eyebrow">Conseils &amp; guides</p><h2>Apprenez à bien choisir</h2></div>'
            '<a class="btn btn-dark btn-sm" href="conseils.html">Tous les conseils →</a></div>'
            '<div class="arts">%s</div></div></section>\n' % cards)


# ---------------------------------------------------------------- rendu d'un article
def expand_ctas(md_text, titre):
    wa_msg = "Bonjour %s 👋 J'ai lu votre article « %s » et j'aimerais un conseil." % (CFG['SITE'], titre)

    def rep(m):
        kind, cat, label = m.group(1), m.group(2), m.group(3).strip()
        if kind == 'boutique':
            href = 'catalogue.html#%s' % cat if cat else 'catalogue.html'
            return '\n<p class="cta-line"><a class="btn btn-dark" href="%s">%s →</a></p>\n' % (href, esc(label))
        return '\n<p class="cta-line"><a class="btn btn-wa" data-wa="%s" href="#">%s %s</a></p>\n' % (esc(wa_msg), CFG['WA_ICON'], esc(label))
    return re.sub(r'^\[\[(boutique|whatsapp)(?::([a-z0-9-]+))?\|(.+?)\]\]\s*$', rep, md_text, flags=re.M)


def faq_pairs(md_text):
    m = re.search(r'^##\s+Questions fréquentes\s*\n(.*?)(?=^##\s|\Z)', md_text, re.S | re.M)
    if not m:
        return []
    out = []
    for q, a in re.findall(r'^###\s+(.+?)\s*\n(.*?)(?=^###\s|\Z)', m.group(1), re.S | re.M):
        txt = re.sub(r'\[\[.*?\]\]', '', a)
        txt = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', txt)
        txt = re.sub(r'[*_`]', '', txt).strip()
        if txt:
            out.append((q.strip(), re.sub(r'\s+', ' ', txt)))
    return out


def render_body(a):
    md = markdown.Markdown(extensions=['tables', 'toc', 'sane_lists'],
                           extension_configs={'toc': {'toc_depth': '2-3', 'slugify': slugify_fr}})
    h = md.convert(expand_ctas(a['body'], a['titre']))
    h = h.replace('<table>', '<div class="table-wrap"><table>').replace('</table>', '</table></div>')
    toc = [t for t in md.toc_tokens if t['level'] == 2]
    return h, toc


def ld(obj):
    return '<script type="application/ld+json">%s</script>' % json.dumps(obj, ensure_ascii=False).replace('</', '<\\/')


def article_page(a, arts, layout):
    D = CFG['DOMAIN']
    body_html, toc = render_body(a)
    url = '%s/%s' % (D, a['url'])
    img = '%s/%s' % (D, cover(a))
    toc_html = ''.join('<li><a href="#%s">%s</a></li>' % (t['id'], esc(t['name'])) for t in toc)
    faq = faq_pairs(a['body'])
    related = [x for x in arts if x['slug'] != a['slug']]
    related.sort(key=lambda x: (x['categorie'] != a['categorie'], -x['date'].toordinal(), x['file']))
    rel_html = ''.join(card(x, i * .06) for i, x in enumerate(related[:3]))
    graph = [{
        '@context': 'https://schema.org', '@type': 'Article', 'headline': a['titre'], 'description': a['description'],
        'image': [img], 'datePublished': a['date'].isoformat(), 'dateModified': a['modif'].isoformat(), 'inLanguage': 'fr',
        'author': {'@type': 'Organization', 'name': CFG['SITE'], 'url': D + '/'},
        'publisher': {'@type': 'Organization', 'name': CFG['SITE'], 'logo': {'@type': 'ImageObject', 'url': D + '/assets/logo/makaho-shop-icone.png'}},
        'mainEntityOfPage': {'@type': 'WebPage', '@id': url}, **({'keywords': a['mots']} if a['mots'] else {})}]
    graph.append({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': D + '/'},
            {'@type': 'ListItem', 'position': 2, 'name': 'Conseils', 'item': D + '/conseils.html'},
            {'@type': 'ListItem', 'position': 3, 'name': a['titre'], 'item': url}]})
    if faq:
        graph.append({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
            {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': r}} for q, r in faq]})
    head_extra = '\n  '.join(ld(g) for g in graph)
    short = a['titre'] if len(a['titre']) <= 48 else a['titre'][:45].rsplit(' ', 1)[0] + '…'
    body = f'''<section class="section article-section"><div class="wrap article-wrap">
  <nav class="crumbs" aria-label="Fil d'Ariane"><a href="index.html">Accueil</a><span aria-hidden="true">›</span><a href="conseils.html">Conseils</a><span aria-hidden="true">›</span><span aria-current="page">{esc(short)}</span></nav>
  <article class="article">
    <header>
      <p class="eyebrow">{esc(a['categorie'])}</p>
      <h1>{esc(a['titre'])}</h1>
      <p class="meta">Publié le {fr_date(a['date'])}{(' · mis à jour le ' + fr_date(a['modif'])) if a['modif'] != a['date'] else ''} · {a['minutes']} min de lecture · Par l'équipe {esc(CFG['SITE'])}</p>
    </header>
    <img class="cover" src="{cover(a)}" alt="{esc(a['titre'])}" width="1200" height="630">
    <p class="lead">{esc(a['description'])}</p>
    {('<aside class="toc" aria-label="Sommaire"><strong>Dans cet article</strong><ol>' + toc_html + '</ol></aside>') if len(toc) > 2 else ''}
    <div class="prose">
{body_html}
    </div>
    <div class="share"><span>Cet article vous a plu ?</span> <a class="btn btn-wa btn-sm" data-share="{esc(a['titre'])}" href="#">{CFG['WA_ICON']} Partager sur WhatsApp</a></div>
  </article>
  <div class="cta-band reveal"><h2>Une question sur un parfum ?</h2><p>Écrivez-nous sur WhatsApp : on vous conseille et on vous répond rapidement.</p>
    <a class="btn btn-wa" data-wa href="#">{CFG['WA_ICON']} Discuter sur WhatsApp</a> <a class="btn btn-line-light" href="catalogue.html#parfums">Voir la boutique</a></div>
  {('<aside class="related"><h2>À lire aussi</h2><div class="arts">' + rel_html + '</div></aside>') if rel_html else ''}
</div></section>'''
    title = a['titre_seo'] or ('%s | %s' % (a['titre'], CFG['SITE']))
    return layout(a['url'], title, a['description'], body, og_image=cover(a), og_type='article', head_extra=head_extra, og_alt=a['titre'])


# ---------------------------------------------------------------- page « Conseils »
def index_page(arts, layout):
    D = CFG['DOMAIN']
    cards = ''.join(card(a, (i % 3) * .06) for i, a in enumerate(arts))
    graph = [{'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': 'Conseils & guides parfums', 'url': D + '/conseils.html',
              'inLanguage': 'fr', 'isPartOf': {'@type': 'WebSite', 'name': CFG['SITE'], 'url': D + '/'},
              'mainEntity': {'@type': 'ItemList', 'itemListElement': [
                  {'@type': 'ListItem', 'position': i + 1, 'url': '%s/%s' % (D, a['url']), 'name': a['titre']} for i, a in enumerate(arts)]}},
             {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
                 {'@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': D + '/'},
                 {'@type': 'ListItem', 'position': 2, 'name': 'Conseils', 'item': D + '/conseils.html'}]}]
    body = f'''<section class="page-hero"><div class="wrap"><p class="eyebrow">Conseils &amp; guides</p><h1 style="font-size:clamp(2.4rem,6vw,4rem)">Tout savoir sur les parfums</h1>
  <p class="lead">Différences entre parfum, eau de parfum et brume, notes de senteur, familles olfactives, astuces de tenue : nos guides pour choisir en confiance.</p></div></section>
<section class="section" style="padding-top:2.5rem"><div class="wrap">
  <div class="arts">{cards}</div>
  <div class="cta-band reveal" style="margin-top:4rem"><h2>Besoin d'un conseil personnalisé ?</h2><p>Dites-nous ce que vous aimez : on vous guide vers le bon parfum.</p>
    <a class="btn btn-wa" data-wa href="#">{CFG['WA_ICON']} Écrire sur WhatsApp</a></div>
</div></section>'''
    return layout('conseils.html', 'Conseils & guides parfums : choisir, porter, conserver | %s' % CFG['SITE'],
                  'Guides pour tout savoir sur les parfums : concentrations, notes de senteur, familles olfactives, tenue et conservation, déodorants et idées cadeaux.',
                  body, head_extra='\n  '.join(ld(g) for g in graph))


def render_pages(arts, layout):
    pages = {'conseils.html': index_page(arts, layout)}
    for a in arts:
        pages[a['url']] = article_page(a, arts, layout)
    return pages


def check_links(pages):
    """Signale les liens internes cassés (pages et ancres d'articles)."""
    ok = set(pages) | {f for f in os.listdir(CFG['OUT']) if f.endswith('.html')}
    bad = []
    for name, h in pages.items():
        for href in re.findall(r'href="(?!https?:)([^"#?:]+\.html)(?:#[^"]*)?"', h):
            if href not in ok:
                bad.append((name, href))
    return bad
