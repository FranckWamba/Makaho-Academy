#!/usr/bin/env python3
"""Génère les pages HTML de Makaho Shop (boutique/) : accueil, catalogue, 404, conseils et articles.

Usage : python3 tools/shop/build_shop.py      (nécessite : pip install markdown)
Voir tools/shop/LISEZMOI.txt pour ajouter un article.
"""
import datetime
import html
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import shop_articles as SA

OUT = os.path.normpath(os.path.join(HERE, '..', '..', 'boutique'))
DOMAIN='https://shop.makahogroup.com'
esc = lambda x: html.escape(str(x), quote=True)

# Google Tag Manager (conteneurs GTM-MPZ3WKWJ et GTM-TZPT9ZHX) : snippet officiel, le plus haut possible dans <head>
GTM_HEAD = r'''<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MPZ3WKWJ');</script>
<!-- End Google Tag Manager -->
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TZPT9ZHX');</script>
<!-- End Google Tag Manager -->'''
# … et le <noscript> juste après l'ouverture de <body>
GTM_BODY = r'''<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MPZ3WKWJ"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TZPT9ZHX"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->'''

# Pixel Meta (Facebook) : placé en dernier dans <head>, juste avant </head>, sur toutes les pages
META_PIXEL = r'''<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('consent', (function(){try{return localStorage.getItem('mb_consent')==='granted'?'grant':'revoke'}catch(e){return 'revoke'}})());
fbq('init', '1209246111662934');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=1209246111662934&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->'''
WA_ICON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5Zm-8.5 18.5a10 10 0 0 1-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A10 10 0 1 1 12 22Zm5.500-7.500c-.3-.2-1.800-.9-2-1-.3-.1-.5-.2-.7.2l-.9 1.100c-.2.200-.3.200-.6.100a8 8 0 0 1-4-3.500c-.3-.5.3-.5.9-1.500.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6a1.200 1.200 0 0 0-.9.400 3.800 3.800 0 0 0-1.200 2.800c0 1.700 1.200 3.300 1.400 3.500.2.200 2.400 3.700 5.800 5.100 2.100.9 2.900.9 4 .8.600-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.1-.3-.2-.6-.4Z"/></svg>'
MARK='<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#0D1527"/><path d="M32 12 50 30 32 52 14 30Z" fill="none" stroke="#FFB800" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 30h36M24 12l-5 18 13 22M40 12l5 18-13 22" fill="none" stroke="#C9A24B" stroke-width="2.2" stroke-linejoin="round"/></svg>'
BAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>'

SA.configure(DOMAIN=DOMAIN, OUT=OUT, WA_ICON=WA_ICON, SITE='Makaho Shop')
ARTICLES = SA.load_articles(os.path.join(HERE, 'articles'))
home_articles = SA.home_section(ARTICLES)
HOME_LD = '<script type="application/ld+json">\n' + __import__('json').dumps({'@context': 'https://schema.org', '@graph': [{'@type': 'Store', '@id': 'https://shop.makahogroup.com/#boutique', 'name': 'Makaho Shop', 'url': 'https://shop.makahogroup.com/', 'description': 'Boutique de parfums, déodorants, gels douche et montres basée à Yaoundé, avec livraison partout au Cameroun.', 'image': 'https://shop.makahogroup.com/assets/og-shop.jpg', 'logo': 'https://shop.makahogroup.com/assets/logo/makaho-shop-icone.png', 'telephone': '+237696673009', 'address': {'@type': 'PostalAddress', 'addressLocality': 'Yaoundé', 'addressRegion': 'Centre', 'addressCountry': 'CM'}, 'areaServed': {'@type': 'Country', 'name': 'Cameroun'}, 'currenciesAccepted': 'XAF', 'contactPoint': [{'@type': 'ContactPoint', 'contactType': 'customer service', 'telephone': '+237674172225', 'description': 'Commandes sur WhatsApp', 'availableLanguage': 'fr', 'areaServed': 'CM'}, {'@type': 'ContactPoint', 'contactType': 'sales', 'telephone': '+237696673009', 'description': 'Appels', 'availableLanguage': 'fr', 'areaServed': 'CM'}], 'parentOrganization': {'@type': 'Organization', 'name': 'Makaho Group'}}, {'@type': 'WebSite', '@id': 'https://shop.makahogroup.com/#site', 'url': 'https://shop.makahogroup.com/', 'name': 'Makaho Shop', 'inLanguage': 'fr', 'publisher': {'@id': 'https://shop.makahogroup.com/#boutique'}}]}, ensure_ascii=False, indent=2) + '\n  </script>'


def layout(fname,title,desc,body,robots='index,follow',canon=True,og_image='assets/og-shop.jpg',og_type='website',head_extra='',og_alt=''):
    og_h = 628 if og_image == 'assets/og-shop.jpg' else 630
    og_alt = og_alt or 'Makaho Shop : parfums, déodorants et montres, commande sur WhatsApp'
    nav=[('index.html','Accueil'),('catalogue.html','Boutique'),('conseils.html','Conseils'),('index.html#comment','Comment commander'),('index.html#faq','FAQ')]
    cur=' aria-current="page"'
    links=''.join('<a href="%s"%s>%s</a>' % (h, cur if h==fname else '', l) for h,l in nav)
    canon_tag=f'<link rel="canonical" href="{DOMAIN}/{"" if fname=="index.html" else fname}">\n  <meta property="og:url" content="{DOMAIN}/{"" if fname=="index.html" else fname}">' if canon else ''
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
{GTM_HEAD}
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{html.escape(title, quote=False)}</title>
  <meta name="description" content="{esc(desc)}">
  <meta name="robots" content="{robots}">
  <meta name="theme-color" content="#0D1527">
  {canon_tag}
  <meta property="og:type" content="{og_type}">
  <meta property="og:site_name" content="Makaho Shop">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:image" content="{DOMAIN}/{og_image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="{og_h}">
  <meta property="og:image:alt" content="{esc(og_alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{esc(title)}">
  <meta name="twitter:description" content="{esc(desc)}">
  <meta name="twitter:image" content="{DOMAIN}/{og_image}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Figtree:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
  {head_extra}
{META_PIXEL}
</head>
<body>
{GTM_BODY}
<a class="skip-link" href="#contenu">Aller au contenu</a>
<div class="topbar">🛍️ Commandez en 1 clic sur WhatsApp<span class="tb-extra"> · <a href="#" data-wa>{'+237 674 17 22 25'}</a> · 📞 <a href="tel:+237696673009">696 67 30 09</a></span></div>
<header class="site-header">
  <div class="wrap header-in">
    <a class="brand" href="index.html" aria-label="Makaho Shop — accueil">{MARK}<span class="brand-name">MAKAHO<small>SHOP</small></span></a>
    <nav class="nav" id="site-nav" aria-label="Navigation principale">{links}</nav>
    <a class="btn btn-wa btn-sm header-cta" data-wa href="#">{WA_ICON} Commander</a>
    <button class="cart-btn" type="button" data-open-cart aria-label="Ouvrir le panier">{BAG}<span class="cart-count" data-n="0">0</span></button>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </div>
</header>
<main id="contenu">
{body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div><a class="brand" href="index.html">{MARK}<span class="brand-name">MAKAHO<small>SHOP</small></span></a>
        <p style="margin-top:1rem;max-width:34ch">Parfums, déodorants, montres et bien plus, à Yaoundé et partout au Cameroun. Commandez simplement sur WhatsApp.</p></div>
      <div><h4>Boutique</h4><ul><li data-cat-link="bijoux"><a href="catalogue.html#bijoux">Bijoux</a></li><li data-cat-link="parfums"><a href="catalogue.html#parfums">Parfums</a></li><li data-cat-link="deodorants"><a href="catalogue.html#deodorants">Déodorants</a></li><li data-cat-link="douche"><a href="catalogue.html#douche">Douche &amp; soins</a></li><li data-cat-link="montres"><a href="catalogue.html#montres">Montres</a></li><li data-cat-link="accessoires"><a href="catalogue.html#accessoires">Accessoires</a></li></ul></div>
      <div><h4>Aide</h4><ul><li><a href="conseils.html">Conseils &amp; guides</a></li><li><a href="index.html#comment">Comment commander</a></li><li><a href="index.html#faq">Questions fréquentes</a></li><li><a data-wa href="#">Nous écrire sur WhatsApp</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><a data-wa href="#">💬 WhatsApp : +237 674 17 22 25</a></li><li><a href="tel:+237696673009">📞 Appels : +237 696 67 30 09</a></li><li>📍 Yaoundé · Livraison partout au Cameroun</li><li><a data-academy href="#">Makaho Academy ↗</a></li><li><span><a data-social="TikTok" href="#">TikTok</a></span></li><li><span><a data-social="Instagram" href="#">Instagram</a></span></li><li><span><a data-social="Facebook" href="#">Facebook</a></span></li></ul></div>
    </div>
    <div class="footer-bottom"><span>© <span data-year>2026</span> Makaho Shop — un site Makaho Group. Tous droits réservés.</span><span><a href="mentions-legales.html">Mentions légales &amp; confidentialité</a> · <button type="button" class="linklike" data-open-consent>Gérer mes cookies</button></span></div>
  </div>
</footer>

<div class="consent" id="consent" role="region" aria-label="Cookies et confidentialité" hidden>
  <p><strong>Votre confidentialité.</strong> Avec votre accord, nous utilisons le pixel Meta (Facebook) pour mesurer l'efficacité de nos publicités. Rien n'est envoyé sans votre accord. <a href="mentions-legales.html#confidentialite">En savoir plus</a></p>
  <div class="consent-actions"><button type="button" class="btn btn-line btn-sm" data-consent="denied">Refuser</button><button type="button" class="btn btn-wa btn-sm" data-consent="granted">Accepter</button></div>
</div>

<div class="wa-float"><a class="btn btn-call" href="tel:+237696673009" aria-label="Appeler le 696 67 30 09">📞</a><a class="btn btn-wa" data-wa href="#">{WA_ICON} Commander sur WhatsApp</a></div>

<dialog id="cart" class="cart-drawer" aria-labelledby="cart-title">
  <div class="drawer-head"><h2 id="cart-title">Mon panier</h2><button type="button" class="x" id="cart-close" aria-label="Fermer le panier">×</button></div>
  <div class="cart-items" id="cart-items"></div>
  <div class="drawer-foot" id="cart-foot" hidden>
    <div class="total"><span>Total</span><span id="cart-total">0 FCFA</span></div>
    <input class="field" id="cart-name" placeholder="Votre nom (facultatif)" autocomplete="name">
    <input class="field" id="cart-city" placeholder="Ville / quartier de livraison" autocomplete="address-level2">
    <button type="button" class="btn btn-wa btn-block" id="cart-order">{WA_ICON} Commander sur WhatsApp</button>
    <p class="hint">Votre commande s'ouvre dans WhatsApp, prête à envoyer. Livraison et paiement confirmés avec vous.</p>
  </div>
</dialog>
<dialog id="quick" class="quick" aria-label="Fiche produit"><div class="q-media" id="quick-media"></div><div class="q-body" id="quick-body"></div></dialog>
<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script src="products.js"></script>
<script src="main.js"></script>
</body>
</html>
'''

def faq(q,a): return f'<details><summary>{q}</summary><p>{a}</p></details>'

index_body=f'''
<section class="hero">
  <div class="wrap hero-in">
    <div>
      <p class="eyebrow">Boutique de parfums · Yaoundé</p>
      <h1>Votre style, <em>livré chez vous.</em></h1>
      <p class="lead">Parfums, déodorants, montres et bien d'autres articles sélectionnés à Yaoundé et livrés partout au Cameroun, Douala compris. Choisissez, cliquez, et finalisez votre commande directement sur WhatsApp.</p>
      <div class="hero-actions">
        <a class="btn btn-wa" data-wa href="#">{WA_ICON} Commander sur WhatsApp</a>
        <a class="btn btn-line-light" href="catalogue.html">Voir la boutique →</a>
      </div>
      <ul class="hero-points"><li>Commande en 1 minute</li><li>Réponse rapide</li><li>Livraison confirmée avec vous</li></ul>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="orb"></div>
      <div class="hero-card" id="hc1"></div><div class="hero-card" id="hc2"></div><div class="hero-card" id="hc3"></div>
    </div>
  </div>
</section>

<section class="section"><div class="wrap">
  <div class="section-head center reveal"><p class="eyebrow">Nos univers</p><h2>Tout pour sublimer votre look</h2></div>
  <div class="cat-grid" id="home-cats"></div>
</div></section>

<section class="section" style="background:var(--sand)"><div class="wrap">
  <div class="section-head reveal" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:1rem">
    <div><p class="eyebrow">Sélection du moment</p><h2>Les coups de cœur</h2></div>
    <a class="btn btn-dark btn-sm" href="catalogue.html">Toute la boutique →</a>
  </div>
  <div class="grid" id="home-products"></div>
  <noscript><p>Activez JavaScript pour voir les produits, ou <a href="https://wa.me/237674172225">écrivez-nous sur WhatsApp</a>.</p></noscript>
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head center reveal"><p class="eyebrow">Pourquoi nous choisir</p><h2>Simple, rapide, de confiance</h2></div>
  <div class="perks">
    <div class="perk reveal"><div class="ic">✨</div><h3>Sélection soignée</h3><p>Des articles choisis pour leur style, leur qualité et leur prix juste.</p></div>
    <div class="perk reveal" style="--d:.08s"><div class="ic">💬</div><h3>Service sur WhatsApp</h3><p>Conseils, photos, disponibilité : on vous répond directement, sans compte à créer.</p></div>
    <div class="perk reveal" style="--d:.16s"><div class="ic">🚚</div><h3>Livraison organisée</h3><p>Livraison partout au Cameroun, depuis Yaoundé. Lieu et frais confirmés avec vous avant l'envoi.</p></div>
    <div class="perk reveal" style="--d:.24s"><div class="ic">🎁</div><h3>Idées cadeaux</h3><p>Coffrets et duos prêts à offrir pour toutes les occasions.</p></div>
  </div>
</div></section>

<section class="section dark" id="comment"><div class="wrap">
  <div class="section-head center reveal"><p class="eyebrow">Comment commander</p><h2>3 étapes, 1 minute</h2></div>
  <div class="steps">
    <div class="step reveal"><h3>Choisissez</h3><p>Parcourez la boutique et ajoutez vos articles au panier, ou cliquez directement sur « Commander ».</p></div>
    <div class="step reveal" style="--d:.1s"><h3>Envoyez sur WhatsApp</h3><p>Votre commande s'ouvre dans WhatsApp, déjà rédigée. Vous n'avez qu'à appuyer sur envoyer.</p></div>
    <div class="step reveal" style="--d:.2s"><h3>Confirmez &amp; recevez</h3><p>Nous confirmons la disponibilité, la livraison et le paiement avec vous, puis on vous livre.</p></div>
  </div>
</div></section>

{home_articles}<section class="section faq" id="faq"><div class="wrap" style="max-width:800px">
  <div class="section-head center reveal"><p class="eyebrow">Questions fréquentes</p><h2>On vous répond</h2></div>
  {faq("Comment passer commande ?","Ajoutez vos articles au panier puis cliquez sur « Commander sur WhatsApp » : votre message est prêt, il suffit de l'envoyer. Vous pouvez aussi commander un seul produit depuis sa fiche.")}
  {faq("Comment payer ?","Le mode de paiement est confirmé avec vous sur WhatsApp au moment de la commande. Aucun paiement n'est demandé sur le site.")}
  {faq("Livrez-vous à Douala et dans tout le Cameroun ?","Oui. Nous sommes basés à Yaoundé et livrons partout au Cameroun, y compris à Douala. Indiquez votre ville ou quartier dans le panier ou le message : nous vous confirmons les modalités et les frais avant tout envoi.")}
  {faq("Les produits sont-ils disponibles ?","La disponibilité est vérifiée au moment de votre commande. Si un article manque, nous vous proposons une alternative.")}
  {faq("Puis-je demander des photos ou un conseil ?","Oui, c'est tout l'intérêt de WhatsApp : écrivez-nous au +237 674 17 22 25, nous vous envoyons des photos supplémentaires et vous aidons à choisir. Vous préférez parler ? Appelez-nous au 696 67 30 09.")}
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="cta-band reveal"><h2>Un coup de cœur ? Écrivez-nous.</h2><p>Dites-nous ce que vous cherchez, nous vous répondons rapidement sur WhatsApp.</p>
  <a class="btn btn-wa" data-wa href="#">{WA_ICON} Discuter sur WhatsApp</a> <a class="btn btn-line-light" href="tel:+237696673009">📞 Appeler le 696 67 30 09</a></div>
</div></section>
'''

cat_body=f'''
<section class="page-hero"><div class="wrap"><p class="eyebrow">La boutique</p><h1 style="font-size:clamp(2.4rem,6vw,4rem)">Tous nos produits</h1><p class="lead">Filtrez par univers, triez par prix, et commandez en un clic sur WhatsApp. Livraison partout au Cameroun depuis Yaoundé.</p></div></section>
<div class="toolbar"><div class="wrap toolbar-in">
  <div class="chips" id="chips" role="group" aria-label="Catégories"></div>
  <div class="tools">
    <label class="sr-only" for="search">Rechercher</label><input class="field" id="search" type="search" placeholder="🔎 Rechercher…" style="width:190px">
    <span class="tool-brand"><label class="sr-only" for="brand">Marque</label><select class="field" id="brand"><option value="all">Toutes les marques</option></select></span>
    <label class="sr-only" for="price">Prix</label><select class="field" id="price"><option value="all">Tous les prix</option><option value="0-5000">Jusqu'à 5 000 FCFA</option><option value="5000-10000">5 000 – 10 000 FCFA</option><option value="10000-25000">10 000 – 25 000 FCFA</option><option value="25000-">Plus de 25 000 FCFA</option></select>
    <label class="sr-only" for="sort">Trier</label><select class="field" id="sort"><option value="def">Pertinence</option><option value="asc">Prix croissant</option><option value="desc">Prix décroissant</option></select>
    <span class="count" id="count" aria-live="polite"></span>
  </div>
</div></div>
<section class="section" style="padding-top:2rem"><div class="wrap">
  <div class="grid" id="catalogue"></div>
  <div class="empty" id="empty" hidden><p style="font-size:3rem;margin:0">🔍</p><h3>Aucun produit trouvé</h3><p>Essayez un autre mot-clé, ou demandez-nous directement : nous avons peut-être l'article en stock.</p>
    <p><button type="button" class="btn btn-dark btn-sm" id="reset">Tout afficher</button> <a class="btn btn-wa btn-sm" data-wa="Bonjour 👋 Je cherche un article qui n'est pas dans la boutique. Pouvez-vous m'aider ?" href="#">{WA_ICON} Demander sur WhatsApp</a></p></div>
  <noscript><p>Activez JavaScript pour voir les produits, ou <a href="https://wa.me/237674172225">écrivez-nous sur WhatsApp</a>.</p></noscript>
  <div class="cta-band reveal" style="margin-top:4rem"><h2>Vous ne trouvez pas votre bonheur ?</h2><p>Demandez-nous : nous pouvons rechercher l'article de votre choix.</p><a class="btn btn-wa" data-wa href="#">{WA_ICON} Écrire sur WhatsApp</a> <a class="btn btn-line-light" href="tel:+237696673009">📞 Appeler le 696 67 30 09</a></div>
</div></section>
'''

nf_body=f'''<section class="section"><div class="wrap" style="text-align:center;max-width:640px"><p style="font-size:4rem;margin:0">🛍️</p><h1 style="font-size:3rem">Page introuvable</h1><p class="lead" style="margin-inline:auto">Cette page n'existe pas ou a été déplacée.</p><p><a class="btn btn-dark" href="index.html">Retour à l'accueil</a> <a class="btn btn-wa" data-wa href="#">{WA_ICON} WhatsApp</a></p></div></section>'''


LEGAL_DATE = SA.fr_date(datetime.date.today())
legal_body = f'''<section class="section"><div class="wrap article-wrap">
  <nav class="crumbs" aria-label="Fil d'Ariane"><a href="index.html">Accueil</a><span aria-hidden="true">›</span><span aria-current="page">Mentions légales et confidentialité</span></nav>
  <p class="eyebrow">Informations légales</p>
  <h1 style="font-size:clamp(2.2rem,5.5vw,3.4rem)">Mentions légales et confidentialité</h1>
  <p class="meta">Dernière mise à jour : {LEGAL_DATE}</p>
  <div class="prose">

<h2 id="editeur">Éditeur du site</h2>
<p><strong>Makaho Shop</strong>, boutique en ligne du groupe Makaho, éditée par <mark>[dénomination et forme juridique à compléter]</mark>. RCCM : <mark>[numéro]</mark> · NIU : <mark>[numéro]</mark>. Siège : <mark>[adresse à compléter]</mark>, Cameroun.</p>
<p>Appels : <a href="tel:+237696673009">696 67 30 09</a> · WhatsApp : <a data-wa href="#">674 17 22 25</a>. Directeur de la publication : Franck Wamba.</p>

<h2 id="hebergement">Hébergement</h2>
<p>o2switch, Chemin des Pardiaux, 63000 Clermont-Ferrand, France.</p>

<h2 id="commandes">Commandes et prix</h2>
<p>Le site ne comporte ni compte client ni paiement en ligne. En cliquant sur « Commander », vous ouvrez WhatsApp avec un message déjà rédigé que vous envoyez vous-même. La disponibilité, la livraison et le mode de paiement sont confirmés avec vous sur WhatsApp avant toute commande ferme. Les prix sont indiqués en francs CFA (FCFA) et peuvent évoluer. Les photos sont données à titre indicatif.</p>

<h2 id="confidentialite">Confidentialité et données personnelles</h2>
<h3>Ce que nous collectons</h3>
<ul>
<li><strong>Vos messages WhatsApp</strong> : ce que vous nous écrivez (nom, numéro, ville ou quartier de livraison, produits choisis). Nous les utilisons uniquement pour répondre à votre demande et traiter votre commande.</li>
<li><strong>Votre panier</strong> : il est enregistré uniquement sur votre appareil (stockage du navigateur). Il ne nous est pas transmis tant que vous n'envoyez pas votre commande sur WhatsApp.</li>
<li><strong>Données de navigation (pixel Meta)</strong> : uniquement si vous les acceptez, voir ci-dessous.</li>
</ul>
<p>Nous ne vendons ni ne cédons vos informations à des tiers.</p>

<h3>Le pixel Meta (Facebook)</h3>
<p>Avec votre accord, nous utilisons le pixel de Meta pour mesurer l'efficacité de nos publicités et les montrer aux personnes susceptibles d'être intéressées. Il enregistre les pages que vous consultez, les produits que vous regardez, les ajouts au panier, les recherches effectuées sur la boutique, ainsi que vos clics sur « Commander », sur WhatsApp et sur le numéro d'appel. Il utilise des identifiants (cookies <code>_fbp</code> et <code>_fbc</code>), votre adresse IP et des informations techniques sur votre appareil. Ces données sont transmises à Meta Platforms Ireland Limited et Meta Platforms, Inc. La base légale est <strong>votre consentement</strong>, que vous pouvez retirer à tout moment. Sans votre accord, le pixel n'envoie rien.</p>

<h3 id="cookies">Votre choix</h3>
<p>Choix actuel : <strong id="consent-status">Aucun choix enregistré</strong></p>
<p class="cta-line"><button type="button" class="btn btn-wa btn-sm" data-consent="granted">J'accepte le suivi</button> <button type="button" class="btn btn-line btn-sm" data-consent="denied">Je refuse le suivi</button></p>

<h3>Cookies et stockage utilisés</h3>
<div class="table-wrap"><table>
<thead><tr><th>Nom</th><th>Rôle</th><th>Durée</th><th>Origine</th></tr></thead>
<tbody>
<tr><td><code>mb_cart</code></td><td>Contenu de votre panier</td><td>Jusqu'à effacement</td><td>Ce site (sur votre appareil)</td></tr>
<tr><td><code>mb_consent</code></td><td>Mémorise votre choix sur le suivi</td><td>Jusqu'à effacement</td><td>Ce site (sur votre appareil)</td></tr>
<tr><td><code>_fbp</code>, <code>_fbc</code></td><td>Mesure publicitaire Meta</td><td>Jusqu'à 90 jours</td><td>Meta, seulement si vous acceptez</td></tr>
</tbody></table></div>
<p>Le site charge aussi ses polices depuis Google Fonts : votre adresse IP est alors transmise à Google pour servir ces fichiers.</p>

<h3>Vos droits</h3>
<p>Vous pouvez demander l'accès à vos données, leur correction, leur suppression, vous opposer à leur traitement ou retirer votre consentement, en nous écrivant sur WhatsApp ou en nous appelant (coordonnées ci-dessus). Nous nous efforçons de respecter la réglementation applicable au Cameroun en matière de protection des données personnelles et, pour les visiteurs résidant dans l'Union européenne, le RGPD. Vous pouvez aussi saisir l'autorité de protection des données de votre pays.</p>

<h2 id="propriete">Propriété intellectuelle et marques</h2>
<p>Le nom Makaho Shop, le logo, les textes et les guides du site sont la propriété de leur éditeur ; toute reproduction sans autorisation est interdite. Les noms de marques et de produits cités appartiennent à leurs propriétaires respectifs et ne sont utilisés que pour désigner les articles proposés à la vente. Makaho Shop n'est affilié à aucune de ces marques.</p>

<h2 id="responsabilite">Responsabilité</h2>
<p>Les informations des articles de conseils sont données à titre indicatif et ne remplacent pas l'avis d'un professionnel de santé. En cas d'irritation ou d'allergie, arrêtez l'utilisation du produit et consultez un professionnel.</p>

  </div>
</div></section>'''

pages={
 'index.html':layout('index.html','Parfums, déodorants & montres à Yaoundé | Makaho Shop','Makaho Shop, boutique de parfums à Yaoundé : parfums, déodorants et montres, prix en FCFA. Livraison partout au Cameroun, Douala compris. Commande sur WhatsApp.',index_body,head_extra=HOME_LD),
 'catalogue.html':layout('catalogue.html','Parfums, déodorants et montres en ligne, prix en FCFA | Makaho Shop','Tous les produits Makaho Shop avec leurs prix en FCFA : parfums, déodorants, gels douche et montres. Expédiés depuis Yaoundé, livrés partout au Cameroun.',cat_body),
 'mentions-legales.html':layout('mentions-legales.html','Mentions légales et confidentialité | Makaho Shop','Mentions légales, politique de confidentialité et gestion des cookies de la boutique Makaho Shop.',legal_body),
 '404.html':layout('404.html','Page introuvable — Makaho Shop','Page introuvable.',nf_body,robots='noindex',canon=False),
}
pages.update(SA.render_pages(ARTICLES, layout))
bad = SA.check_links(pages)
for n, h in bad:
    print('  ⚠ lien cassé dans', n, '->', h)
for n,c in pages.items(): open(os.path.join(OUT,n),'w',encoding='utf-8').write(c)
# hero cards filled by JS -> simpler: static placeholders replaced in main.js
open(os.path.join(OUT,'robots.txt'),'w').write(f'User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n')
today = datetime.date.today().isoformat()
urls = [('', today), ('catalogue.html', today), ('mentions-legales.html', today), ('conseils.html', max([a['modif'] for a in ARTICLES] + [datetime.date.today()]).isoformat() if ARTICLES else today)]
urls += [(a['url'], a['modif'].isoformat()) for a in ARTICLES]
open(os.path.join(OUT,'sitemap.xml'),'w',encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join('  <url><loc>%s/%s</loc><lastmod>%s</lastmod></url>\n' % (DOMAIN, u, d) for u, d in urls) + '</urlset>\n')
print('ok :', len(pages), 'pages,', len(ARTICLES), 'articles')
