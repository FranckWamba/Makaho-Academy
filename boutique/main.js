/* ==========================================================
   MAKAHO SHOP — main.js
   Modifiez le bloc CONFIG ci-dessous ; les produits sont dans products.js
   ========================================================== */
const CONFIG = {
  whatsapp: "237674172225",          // WhatsApp de commande (sans + ni espaces)
  whatsappDisplay: "+237 674 17 22 25",
  phone: "+237696673009",            // Numéro pour les appels
  phoneDisplay: "696 67 30 09",
  boutique: "Makaho Shop",           // Nom affiché dans les messages WhatsApp
  academyUrl: "https://academy.makahogroup.com",
  reseaux: { TikTok: "#", Facebook: "#", Instagram: "#" } // Remplacez "#" par vos liens
};

const fcfa = (n) => n.toLocaleString("fr-FR").replace(/ | /g, " ") + " FCFA";
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 12 24c6.600 0 12-5.400 12-12 0-3.200-1.200-6.200-3.500-8.500Zm-8.500 18.500a10 10 0 0 1-5.100-1.400l-.4-.2-3.700 1 1-3.600-.2-.4A10 10 0 1 1 12 22Zm5.500-7.500c-.3-.2-1.800-.9-2-1-.3-.1-.5-.2-.7.2l-.9 1.100c-.2.200-.3.200-.6.100a8 8 0 0 1-4-3.500c-.3-.5.3-.5.9-1.500.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6a1.200 1.200 0 0 0-.9.400 3.800 3.800 0 0 0-1.200 2.800c0 1.700 1.200 3.300 1.400 3.500.2.200 2.400 3.700 5.800 5.100 2.100.9 2.900.9 4 .8.600-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.1-.3-.2-.6-.4Z"/></svg>';

/* ---------- Suivi Meta (pixel) : rien n'est envoyé tant que le visiteur n'a pas accepté ---------- */
const CONSENT_KEY = "mb_consent";
const getConsent = () => { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } };
const track = (name, data) => { try { if (window.fbq) window.fbq("track", name, data || {}); } catch (e) { /* pixel bloqué */ } };
const prodData = (p, prix) => ({ content_ids: [p.id], content_name: p.nom, content_type: "product", content_category: catName(p.cat), value: prix === undefined ? p.prix : prix, currency: "XAF" });

/* ---------- Visuels de remplacement (SVG) tant qu'il n'y a pas de photo ---------- */
function art(type, hue = 38, metal = "gold") {
  const bg = `hsl(${hue} 45% 91%)`, bg2 = `hsl(${hue} 50% 82%)`;
  const g = metal === "silver" ? ["#cfd5df", "#8b94a6", "#f4f6fa"] : ["#e8c56a", "#b08a2e", "#fff1bf"];
  const [m, md, ml] = g;
  const dark = "#0D1527";
  const shapes = {
    ring: `<circle cx="100" cy="124" r="40" fill="none" stroke="${m}" stroke-width="11"/><circle cx="100" cy="124" r="40" fill="none" stroke="${ml}" stroke-width="2" stroke-dasharray="40 210" transform="rotate(-70 100 124)"/><polygon points="100,58 118,76 100,98 82,76" fill="#e9f6ff" stroke="${md}" stroke-width="3"/><polygon points="100,58 118,76 82,76" fill="#fff"/><path d="M82 76h36" stroke="${md}" stroke-width="1.5"/>`,
    necklace: `<path d="M38 46C46 120 154 120 162 46" fill="none" stroke="${m}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 7"/><path d="M38 46C46 120 154 120 162 46" fill="none" stroke="${md}" stroke-width="1.5"/><circle cx="100" cy="124" r="17" fill="${m}" stroke="${md}" stroke-width="3"/><circle cx="100" cy="124" r="8" fill="#fff"/><circle cx="100" cy="124" r="8" fill="${ml}" opacity=".6"/>`,
    bracelet: `<ellipse cx="100" cy="112" rx="56" ry="46" fill="none" stroke="${m}" stroke-width="16"/><ellipse cx="100" cy="112" rx="56" ry="46" fill="none" stroke="${ml}" stroke-width="3" stroke-dasharray="30 160" transform="rotate(-30 100 112)"/><ellipse cx="100" cy="112" rx="56" ry="46" fill="none" stroke="${md}" stroke-width="1.5" stroke-dasharray="3 9"/>`,
    earrings: `<path d="M70 42v18" stroke="${md}" stroke-width="3"/><circle cx="70" cy="100" r="36" fill="none" stroke="${m}" stroke-width="9"/><path d="M130 42v18" stroke="${md}" stroke-width="3"/><circle cx="130" cy="100" r="36" fill="none" stroke="${m}" stroke-width="9"/><circle cx="52" cy="82" r="3" fill="${ml}"/><circle cx="112" cy="82" r="3" fill="${ml}"/>`,
    perfume: `<rect x="86" y="30" width="28" height="26" rx="5" fill="${m}" stroke="${md}" stroke-width="2"/><rect x="94" y="56" width="12" height="14" fill="${md}"/><rect x="58" y="70" width="84" height="100" rx="16" fill="hsl(${hue} 55% 55% / .85)" stroke="${md}" stroke-width="2.5"/><rect x="58" y="70" width="30" height="100" rx="14" fill="#fff" opacity=".22"/><rect x="76" y="104" width="48" height="36" rx="4" fill="#fff" opacity=".9"/><path d="M84 116h32M84 126h22" stroke="${md}" stroke-width="2.5" stroke-linecap="round"/>`,
    deodorant: `<rect x="80" y="30" width="40" height="42" rx="8" fill="${dark}"/><rect x="80" y="30" width="14" height="42" rx="6" fill="#fff" opacity=".18"/><rect x="68" y="68" width="64" height="106" rx="14" fill="${m}" stroke="${md}" stroke-width="2.5"/><rect x="68" y="68" width="22" height="106" rx="12" fill="#fff" opacity=".35"/><rect x="82" y="100" width="42" height="40" rx="5" fill="hsl(${hue} 55% 45%)"/><path d="M90 114h26M90 124h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    watch: `<rect x="82" y="14" width="36" height="172" rx="14" fill="${dark}"/><rect x="82" y="14" width="12" height="172" rx="8" fill="#fff" opacity=".12"/><circle cx="100" cy="100" r="46" fill="${m}" stroke="${md}" stroke-width="3"/><circle cx="100" cy="100" r="37" fill="${dark}"/><g stroke="${ml}" stroke-width="2.5" stroke-linecap="round"><path d="M100 70v6M100 124v6M70 100h6M124 100h6"/></g><path d="M100 100V80M100 100l15 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="100" r="3.500" fill="${m}"/><rect x="146" y="94" width="8" height="12" rx="2" fill="${md}"/>`,
    sunglasses: `<path d="M26 82h148" stroke="${dark}" stroke-width="7" stroke-linecap="round"/><rect x="30" y="80" width="62" height="48" rx="20" fill="${dark}"/><rect x="108" y="80" width="62" height="48" rx="20" fill="${dark}"/><path d="M92 92q8-8 16 0" fill="none" stroke="${m}" stroke-width="5" stroke-linecap="round"/><path d="M42 92q6-6 14-5" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".4" fill="none"/><path d="M120 92q6-6 14-5" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".4" fill="none"/>`,
    bag: `<path d="M70 82V66a30 30 0 0 1 60 0v16" fill="none" stroke="${md}" stroke-width="8" stroke-linecap="round"/><path d="M38 84h124l10 86a8 8 0 0 1-8 9H36a8 8 0 0 1-8-9z" fill="hsl(${hue} 40% 32%)" stroke="${dark}" stroke-width="2"/><path d="M38 84h124l4 34H34z" fill="#fff" opacity=".1"/><rect x="88" y="106" width="24" height="18" rx="4" fill="${m}" stroke="${md}" stroke-width="2"/>`,
    belt: `<path d="M10 100h180" stroke="hsl(${hue} 45% 28%)" stroke-width="26" stroke-linecap="round"/><path d="M10 100h180" stroke="#fff" stroke-width="2" stroke-dasharray="6 8" opacity=".25"/><rect x="78" y="70" width="44" height="60" rx="8" fill="none" stroke="${m}" stroke-width="9"/><rect x="95" y="94" width="30" height="12" rx="3" fill="${md}"/>`
  };
  return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="200" height="200" fill="${bg}"/><circle cx="100" cy="100" r="82" fill="${bg2}" opacity=".7"/><circle cx="160" cy="40" r="24" fill="#fff" opacity=".3"/>${shapes[type] || shapes.ring}</svg>`;
}
const photos = (p) => p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
/* Photos : charge la version .webp (2 fois plus légère) si elle existe à côté du .jpg, sinon revient au .jpg */
const webp = (src) => src.replace(/\.(jpe?g|png)$/i, ".webp");
const img = (src, alt) => webp(src) === src
  ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`
  : `<img src="${esc(webp(src))}" data-fallback="${esc(src)}" onerror="this.onerror=null;this.src=this.dataset.fallback" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const visual = (p) => photos(p).length ? img(photos(p)[0], p.nom) : art(p.type, p.hue, p.metal);
/* Groupes d'options : accepte l'ancien format (objet) ou une liste de groupes ; une valeur peut être "texte" ou { v, prix } */
const groups = (p) => (!p.options ? [] : (Array.isArray(p.options) ? p.options : [p.options]).map((g) => ({ label: g.label, valeurs: g.valeurs.map((x) => (typeof x === "string" ? { v: x } : x)) })));
const hasVariants = (p) => groups(p).some((g) => g.valeurs.some((x) => x.prix));
const priceHtml = (p, prix) => `${hasVariants(p) && prix === undefined ? '<small class="from">Dès </small>' : ""}${fcfa(prix === undefined ? p.prix : prix)}${p.ancien ? `<s>${fcfa(p.ancien)}</s>` : ""}`;
/* Catégories qui ont au moins un produit (les autres sont masquées partout) */
const activeCats = () => CATEGORIES.filter((c) => PRODUCTS.some((p) => p.cat === c.id));
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).nom || id;

/* ---------- Messages WhatsApp ---------- */
const msgProduct = (p, opt, prix) => `Bonjour ${CONFIG.boutique} 👋\nJe souhaite commander :\n• ${p.nom}${opt ? " (" + opt + ")" : ""} — ${fcfa(prix === undefined ? p.prix : prix)}\n\nMerci de me confirmer la disponibilité et la livraison.`;
const msgGeneral = `Bonjour ${CONFIG.boutique} 👋\nJe voudrais passer commande / avoir des conseils. Pouvez-vous m'aider ?`;

/* Liens WhatsApp génériques : <a data-wa="message"> ou <a data-wa> */
function initWaLinks() {
  $$("[data-wa]").forEach((a) => {
    const text = a.dataset.wa || msgGeneral;
    a.href = waLink(text); a.target = "_blank"; a.rel = "noopener";
  });
}

/* ---------- Panier (localStorage) ---------- */
const Cart = {
  items: [],
  load() { try { this.items = JSON.parse(localStorage.getItem("mb_cart") || "[]").filter((i) => PRODUCTS.some((p) => p.id === i.id)); } catch (e) { this.items = []; } },
  save() { try { localStorage.setItem("mb_cart", JSON.stringify(this.items)); } catch (e) { /* stockage indisponible */ } },
  add(id, opt, prix) {
    track("AddToCart", prodData(PRODUCTS.find((p) => p.id === id), prix));
    const it = this.items.find((i) => i.id === id && i.opt === (opt || ""));
    if (it) it.qty += 1; else this.items.push({ id, opt: opt || "", qty: 1, prix: prix === undefined ? PRODUCTS.find((p) => p.id === id).prix : prix });
    this.save(); render();
  },
  change(idx, d) { const it = this.items[idx]; if (!it) return; it.qty += d; if (it.qty <= 0) this.items.splice(idx, 1); this.save(); render(); },
  remove(idx) { this.items.splice(idx, 1); this.save(); render(); },
  count() { return this.items.reduce((n, i) => n + i.qty, 0); },
  unit(i) { return i.prix === undefined ? PRODUCTS.find((p) => p.id === i.id).prix : i.prix; },
  total() { return this.items.reduce((s, i) => s + i.qty * this.unit(i), 0); }
};

function toast(text) {
  const t = $("#toast"); if (!t) return;
  t.textContent = text; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}

function render() {
  $$(".cart-count").forEach((c) => { c.textContent = Cart.count(); c.dataset.n = Cart.count(); });
  const box = $("#cart-items"); if (!box) return;
  const foot = $("#cart-foot");
  if (!Cart.items.length) {
    box.innerHTML = '<div class="cart-empty"><p style="font-size:2.4rem;margin:0">🛍️</p><p>Votre panier est vide.</p><a class="btn btn-dark btn-sm" href="catalogue.html">Voir la boutique</a></div>';
    foot.hidden = true; return;
  }
  foot.hidden = false;
  box.innerHTML = Cart.items.map((it, i) => {
    const p = PRODUCTS.find((x) => x.id === it.id);
    return `<div class="ci"><div class="ci-media">${visual(p)}</div><div><b>${esc(p.nom)}</b>${it.opt ? `<small>${esc(it.opt)}</small><br>` : ""}<small>${fcfa(Cart.unit(it))}</small>
      <div class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="Moins">−</button><span aria-live="polite">${it.qty}</span><button type="button" data-q="${i}" data-d="1" aria-label="Plus">+</button></div></div>
      <button type="button" class="ci-rm" data-rm="${i}">Retirer</button></div>`;
  }).join("");
  $("#cart-total").textContent = fcfa(Cart.total());
}

function cartMessage() {
  const lines = Cart.items.map((it) => { const p = PRODUCTS.find((x) => x.id === it.id); return `• ${it.qty} × ${p.nom}${it.opt ? " (" + it.opt + ")" : ""} — ${fcfa(Cart.unit(it) * it.qty)}`; });
  const nom = ($("#cart-name") || {}).value || "", lieu = ($("#cart-city") || {}).value || "";
  let t = `Bonjour ${CONFIG.boutique} 👋\nJe souhaite passer commande :\n\n${lines.join("\n")}\n\nTotal : ${fcfa(Cart.total())}`;
  if (nom.trim()) t += `\n\n👤 Nom : ${nom.trim()}`;
  if (lieu.trim()) t += `\n📍 Livraison : ${lieu.trim()}`;
  return t + "\n\nMerci de me confirmer la disponibilité, les frais de livraison et le mode de paiement.";
}

function initCart() {
  Cart.load(); render();
  const dlg = $("#cart"); if (!dlg) return;
  const open = () => { dlg.showModal(); };
  $$("[data-open-cart]").forEach((b) => b.addEventListener("click", open));
  $("#cart-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("click", (e) => {
    const q = e.target.closest("[data-q]"), r = e.target.closest("[data-rm]");
    if (q) Cart.change(+q.dataset.q, +q.dataset.d);
    if (r) Cart.remove(+r.dataset.rm);
  });
  $("#cart-order").addEventListener("click", () => {
    const d = { content_ids: Cart.items.map((i) => i.id), contents: Cart.items.map((i) => ({ id: i.id, quantity: i.qty })), content_type: "product", num_items: Cart.count(), value: Cart.total(), currency: "XAF" };
    track("InitiateCheckout", d); track("Lead", { ...d, content_name: "Commande du panier" });
    window.open(waLink(cartMessage()), "_blank", "noopener");
  });
  Cart.open = open;
}

/* ---------- Cartes produit & fiche rapide ---------- */
function card(p) {
  const badge = p.ancien ? '<span class="p-badge promo">Promo</span>' : (p.badge ? `<span class="p-badge">${esc(p.badge)}</span>` : "");
  return `<article class="product reveal" data-cat="${p.cat}" data-name="${esc(norm(p.nom + " " + p.desc + " " + catName(p.cat) + " " + (p.marque || "")))}" data-brand="${esc(p.marque || "Autres")}" data-price="${p.prix}">
    <button type="button" class="p-media" data-view="${p.id}" aria-label="Voir ${esc(p.nom)}">${visual(p)}${badge}</button>
    <div class="p-body"><span class="p-cat">${esc(catName(p.cat))}</span>
      <h3 class="p-name"><button type="button" data-view="${p.id}">${esc(p.nom)}</button></h3>
      <div class="p-price">${priceHtml(p)}</div>
      <div class="p-actions"><a class="btn btn-wa" data-wa-product="${p.id}" href="#">${ICON_WA} Commander</a>
        <button type="button" class="btn btn-icon" data-add="${p.id}" aria-label="Ajouter ${esc(p.nom)} au panier">🛍️</button></div></div></article>`;
}

function mountGrid(sel, list) {
  const el = $(sel); if (!el) return;
  el.innerHTML = list.map(card).join("");
  $$("[data-wa-product]", el).forEach((a) => {
    const p = PRODUCTS.find((x) => x.id === a.dataset.waProduct);
    a.href = waLink(msgProduct(p)); a.target = "_blank"; a.rel = "noopener";
    if (groups(p).length) { a.removeAttribute("target"); a.addEventListener("click", (e) => { e.preventDefault(); openQuick(p.id); }); }
  });
}

function openQuick(id) {
  const p = PRODUCTS.find((x) => x.id === id), dlg = $("#quick"); if (!p || !dlg) return;
  track("ViewContent", prodData(p));
  const gs = groups(p), chosen = gs.map(() => null), pics = photos(p);
  const optHtml = gs.map((g, gi) => `<div class="q-opt"><label>${esc(g.label)} *</label><div class="opts">${g.valeurs.map((x, vi) => `<button type="button" aria-pressed="false" data-g="${gi}" data-vi="${vi}">${esc(x.v)}${x.prix ? ` · ${fcfa(x.prix)}` : ""}</button>`).join("")}</div></div>`).join("");
  const thumbs = pics.length > 1 ? `<div class="q-thumbs">${pics.map((src, i) => `<button type="button" data-pic="${i}" aria-label="Photo ${i + 1}" aria-pressed="${i === 0}">${img(src, p.nom)}</button>`).join("")}</div>` : "";
  $("#quick-body").innerHTML = `<button type="button" class="x" data-close aria-label="Fermer">×</button>
    <span class="p-cat">${esc(catName(p.cat))}</span><h2>${esc(p.nom)}</h2>
    <div class="q-price" id="q-price">${priceHtml(p)}</div><p>${esc(p.desc)}</p>${optHtml}
    <p class="hint" id="q-err" style="color:#c0392b;text-align:left" hidden>Choisissez ${gs.map((g) => esc(g.label.toLowerCase())).join(" et ") || "une option"} pour continuer.</p>
    <a class="btn btn-wa btn-block" id="q-wa" href="#">${ICON_WA} Commander sur WhatsApp</a>
    <button type="button" class="btn btn-line btn-block" id="q-add">🛍️ Ajouter au panier</button>
    <p class="hint">Réponse rapide sur WhatsApp · disponibilité confirmée avec vous</p>`;
  $("#quick-media").innerHTML = `<div class="q-main" id="q-main">${visual(p)}</div>${thumbs}`;
  const optText = () => chosen.map((c, gi) => (c ? gs[gi].valeurs[c.vi].v : "")).filter(Boolean).join(" · ");
  const unit = () => { const c = chosen.map((c, gi) => (c ? gs[gi].valeurs[c.vi].prix : 0)).filter(Boolean); return c.length ? c[c.length - 1] : p.prix; };
  const need = () => { if (chosen.some((c) => !c)) { $("#q-err").hidden = false; return true; } return false; };
  $$(".opts button", dlg).forEach((b) => b.addEventListener("click", () => {
    const gi = +b.dataset.g; chosen[gi] = { vi: +b.dataset.vi };
    $$(`.opts button[data-g="${gi}"]`, dlg).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("#q-err").hidden = true;
    if (hasVariants(p)) $("#q-price").innerHTML = priceHtml(p, unit());
  }));
  $$("[data-pic]", dlg).forEach((b) => b.addEventListener("click", () => {
    $("#q-main").innerHTML = img(pics[+b.dataset.pic], p.nom);
    $$("[data-pic]", dlg).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));
  $("#q-wa").addEventListener("click", (e) => { e.preventDefault(); if (need()) return; track("Lead", prodData(p, unit())); window.open(waLink(msgProduct(p, optText(), unit())), "_blank", "noopener"); });
  $("#q-add").addEventListener("click", () => { if (need()) return; Cart.add(p.id, optText(), unit()); toast("Ajouté au panier ✓"); dlg.close(); });
  $("[data-close]", dlg).addEventListener("click", () => dlg.close());
  dlg.showModal();
}

function initProductEvents() {
  document.addEventListener("click", (e) => {
    const w = e.target.closest("[data-wa-product]");
    if (w) { const wp = PRODUCTS.find((x) => x.id === w.dataset.waProduct); if (wp && !groups(wp).length) track("Lead", prodData(wp)); }
    const c = e.target.closest('a[data-wa]:not([data-wa-product]), a[href^="tel:"]');
    if (c) track("Contact", { content_name: (c.getAttribute("href") || "").startsWith("tel:") ? "appel" : "whatsapp", content_category: location.pathname.split("/").pop() || "index" });
    const v = e.target.closest("[data-view]"), a = e.target.closest("[data-add]");
    if (v) openQuick(v.dataset.view);
    if (a) {
      const p = PRODUCTS.find((x) => x.id === a.dataset.add);
      if (groups(p).length) openQuick(p.id); else { Cart.add(p.id, ""); toast("Ajouté au panier ✓"); }
    }
  });
  const q = $("#quick"); if (q) q.addEventListener("click", (e) => { if (e.target === q) q.close(); });
}

/* ---------- Page d'accueil ---------- */
function initHome() {
  const cats = $("#home-cats");
  if (cats) cats.innerHTML = activeCats().map((c, i) => `<a class="cat-tile reveal" style="--d:${i * .06}s" href="catalogue.html#${c.id}"><span class="art" style="background:hsl(${c.hue} 40% 24%)">${art(c.type, c.hue, "gold").replace(/<rect width="200"[^>]*\/>|<circle cx="100" cy="100" r="82"[^>]*\/>|<circle cx="160"[^>]*\/>/g, "")}</span><h3>${c.nom}</h3><span>${c.desc}</span></a>`).join("");
  [["#hc1", "lattafa-petra-viola"], ["#hc2", "24k-homme"], ["#hc3", "matelot-bleu"]].forEach(([sel, id]) => {
    const el = $(sel), p = PRODUCTS.find((x) => x.id === id);
    if (el && p) el.innerHTML = `${visual(p)}<b>${esc(p.nom)}</b><span>${fcfa(p.prix)}</span>`;
  });
  mountGrid("#home-products", PRODUCTS.filter((p) => p.vedette).slice(0, 8));
}

/* ---------- Catalogue : filtres ---------- */
function initCatalogue() {
  const grid = $("#catalogue"); if (!grid) return;
  mountGrid("#catalogue", PRODUCTS);
  const chips = $("#chips");
  chips.innerHTML = [`<button type="button" class="chip" data-f="all" aria-pressed="true">Tout</button>`].concat(activeCats().map((c) => `<button type="button" class="chip" data-f="${c.id}" aria-pressed="false">${c.nom}</button>`)).join("");
  const search = $("#search"), sort = $("#sort"), count = $("#count"), empty = $("#empty"), brandSel = $("#brand"), priceSel = $("#price");
  let active = "all";
  const PRICES = { all: null, "0-5000": [0, 5000], "5000-10000": [5000, 10000], "10000-25000": [10000, 25000], "25000-": [25000, Infinity] };

  /* La liste des marques suit la catégorie choisie */
  const fillBrands = () => {
    const keep = brandSel.value;
    const counts = {};
    PRODUCTS.filter((p) => active === "all" || p.cat === active).forEach((p) => { const k = p.marque || "Autres"; counts[k] = (counts[k] || 0) + 1; });
    const names = Object.keys(counts).sort((x, y) => (x === "Autres") - (y === "Autres") || x.localeCompare(y, "fr"));
    brandSel.innerHTML = `<option value="all">Toutes les marques</option>` + names.map((n) => `<option value="${esc(n)}">${esc(n)} (${counts[n]})</option>`).join("");
    brandSel.value = names.includes(keep) ? keep : "all";
    brandSel.closest(".tool-brand").hidden = names.length < 2;
  };

  const apply = () => {
    const q = norm(search.value.trim()); let shown = 0;
    const range = PRICES[priceSel.value], brand = brandSel.value;
    const cards = $$(".product", grid);
    cards.forEach((c) => {
      const pr = +c.dataset.price;
      const ok = (active === "all" || c.dataset.cat === active)
        && (brand === "all" || c.dataset.brand === brand)
        && (!range || (pr > range[0] && pr <= range[1]))
        && (!q || c.dataset.name.includes(q));
      c.classList.toggle("is-hidden", !ok); if (ok) shown++;
    });
    if (sort.value !== "def") {
      const dir = sort.value === "asc" ? 1 : -1;
      cards.sort((a, b) => (a.dataset.price - b.dataset.price) * dir).forEach((c) => grid.appendChild(c));
    } else {
      PRODUCTS.map((p) => cards.find((c) => c.querySelector(`[data-view="${p.id}"]`))).forEach((c) => c && grid.appendChild(c));
    }
    count.textContent = `${shown} produit${shown > 1 ? "s" : ""}`; empty.hidden = shown !== 0;
  };
  const setF = (f) => { active = f; $$(".chip", chips).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === f))); fillBrands(); apply(); };
  chips.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) { setF(b.dataset.f); history.replaceState(null, "", b.dataset.f === "all" ? location.pathname : "#" + b.dataset.f); } });
  [search].forEach((el) => el.addEventListener("input", apply));
  let searchTimer;
  search.addEventListener("input", () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => { if (search.value.trim().length >= 3) track("Search", { search_string: search.value.trim() }); }, 1200); });
  [sort, brandSel, priceSel].forEach((el) => el.addEventListener("change", apply));
  $("#reset").addEventListener("click", () => { search.value = ""; sort.value = "def"; priceSel.value = "all"; brandSel.value = "all"; setF("all"); });
  const fromHash = () => { const h = location.hash.slice(1); return activeCats().some((c) => c.id === h) ? h : "all"; };
  setF(fromHash()); window.addEventListener("hashchange", () => setF(fromHash()));
}

/* ---------- Divers ---------- */
function initNav() {
  const t = $(".nav-toggle"), n = $("#site-nav"); if (!t) return;
  t.addEventListener("click", () => { const o = t.getAttribute("aria-expanded") === "true"; t.setAttribute("aria-expanded", String(!o)); n.classList.toggle("open", !o); });
  n.addEventListener("click", (e) => { if (e.target.closest("a")) { t.setAttribute("aria-expanded", "false"); n.classList.remove("open"); } });
}
function initReveal() {
  const run = () => {
    const els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
    els.forEach((e) => io.observe(e));
  };
  run();
}
function initCatLinks() {
  const on = new Set(activeCats().map((c) => c.id));
  $$("[data-cat-link]").forEach((li) => { li.hidden = !on.has(li.dataset.catLink); });
}
/* Bouton « Partager sur WhatsApp » des articles */
function initShare() {
  $$("[data-share]").forEach((a) => {
    a.href = "https://wa.me/?text=" + encodeURIComponent(`${a.dataset.share} — ${location.href.split("#")[0]}`);
    a.target = "_blank"; a.rel = "noopener";
  });
}
/* Bandeau de consentement + choix modifiable (page Mentions légales, pied de page) */
function initConsent() {
  const bar = $("#consent"), label = $("#consent-status");
  const paint = () => { if (label) { const c = getConsent(); label.textContent = c === "granted" ? "Suivi accepté" : c === "denied" ? "Suivi refusé" : "Aucun choix enregistré"; } };
  const set = (v) => {
    try { localStorage.setItem(CONSENT_KEY, v); } catch (e) { /* stockage indisponible */ }
    try { if (window.fbq) window.fbq("consent", v === "granted" ? "grant" : "revoke"); } catch (e) { /* pixel bloqué */ }
    if (bar) bar.hidden = true; paint(); toast(v === "granted" ? "Merci, suivi accepté ✓" : "Suivi refusé ✓");
  };
  if (bar && !getConsent()) bar.hidden = false;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-consent]"); if (b) set(b.dataset.consent);
    if (e.target.closest("[data-open-consent]") && bar) bar.hidden = false;
  });
  paint();
}
/* Lecture d'un article : événement ViewContent */
function initPageEvents() {
  const h = $(".article h1");
  if (h) track("ViewContent", { content_name: h.textContent.trim(), content_category: "Conseils", content_type: "article" });
}
function initSocial() {
  $$("[data-social]").forEach((a) => { const u = CONFIG.reseaux[a.dataset.social]; if (u && u !== "#") { a.href = u; a.target = "_blank"; a.rel = "noopener"; } else { a.parentElement.hidden = true; } });
  $$("[data-academy]").forEach((a) => { a.href = CONFIG.academyUrl; });
  $$("[data-year]").forEach((e) => { e.textContent = new Date().getFullYear(); });
}

document.addEventListener("DOMContentLoaded", () => {
  initNav(); initCart(); initProductEvents(); initHome(); initCatalogue(); initWaLinks(); initShare(); initCatLinks(); initSocial(); initConsent(); initPageEvents(); initReveal();
});
