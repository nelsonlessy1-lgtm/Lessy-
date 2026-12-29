import type { DomainId, DomainInfo } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_lessy_inspiring_1798543667638.jpg';

export const DOMAINS: DomainInfo[] = [
  {
    id: 'marketing',
    index: '01',
    name: 'Marketing digital & Revenus en ligne',
    shortDesc: 'Vendre sur Internet, utiliser les réseaux sociaux et créer des revenus en ligne.',
    longDesc:
      'Tout ce qu’il faut pour trouver des clients sur TikTok, Instagram ou WhatsApp, créer et vendre des produits digitaux, lancer de la publicité sans gaspiller et gagner sa vie honnêtement en ligne.',
    image: '/src/assets/images/video_digital_sell_1798543925398.jpg',
    imageAlt: 'Smartphone posé sur un bureau en travertin baigné de soleil avec un carnet, une tasse de café et un tissu terracota',
    pillars: ['Réseaux sociaux', 'Produits digitaux', 'Vendre en ligne'],
    accentHex: '#1E3A8A',
  },
  {
    id: 'finance',
    index: '02',
    name: 'Argent & Budget',
    shortDesc: 'Gérer son argent chaque mois, épargner et éviter les dettes.',
    longDesc:
      'Des explications simples pour organiser vos revenus, mettre de côté sans stress, prévoir les imprévus et faire grandir vos économies pas à pas.',
    image: '/src/assets/images/domain_finance_1798505404301.jpg',
    imageAlt: 'Carnet en lin fermé par un ruban bleu-vert, compas en laiton et bol sombre contenant des pièces mates sur pierre travertin',
    pillars: ['Budget facile', 'Épargne de sécurité', 'Gagner plus'],
    accentHex: '#0F766E',
  },
  {
    id: 'productivite',
    index: '03',
    name: 'Organisation & IA',
    shortDesc: 'Mieux s’organiser, rester concentré et gagner du temps avec l’IA.',
    longDesc:
      'Apprenez à choisir ce qui compte vraiment, à éviter la dispersion et à utiliser l’intelligence artificielle comme un assistant simple au quotidien.',
    image: '/src/assets/images/domain_productivite_1798505404076.jpg',
    imageAlt: 'Carnet en coton ouvert, stylo noir mat, sablier en verre et prisme optique sur bureau en pierre calcaire claire',
    pillars: ['Priorités claires', 'Habitudes simples', 'IA au quotidien'],
    accentHex: '#4338CA',
  },
  {
    id: 'carriere',
    index: '04',
    name: 'Travail & Parole',
    shortDesc: 'Réussir un entretien, négocier son salaire et bien s’exprimer.',
    longDesc:
      'Des méthodes claires pour préparer un CV qui plaît, parler avec assurance, défendre votre valeur et créer des relations professionnelles sincères.',
    image: '/src/assets/images/domain_carriere_1798505405063.jpg',
    imageAlt: 'Porte-documents en cuir sombre, stylo en acier brossé et deux tasses en céramique sur table en travertin baignée de lumière',
    pillars: ['CV & entretiens', 'Négociation calme', 'Parler clairement'],
    accentHex: '#9A3412',
  },
  {
    id: 'sante',
    index: '05',
    name: 'Santé & Énergie',
    shortDesc: 'Mieux dormir, manger simple, bouger et retrouver le calme.',
    longDesc:
      'Prendre soin de son corps et de sa tête sans complications : retrouver de l’énergie grâce au sommeil, des repas équilibrés et des gestes anti-stress.',
    image: '/src/assets/images/domain_sante_1798505404657.jpg',
    imageAlt: 'Carafe en verre transparent, vase en céramique avec rameau d’olivier et serviette en lin naturel pliée sur pierre claire',
    pillars: ['Bon sommeil', 'Repas simples', 'Anti-stress'],
    accentHex: '#166534',
  },
  {
    id: 'croissance',
    index: '06',
    name: 'Faire grandir un projet',
    shortDesc: 'Tester ses idées, garder ses clients et bâtir une activité rentable.',
    longDesc:
      'Comprendre simplement comment transformer une petite idée en projet solide qui grandit et reste rentable sur la durée.',
    image: '/src/assets/images/domain_croissance_1798499109789.jpg',
    imageAlt: 'Escalier sculptural en béton clair et verre dépoli montant vers la lumière naturelle',
    pillars: ['Tester vite', 'Fidéliser', 'Rentabilité'],
    accentHex: '#14532D',
  },
  {
    id: 'informatique',
    index: '07',
    name: 'Tech & Numérique',
    shortDesc: 'Comprendre le web, les données, la sécurité et l’automatisation.',
    longDesc:
      'Des repères simples pour comprendre comment fonctionnent les sites web, protéger vos comptes en ligne et utiliser le numérique sans peur.',
    image: '/src/assets/images/domain_informatique_1798499109984.jpg',
    imageAlt: 'Gros plan sur un boîtier en aluminium brossé et un circuit électronique mat minimaliste',
    pillars: ['Web expliqué', 'Données', 'Sécurité'],
    accentHex: '#334155',
  },
  {
    id: 'mode',
    index: '08',
    name: 'Style & Mode',
    shortDesc: 'Bien s’habiller, choisir de bonnes matières et assortir les couleurs.',
    longDesc:
      'Apprendre à repérer un vêtement de qualité, marier les couleurs facilement et construire une garde-robe simple qui dure longtemps.',
    image: '/src/assets/images/domain_mode_1798499111000.jpg',
    imageAlt: 'Veste en laine anthracite, lin écru drapé et ruban de soie noire sur socle en pierre',
    pillars: ['Proportions', 'Belles matières', 'Bonnes couleurs'],
    accentHex: '#78350F',
  },
  {
    id: 'beaute',
    index: '09',
    name: 'Beauté & Soins',
    shortDesc: 'Comprendre sa peau, choisir des soins utiles et entretenir ses cheveux.',
    longDesc:
      'Des conseils clairs et sérieux pour savoir quels produits servent vraiment, dans quel ordre les appliquer et comment prendre soin de sa peau et de ses cheveux.',
    image: '/src/assets/images/domain_beaute_1798499110606.jpg',
    imageAlt: 'Deux flacons compte-gouttes en verre dépoli et un pot en céramique sur pierre travertin avec onde d’eau',
    pillars: ['Routine simple', 'Bons ingrédients', 'Cheveux'],
    accentHex: '#831843',
  },
];

export const DOMAIN_MAP: Record<DomainId, DomainInfo> = DOMAINS.reduce(
  (acc, domain) => {
    acc[domain.id] = domain;
    return acc;
  },
  {} as Record<DomainId, DomainInfo>
);
