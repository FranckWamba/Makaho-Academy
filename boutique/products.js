/* ==========================================================
   MAKAHO BOUTIQUE — catalogue produits
   Ce fichier ne contient que de vrais produits (avec photo). Les catégories sans produit
   (ex. Bijoux, Accessoires) sont masquées automatiquement jusqu'à l'ajout d'un premier produit.
   Pour ajouter un produit : copiez un bloc { ... }, changez id (unique), nom, prix, etc.
   - cat      : bijoux | parfums | deodorants | montres | accessoires
   - type     : forme du visuel de remplacement (ring, necklace, bracelet, earrings, perfume,
                deodorant, watch, sunglasses, bag, belt) — utilisé tant qu'il n'y a pas de photo
   - image    : chemin d'une vraie photo, ex. "assets/produits/bague-or.jpg" (remplace le visuel)
   - images   : plusieurs photos [ "a.jpg", "b.jpg" ] : la 1re sert de vignette, toutes sont dans la fiche produit
   - ancien   : ancien prix barré (optionnel) -> affiche l'étiquette "Promo"
   - badge    : "Nouveau", "Best-seller"… (optionnel)
   - options  : liste de choix (optionnel) : [{ label: "Volume", valeurs: ["50 ml", "100 ml"] }]
                Une valeur peut avoir son propre prix : { v: "100 ml", prix: 6000 }
                (prix = prix le plus bas ; la boutique affiche alors "Dès …")
   - marque   : nom de la marque (sert au filtre "Marque" de la boutique ; sans marque = "Autres")
   - vedette  : true pour l'afficher sur la page d'accueil
   ========================================================== */
const CATEGORIES = [
  { id: "bijoux",      nom: "Bijoux",      type: "necklace",  hue: 38,  desc: "Bagues, colliers, bracelets" },
  { id: "parfums",     nom: "Parfums",     type: "perfume",   hue: 265, desc: "Eaux de parfum" },
  { id: "deodorants",  nom: "Déodorants",  type: "deodorant", hue: 190, desc: "Fraîcheur toute la journée" },
  { id: "montres",     nom: "Montres",     type: "watch",     hue: 215, desc: "Casio, Poedagar…" },
  { id: "accessoires", nom: "Accessoires", type: "sunglasses",hue: 12,  desc: "Lunettes, sacs, ceintures" }
];

const PRODUCTS = [
  { id: "matelot-bleu", cat: "parfums", marque: "Matelot", nom: "Eau de parfum « Matelot » (bleu)", prix: 4000, type: "perfume", hue: 225, metal: "gold", badge: "Best-seller", vedette: true,
    images: ["assets/produits/matelot-bleu-1.jpg", "assets/produits/matelot-bleu-2.jpg"],
    desc: "Flacon bleu nuit à l'ancre marine, livré avec sa pochette rayée façon marin. Une fragrance fraîche et distinguée, idéale en cadeau.",
    options: [{ label: "Volume", valeurs: [{ v: "50 ml", prix: 4000 }, { v: "100 ml", prix: 6000 }] }] },
  { id: "matelot-rose", cat: "parfums", marque: "Matelot", nom: "Eau de parfum « Matelot » (rose)", prix: 4000, type: "perfume", hue: 340, metal: "gold",
    image: "assets/produits/matelot-rose.jpg",
    desc: "La version rose de Matelot : même esprit marin, plus doux et plus féminin.",
    options: [{ label: "Volume", valeurs: [{ v: "50 ml", prix: 4000 }, { v: "100 ml", prix: 6000 }] }] },
  { id: "24k-white", cat: "parfums", marque: "24K", nom: "Eau de parfum « 24K White »", prix: 5000, type: "perfume", hue: 45, metal: "gold", vedette: true,
    image: "assets/produits/24k-white.jpg",
    desc: "Flacon blanc et or, coffret élégant. Un parfum lumineux, pensé pour séduire. Format 100 ml." },
  { id: "24k-red", cat: "parfums", marque: "24K", nom: "Eau de parfum « 24K Rouge »", prix: 5000, type: "perfume", hue: 355, metal: "gold", vedette: true,
    image: "assets/produits/24k-red.jpg",
    desc: "Flacon rouge profond avec plaque dorée, coffret assorti. Un sillage intense et audacieux. Format 100 ml." },
  { id: "24k-homme", cat: "parfums", marque: "24K", nom: "Eau de parfum « 24K Homme »", prix: 5000, type: "perfume", hue: 220, metal: "gold", vedette: true,
    image: "assets/produits/24k-homme.jpg",
    desc: "Flacon noir mat et or, coffret noir et or. Un parfum masculin affirmé, à offrir ou à s'offrir. Format 100 ml." },
  { id: "yara", cat: "parfums", marque: "Lattafa", nom: "Lattafa « Yara » (eau de parfum)", prix: 10000, type: "perfume", hue: 340, vedette: true, metal: "silver", badge: "Best-seller",
    image: "assets/produits/yara.jpg",
    desc: "Flacon rose poudré aux reflets argentés, coffret floral assorti. Un parfum féminin doux et délicat.",
    options: [{ label: "Volume", valeurs: [{ v: "50 ml", prix: 10000 }, { v: "100 ml", prix: 20000 }] }] },
  { id: "khamrah", cat: "parfums", marque: "Lattafa", nom: "Lattafa « Khamrah » (eau de parfum)", prix: 10000, type: "perfume", hue: 35, metal: "gold",
    image: "assets/produits/khamrah.jpg",
    desc: "Flacon en cristal ambré dans un coffret noir et or. Un parfum chaud, ambré et épicé. Format 100 ml." },
  { id: "kayali-pistachio", cat: "parfums", marque: "Kayali", nom: "Kayali « Yum Pistachio Gelato | 33 » (eau de parfum)", prix: 10000, type: "perfume", hue: 150, metal: "silver",
    image: "assets/produits/kayali-pistachio.jpg",
    desc: "Eau de parfum Kayali, flacon vert menthe et bouchon blanc. Senteur gourmande. Format 100 ml." },
  { id: "kayali-vanilla-candy", cat: "parfums", marque: "Kayali", nom: "Kayali « Vanilla Candy Rock Sugar | 42 » (eau de parfum)", prix: 10000, type: "perfume", hue: 290, metal: "gold",
    image: "assets/produits/kayali-vanilla-candy.jpg",
    desc: "Eau de parfum Kayali, flacon violet et bouchon facetté. Senteur vanillée et sucrée. Format 100 ml." },
  { id: "kayali-vanilla-28", cat: "parfums", marque: "Kayali", nom: "Kayali « Vanilla | 28 » (eau de parfum)", prix: 10000, type: "perfume", hue: 350, metal: "gold",
    image: "assets/produits/kayali-vanilla-28.jpg",
    desc: "Eau de parfum Kayali, flacon bordeaux et or. Senteur vanillée. Format 100 ml." },
  { id: "kayali-elixir-11", cat: "parfums", marque: "Kayali", nom: "Kayali « Elixir | 11 » (eau de parfum)", prix: 10000, type: "perfume", hue: 230, metal: "gold",
    image: "assets/produits/kayali-elixir-11.jpg",
    desc: "Eau de parfum Kayali, flacon noir et or. Senteur intense et élégante. Format 100 ml." },
  { id: "kayali-eden", cat: "parfums", marque: "Kayali", nom: "Kayali « Eden Plush Pear | 23 » (eau de parfum)", prix: 10000, type: "perfume", hue: 355, metal: "gold",
    image: "assets/produits/kayali-eden-plush-pear.jpg",
    desc: "Eau de parfum Kayali, flacon rose vif. Senteur fruitée. Format 100 ml." },
  { id: "bleu-de-chanel", cat: "parfums", marque: "Chanel", nom: "Bleu de Chanel (eau de parfum)", prix: 8000, type: "perfume", hue: 220, metal: "silver",
    image: "assets/produits/bleu-de-chanel.jpg",
    desc: "Flacon bleu nuit au bouchon noir, un parfum masculin à la fraîcheur boisée. Format 100 ml." },
  { id: "french-cocoa-morado", cat: "parfums", marque: "French Avenue", nom: "French Avenue « Cocoa Morado » (eau de parfum)", prix: 25000, type: "perfume", hue: 285, metal: "gold",
    image: "assets/produits/french-cocoa-morado.jpg",
    desc: "Eau de parfum French Avenue, flacon violet profond et or dans son coffret assorti. Format 100 ml." },
  { id: "french-liquid-brun", cat: "parfums", marque: "French Avenue", nom: "French Avenue « Liquid Brun » (eau de parfum)", prix: 25000, type: "perfume", hue: 25, metal: "gold",
    image: "assets/produits/french-liquid-brun.jpg",
    desc: "Eau de parfum French Avenue, flacon brun cuivré et or dans son coffret chocolat. Format 100 ml." },
  { id: "maison-vanilla-voyage", cat: "parfums", marque: "Maison Asrar", nom: "Maison Asrar « Vanilla Voyage » (eau de parfum)", prix: 10000, type: "perfume", hue: 30, metal: "gold",
    image: "assets/produits/maison-vanilla-voyage.jpg",
    desc: "Eau de parfum Maison Asrar, flacon ambré au bouchon drapé et collerette dorée. Format 50 ml." },
  { id: "maison-milky-way", cat: "parfums", marque: "Maison Asrar", nom: "Maison Asrar « Milky Way » (eau de parfum)", prix: 10000, type: "perfume", hue: 45, metal: "gold",
    image: "assets/produits/maison-milky-way.jpg",
    desc: "Eau de parfum Maison Asrar, flacon blanc nacré au bouchon drapé et collerette dorée. Format 50 ml." },
  { id: "proud-of-you-intense", cat: "parfums", nom: "« Proud of You Intense » (eau de parfum)", prix: 10000, type: "perfume", hue: 18, metal: "silver",
    image: "assets/produits/proud-of-you-intense.jpg",
    desc: "Eau de parfum au flacon orangé et bouchon argenté, dans son coffret gris et or. Format 100 ml." },
  { id: "lattafa-musamam", cat: "parfums", marque: "Lattafa", nom: "Lattafa « Musamam White Intense » (eau de parfum)", prix: 25000, type: "perfume", hue: 40, metal: "gold",
    image: "assets/produits/lattafa-musamam.jpg",
    desc: "Eau de parfum Lattafa, flacon transparent au serpent doré, dans son coffret effet peau de serpent. Format 100 ml." },
  { id: "lattafa-petra-bleu", cat: "parfums", marque: "Lattafa", nom: "Lattafa « Petra » bleu (eau de parfum)", prix: 25000, type: "perfume", hue: 220, metal: "gold",
    image: "assets/produits/lattafa-petra-bleu.jpg",
    desc: "Eau de parfum Lattafa, flacon doré au bouchon blanc, coffret à motifs bleus façon porcelaine. Format 100 ml." },
  { id: "lattafa-petra-viola", cat: "parfums", marque: "Lattafa", nom: "Lattafa « Petra Viola » (eau de parfum)", prix: 25000, type: "perfume", hue: 320, vedette: true, metal: "gold",
    image: "assets/produits/lattafa-petra-viola.jpg",
    desc: "Eau de parfum Lattafa, flacon rose ciselé au bouchon blanc, coffret à motifs floraux violets. Format 100 ml." },
  { id: "rose-noir", cat: "parfums", nom: "Eau de parfum « Rose Noir »", prix: 15000, type: "perfume", hue: 25, metal: "gold",
    image: "assets/produits/rose-noir.jpg",
    desc: "Eau de parfum au flacon crème en forme de fleur et à la médaille dorée, dans son coffret à motifs floraux. Format 75 ml." },
  { id: "kaly", cat: "parfums", marque: "KALY", nom: "KALY (eau de parfum) — toutes senteurs", prix: 5000, type: "perfume", hue: 150, metal: "gold",
    image: "assets/produits/kaly.jpg",
    desc: "Eau de parfum KALY, flacon facetté au bouchon cristal, 4 senteurs au choix. Format 50 ml.",
    options: [{ label: "Senteur", valeurs: ["Glory Days", "Lovefest Burning Cherry", "Silent Ways", "Libre Intense"] }] },
  { id: "balea-golden-moon", cat: "deodorants", marque: "Balea", nom: "Balea « Golden Moon » — parfum déodorant", prix: 3000, type: "deodorant", hue: 280, metal: "silver",
    image: "assets/produits/balea-golden-moon.jpg",
    desc: "Déodorant parfumé en spray, sans aluminium, protection 24 h, senteur orientale longue durée." },
  { id: "balea-men-extra-dry", cat: "deodorants", marque: "Balea", nom: "Balea Men « Extra Dry » — anti-transpirant", prix: 3000, type: "deodorant", hue: 210, metal: "silver",
    image: "assets/produits/balea-men-extra-dry.jpg",
    desc: "Anti-transpirant en spray pour homme, protection 72 h, formule extra-forte, sans alcool." },
  { id: "balea-extra-dry", cat: "deodorants", marque: "Balea", nom: "Balea « Extra Dry » — anti-transpirant", prix: 3000, type: "deodorant", hue: 330, metal: "silver",
    image: "assets/produits/balea-extra-dry.jpg",
    desc: "Anti-transpirant en spray, protection 48 h, sans alcool, parfum longue tenue." },
  { id: "casio-dore", cat: "montres", marque: "Casio", nom: "Casio — montre dorée cadran noir", prix: 15000, type: "watch", hue: 45, vedette: true, metal: "gold",
    image: "assets/produits/casio-dore.jpg",
    desc: "Montre Casio au boîtier carré doré, cadran noir avec index dorés et date, bracelet doré. Livrée dans son coffret." },
  { id: "montre-acier-bleu", cat: "montres", nom: "Montre classique acier — cadran bleu", prix: 25000, type: "watch", hue: 220, metal: "silver", badge: "Photo à venir",
    /* Ajoutez votre propre photo :  image: "assets/produits/montre-acier-bleu.jpg"  (puis retirez le badge) */
    desc: "Montre en acier au boîtier rond et à la lunette striée, cadran bleu avec date, bracelet acier." },
  { id: "montre-octogonale", cat: "montres", nom: "Montre octogonale acier — cadran squelette", prix: 30000, type: "watch", hue: 20, metal: "silver", badge: "Photo à venir",
    /* Ajoutez votre propre photo :  image: "assets/produits/montre-octogonale.jpg"  (puis retirez le badge) */
    desc: "Montre en acier au boîtier octogonal et au cadran squelette ajouré, bracelet acier." },
  { id: "montre-carree-cuir", cat: "montres", nom: "Montre carrée — bracelet cuir, cadran blanc", prix: 35000, type: "watch", hue: 215, metal: "silver", badge: "Photo à venir",
    /* Ajoutez votre propre photo :  image: "assets/produits/montre-carree-cuir.jpg"  (puis retirez le badge) */
    desc: "Montre au boîtier carré, cadran blanc à chiffres romains, bracelet cuir au choix.",
    options: [{ label: "Bracelet", valeurs: ["Bleu nuit", "Gris", "Noir"] }] },
  { id: "poedagar-nautilus", cat: "montres", marque: "Poedagar", nom: "Poedagar « Nautilus » — montre acier cadran vert", prix: 25000, type: "watch", hue: 150, metal: "silver", vedette: true,
    image: "assets/produits/poedagar-nautilus.jpg",
    desc: "Montre Poedagar en acier, boîtier carré arrondi, cadran vert dégradé et date, bracelet acier." }
];
