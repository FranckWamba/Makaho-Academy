/* ==========================================================
   MAKAHO BOUTIQUE — catalogue produits
   ⚠ PRODUITS ET PRIX D'EXEMPLE : remplacez-les par votre vrai stock.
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
   - vedette  : true pour l'afficher sur la page d'accueil
   ========================================================== */
const CATEGORIES = [
  { id: "bijoux",      nom: "Bijoux",      type: "necklace",  hue: 38,  desc: "Bagues, colliers, bracelets" },
  { id: "parfums",     nom: "Parfums",     type: "perfume",   hue: 265, desc: "Eaux de parfum & brumes" },
  { id: "deodorants",  nom: "Déodorants",  type: "deodorant", hue: 190, desc: "Fraîcheur toute la journée" },
  { id: "montres",     nom: "Montres",     type: "watch",     hue: 215, desc: "Classiques & tendance" },
  { id: "accessoires", nom: "Accessoires", type: "sunglasses",hue: 12,  desc: "Lunettes, sacs, ceintures" }
];

const PRODUCTS = [
  { id: "bague-solitaire", cat: "bijoux", nom: "Bague solitaire dorée", prix: 12500, type: "ring", hue: 38, metal: "gold", badge: "Best-seller", vedette: true,
    desc: "Bague en acier doré avec pierre brillante. Ne ternit pas, élégante au quotidien comme en soirée.",
    options: { label: "Taille", valeurs: ["50", "52", "54", "56", "58"] } },
  { id: "collier-pendentif", cat: "bijoux", nom: "Collier chaîne & pendentif", prix: 15000, type: "necklace", hue: 340, metal: "gold", vedette: true,
    desc: "Chaîne fine dorée avec pendentif délicat. Se porte seul ou en superposition." },
  { id: "bracelet-jonc", cat: "bijoux", nom: "Bracelet jonc ciselé", prix: 9000, type: "bracelet", hue: 28, metal: "gold",
    desc: "Jonc ciselé finition dorée, léger et confortable. Un classique à offrir." },
  { id: "creoles", cat: "bijoux", nom: "Boucles d'oreilles créoles", prix: 7500, ancien: 10000, type: "earrings", hue: 20, metal: "gold",
    desc: "Créoles dorées légères, idéales pour toutes les occasions." },

  { id: "matelot-bleu", cat: "parfums", nom: "Eau de parfum « Matelot » (bleu)", prix: 4000, type: "perfume", hue: 225, metal: "gold", badge: "Best-seller", vedette: true,
    images: ["assets/produits/matelot-bleu-1.jpg", "assets/produits/matelot-bleu-2.jpg"],
    desc: "Flacon bleu nuit à l'ancre marine, livré avec sa pochette rayée façon marin. Une fragrance fraîche et distinguée, idéale en cadeau.",
    options: [{ label: "Volume", valeurs: [{ v: "50 ml", prix: 4000 }, { v: "100 ml", prix: 6000 }] }] },
  { id: "matelot-rose", cat: "parfums", nom: "Eau de parfum « Matelot » (rose)", prix: 4000, type: "perfume", hue: 340, metal: "gold",
    image: "assets/produits/matelot-rose.jpg",
    desc: "La version rose de Matelot : même esprit marin, plus doux et plus féminin.",
    options: [{ label: "Volume", valeurs: [{ v: "50 ml", prix: 4000 }, { v: "100 ml", prix: 6000 }] }] },
  { id: "24k-white", cat: "parfums", nom: "Eau de parfum « 24K White »", prix: 5000, type: "perfume", hue: 45, metal: "gold", vedette: true,
    image: "assets/produits/24k-white.jpg",
    desc: "Flacon blanc et or, coffret élégant. Un parfum lumineux, pensé pour séduire. Format 100 ml." },
  { id: "24k-red", cat: "parfums", nom: "Eau de parfum « 24K Rouge »", prix: 5000, type: "perfume", hue: 355, metal: "gold", vedette: true,
    image: "assets/produits/24k-red.jpg",
    desc: "Flacon rouge profond avec plaque dorée, coffret assorti. Un sillage intense et audacieux. Format 100 ml." },
  { id: "24k-homme", cat: "parfums", nom: "Eau de parfum « 24K Homme »", prix: 5000, type: "perfume", hue: 220, metal: "gold", vedette: true,
    image: "assets/produits/24k-homme.jpg",
    desc: "Flacon noir mat et or, coffret noir et or. Un parfum masculin affirmé, à offrir ou à s'offrir. Format 100 ml." },
  { id: "yara", cat: "parfums", nom: "Lattafa « Yara » (eau de parfum)", prix: 10000, type: "perfume", hue: 340, metal: "silver", badge: "Best-seller",
    image: "assets/produits/yara.jpg",
    desc: "Flacon rose poudré aux reflets argentés, coffret floral assorti. Un parfum féminin doux et délicat.",
    options: [{ label: "Volume", valeurs: [{ v: "50 ml", prix: 10000 }, { v: "100 ml", prix: 20000 }] }] },
  { id: "khamrah", cat: "parfums", nom: "Lattafa « Khamrah » (eau de parfum)", prix: 10000, type: "perfume", hue: 35, metal: "gold",
    image: "assets/produits/khamrah.jpg",
    desc: "Flacon en cristal ambré dans un coffret noir et or. Un parfum chaud, ambré et épicé. Format 100 ml." },
  { id: "kayali-pistachio", cat: "parfums", nom: "Kayali « Yum Pistachio Gelato | 33 » (eau de parfum)", prix: 10000, type: "perfume", hue: 150, metal: "silver",
    image: "assets/produits/kayali-pistachio.jpg",
    desc: "Eau de parfum Kayali, flacon vert menthe et bouchon blanc. Senteur gourmande. Format 100 ml." },
  { id: "kayali-vanilla-candy", cat: "parfums", nom: "Kayali « Vanilla Candy Rock Sugar | 42 » (eau de parfum)", prix: 10000, type: "perfume", hue: 290, metal: "gold",
    image: "assets/produits/kayali-vanilla-candy.jpg",
    desc: "Eau de parfum Kayali, flacon violet et bouchon facetté. Senteur vanillée et sucrée. Format 100 ml." },
  { id: "kayali-vanilla-28", cat: "parfums", nom: "Kayali « Vanilla | 28 » (eau de parfum)", prix: 10000, type: "perfume", hue: 350, metal: "gold",
    image: "assets/produits/kayali-vanilla-28.jpg",
    desc: "Eau de parfum Kayali, flacon bordeaux et or. Senteur vanillée. Format 100 ml." },
  { id: "kayali-elixir-11", cat: "parfums", nom: "Kayali « Elixir | 11 » (eau de parfum)", prix: 10000, type: "perfume", hue: 230, metal: "gold",
    image: "assets/produits/kayali-elixir-11.jpg",
    desc: "Eau de parfum Kayali, flacon noir et or. Senteur intense et élégante. Format 100 ml." },
  { id: "kayali-eden", cat: "parfums", nom: "Kayali « Eden Plush Pear | 23 » (eau de parfum)", prix: 10000, type: "perfume", hue: 355, metal: "gold",
    image: "assets/produits/kayali-eden-plush-pear.jpg",
    desc: "Eau de parfum Kayali, flacon rose vif. Senteur fruitée. Format 100 ml." },
  { id: "bleu-de-chanel", cat: "parfums", nom: "Bleu de Chanel (eau de parfum)", prix: 8000, type: "perfume", hue: 220, metal: "silver",
    image: "assets/produits/bleu-de-chanel.jpg",
    desc: "Flacon bleu nuit au bouchon noir, un parfum masculin à la fraîcheur boisée. Format 100 ml." },
  { id: "french-cocoa-morado", cat: "parfums", nom: "French Avenue « Cocoa Morado » (eau de parfum)", prix: 25000, type: "perfume", hue: 285, metal: "gold",
    image: "assets/produits/french-cocoa-morado.jpg",
    desc: "Eau de parfum French Avenue, flacon violet profond et or dans son coffret assorti. Format 100 ml." },
  { id: "french-liquid-brun", cat: "parfums", nom: "French Avenue « Liquid Brun » (eau de parfum)", prix: 25000, type: "perfume", hue: 25, metal: "gold",
    image: "assets/produits/french-liquid-brun.jpg",
    desc: "Eau de parfum French Avenue, flacon brun cuivré et or dans son coffret chocolat. Format 100 ml." },
  { id: "maison-vanilla-voyage", cat: "parfums", nom: "Maison Asrar « Vanilla Voyage » (eau de parfum)", prix: 10000, type: "perfume", hue: 30, metal: "gold",
    image: "assets/produits/maison-vanilla-voyage.jpg",
    desc: "Eau de parfum Maison Asrar, flacon ambré au bouchon drapé et collerette dorée. Format 50 ml." },
  { id: "maison-milky-way", cat: "parfums", nom: "Maison Asrar « Milky Way » (eau de parfum)", prix: 10000, type: "perfume", hue: 45, metal: "gold",
    image: "assets/produits/maison-milky-way.jpg",
    desc: "Eau de parfum Maison Asrar, flacon blanc nacré au bouchon drapé et collerette dorée. Format 50 ml." },
  { id: "proud-of-you-intense", cat: "parfums", nom: "« Proud of You Intense » (eau de parfum)", prix: 10000, type: "perfume", hue: 18, metal: "silver",
    image: "assets/produits/proud-of-you-intense.jpg",
    desc: "Eau de parfum au flacon orangé et bouchon argenté, dans son coffret gris et or. Format 100 ml." },
  { id: "brume", cat: "parfums", nom: "Brume parfumée corps & cheveux", prix: 12000, type: "perfume", hue: 160, metal: "silver",
    desc: "Brume légère et fraîche pour parfumer la journée. Format pratique.",
    options: { label: "Senteur", valeurs: ["Vanille", "Fruits rouges", "Fleur blanche"] } },
  { id: "coffret-duo", cat: "parfums", nom: "Coffret duo parfum + déodorant", prix: 45000, type: "perfume", hue: 45, metal: "gold", badge: "Nouveau",
    desc: "Le coffret cadeau idéal : un parfum et son déodorant assorti, joliment emballés.",
    options: { label: "Pour", valeurs: ["Lui", "Elle"] } },

  { id: "deo-rollon", cat: "deodorants", nom: "Déodorant roll-on homme", prix: 4500, type: "deodorant", hue: 205, metal: "silver",
    desc: "Protection 48 h, sans traces blanches, séchage rapide." },
  { id: "deo-spray", cat: "deodorants", nom: "Déodorant spray femme", prix: 3500, type: "deodorant", hue: 330, metal: "silver",
    desc: "Fraîcheur florale et douceur, application légère." },
  { id: "deo-stick", cat: "deodorants", nom: "Déodorant stick anti-transpirant", prix: 5000, type: "deodorant", hue: 170, metal: "silver",
    desc: "Stick efficace contre la transpiration, convient aux peaux sensibles." },
  { id: "deo-pack", cat: "deodorants", nom: "Pack 3 déodorants", prix: 11000, ancien: 13000, type: "deodorant", hue: 190, metal: "silver",
    desc: "Trois déodorants au prix de l'offre : de quoi tenir plusieurs mois." },

  { id: "montre-classique", cat: "montres", nom: "Montre classique cadran noir", prix: 35000, type: "watch", hue: 222, metal: "gold", badge: "Best-seller", vedette: true,
    desc: "Boîtier doré, cadran noir, bracelet soigné. L'allure d'une montre de luxe à portée de main." ,
    options: { label: "Bracelet", valeurs: ["Cuir noir", "Cuir marron", "Métal doré"] } },
  { id: "montre-femme", cat: "montres", nom: "Montre femme dorée", prix: 32000, type: "watch", hue: 30, metal: "gold",
    desc: "Fine, dorée, élégante. Cadran lumineux et bracelet maille." },
  { id: "montre-sport", cat: "montres", nom: "Montre sport digitale", prix: 18000, type: "watch", hue: 150, metal: "silver",
    desc: "Résistante, légère, avec chronomètre et rétroéclairage." },
  { id: "montre-couple", cat: "montres", nom: "Duo de montres couple", prix: 55000, ancien: 65000, type: "watch", hue: 350, metal: "gold",
    desc: "Deux montres assorties, lui et elle, présentées dans un coffret cadeau." },

  { id: "lunettes", cat: "accessoires", nom: "Lunettes de soleil tendance", prix: 8000, type: "sunglasses", hue: 15, metal: "gold", vedette: true,
    desc: "Verres teintés protection UV, monture légère et stylée." },
  { id: "sac", cat: "accessoires", nom: "Sac à main chic", prix: 22000, type: "bag", hue: 8, metal: "gold",
    desc: "Sac à main structuré, spacieux et facile à assortir.",
    options: { label: "Couleur", valeurs: ["Noir", "Camel", "Bordeaux"] } },
  { id: "ceinture", cat: "accessoires", nom: "Ceinture en cuir", prix: 10000, type: "belt", hue: 25, metal: "gold",
    desc: "Ceinture cuir avec boucle dorée, finition soignée.",
    options: { label: "Taille", valeurs: ["S", "M", "L", "XL"] } }
];
