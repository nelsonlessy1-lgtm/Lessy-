import type { Guide } from '../../types';

export const BEAUTE_GUIDES: Guide[] = [
  {
    id: 'bea-barriere-peau',
    domain: 'beaute',
    code: 'B01',
    title: 'Barrière cutanée, types et états de peau',
    subtitle: 'Comprendre sa peau avant d’empiler les produits et éviter l’irritation chronique.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Couche cornée, film hydrolipidique, pH acide et différence essentielle entre peau sèche et déshydratée.',
    lead: 'Une belle peau commence par une barrière cutanée intacte. Comme un mur de briques (les cellules) cimenté par des lipides (céramides, cholestérol, acides gras), elle retient l’eau et bloque les agressions extérieures.',
    keyTakeaways: [
      'Le type de peau (normale, sèche, mixte, grasse) dépend de la production de sébum et reste plutôt stable.',
      'L’état de peau (déshydratée, sensible, terne, imparfaite) est temporaire et évolue selon les saisons.',
      'Une peau grasse peut être fortement déshydratée : elle a besoin d’eau et de douceur, pas de décapage.',
    ],
    sections: [
      {
        heading: 'Distinguer peau sèche et peau déshydratée',
        paragraphs: [
          'C’est la confusion la plus fréquente en skincare. Une erreur de diagnostic entraîne souvent l’effet inverse de celui recherché.',
        ],
        table: {
          headers: ['Critère', 'Peau sèche (manque de gras)', 'Peau déshydratée (manque d’eau)'],
          rows: [
            { label: 'Nature', value: 'Type de peau permanent', note: 'État passager (climat, actifs forts, chauffage)' },
            { label: 'Signes visibles', value: 'Tiraillements continus, squames fines', note: 'Ridules de soif, inconfort après le lavage' },
            { label: 'Solution clé', value: 'Émollients riches, huiles, céramides', note: 'Humectants (acide hyaluronique, glycérine) + scellement' },
          ],
        },
      },
      {
        heading: 'Préserver le manteau acide (pH ~ 4,5 à 5,5)',
        paragraphs: [
          'Un nettoyant moussant trop alcalin (pH élevé) décape les lipides naturels, déséquilibre le microbiome et déclenche surproduction de sébum ou rougeurs. Choisissez toujours un nettoyant doux au pH physiologique, rincé à l’eau tiède (jamais brûlante).',
        ],
      },
    ],
    mistakes: [
      'Décaper une peau grasse avec des gels alcoolisés qui stimulent la sécrétion réflexe de sébum.',
      'Confondre la sensation de « peau qui crisse » avec une propreté saine (c’est un signe d’agression).',
      'Changer toute sa routine en même temps sans savoir quel produit convient ou irrite.',
    ],
    bestPractices: [
      'En cas de picotements persistants, revenir à un trio apaisant (nettoyant doux, crème céramides, SPF) pendant 2 semaines.',
      'Tester tout nouveau produit puissant dans le creux du poignet ou derrière l’oreille.',
      'Adapter la texture de sa crème au climat (gel-crème l’été, baume riche l’hiver).',
    ],
    checklist: [
      'Identifier votre type de peau (sébum) et votre état actuel (hydratation/sensibilité).',
      'Vérifier que votre nettoyant ne laisse aucune sensation de tiraillement.',
      'Baisser la température de l’eau pour le rinçage du visage.',
      'Introduire un seul nouveau produit à la fois (intervalle de 10 à 14 jours).',
    ],
    relatedIds: ['bea-actifs', 'bea-routines', 'bea-maquillage-soustons'],
  },
  {
    id: 'bea-actifs',
    domain: 'beaute',
    code: 'B02',
    title: 'Les actifs dermatologiques réellement prouvés',
    subtitle: 'Aller droit à l’essentiel scientifique : rétinoïdes, vitamine C, niacinamide, acides et SPF.',
    level: 'Intermédiaire',
    readMinutes: 7,
    summary: 'Rôle précis, concentration utile, moment idéal et associations à éviter pour chaque actif majeur.',
    lead: 'Le marché cosmétique invente chaque mois un nouvel ingrédient tendance, mais une poignée d’actifs solidement documentés suffit à couvrir presque tous les besoins cutanés.',
    keyTakeaways: [
      'La protection solaire quotidienne à large spectre reste le meilleur actif préventif existant.',
      'Introduire le rétinol progressivement (1 à 2 soirs/semaine au début) prévient la desquamation.',
      'Plus concentré ne veut pas dire plus efficace : une tolérance durable bat les pourcentages extrêmes.',
    ],
    sections: [
      {
        heading: 'Référentiel des actifs majeurs',
        paragraphs: [
          'Concentrez votre budget sur des formules stables, bien dosées et adaptées à votre tolérance.',
        ],
        table: {
          headers: ['Actif', 'Action principale', 'Moment & précaution'],
          rows: [
            { label: 'SPF 30–50 (UVA/UVB)', value: 'Prévient taches, vieillissement, cancers', note: 'Chaque matin en dernière étape (2 doigts)' },
            { label: 'Vitamine C (10–20 %)', value: 'Éclat, antioxydant, soutien collagène', note: 'Le matin sous le SPF ; flacon opaque' },
            { label: 'Niacinamide (2–5 %)', value: 'Barrière, pores, sébum, rougeurs', note: 'Matin ou soir, très polyvalent' },
            { label: 'Rétinol / Rétinal', value: 'Renouvellement cellulaire, grain, rides', note: 'Le soir uniquement ; éviter en grossesse' },
            { label: 'Acide salicylique (BHA)', value: 'Désobstrue les pores (liposoluble)', note: '1 à 3 soirs/semaine (points noirs)' },
            { label: 'AHA (glycolique/lactique)', value: 'Exfoliation surface, éclat, texture', note: 'Le soir, jamais le même soir que le rétinol' },
            { label: 'Acide hyaluronique / Glycérine', value: 'Humectants (retiennent l’eau)', note: 'Appliquer sur peau légèrement humide' },
          ],
        },
      },
    ],
    mistakes: [
      'Superposer rétinol, AHA et BHA le même soir, provoquant une brûlure de la barrière.',
      'Utiliser un sérum vitamine C devenu brun foncé (signe d’oxydation et perte d’efficacité).',
      'Appliquer des acides exfoliants le soir sans porter de SPF le lendemain matin.',
    ],
    bestPractices: [
      'Séparer les actifs forts en alternance (ex. soir 1 : exfoliant, soir 2 : rétinol, soirs 3–4 : réparation).',
      'Protéger les zones fragiles (coins du nez, contour des lèvres) avec un baume avant le rétinol.',
      'Vérifier la liste INCI : les cinq premiers ingrédients constituent souvent l’essentiel de la formule.',
    ],
    checklist: [
      'Vérifier la présence d’un SPF quotidien large spectre UVA/UVB.',
      'Contrôler la couleur et la date d’ouverture de vos sérums antioxydants.',
      'Ne pas dépasser 2 actifs puissants simultanés dans une même routine.',
      'Utiliser un planning hebdomadaire d’alternance si vous employez des acides ou du rétinol.',
    ],
    relatedIds: ['bea-routines', 'bea-barriere-peau', 'bea-cheveux'],
  },
  {
    id: 'bea-routines',
    domain: 'beaute',
    code: 'B03',
    title: 'Ordre d’application et routines matin/soir',
    subtitle: 'Du plus fluide au plus riche : la logique simple pour maximiser l’absorption de chaque soin.',
    level: 'Fondamental',
    readMinutes: 5,
    summary: 'La règle universelle de superposition, le double nettoyage et la routine minimaliste efficace.',
    lead: 'Une excellente routine tient en trois ou quatre gestes constants. Appliqués dans le mauvais ordre, les meilleurs actifs ne traversent pas le film occlusif d’une huile ou d’une crème épaisse.',
    keyTakeaways: [
      'Matin = Protéger (nettoyer en douceur ou rincer, hydrater/antioxydant, SPF).',
      'Soir = Nettoyer et réparer (démaquiller/nettoyer, actif ciblé, crème nourrissante).',
      'Superposer toujours de la texture la plus aqueuse à la plus riche/occlusive.',
    ],
    sections: [
      {
        heading: 'La séquence idéale matin et soir',
        paragraphs: [
          'L’ordre suit simplement la viscosité des produits, avec quelques secondes d’absorption entre deux couches.',
        ],
        table: {
          headers: ['Étape', 'Routine Matin', 'Routine Soir'],
          rows: [
            { label: '01', value: 'Eau tiède ou nettoyant ultra-doux', note: 'Double nettoyage (huile/baume puis gel doux) si SPF/maquillage' },
            { label: '02', value: 'Brume / sérum aqueux (vitamine C ou HA)', note: 'Sérum hydratant ou actif ciblé (rétinol / acide)' },
            { label: '03', value: 'Crème hydratante adaptée', note: 'Crème réparatrice riche en céramides' },
            { label: '04', value: 'Protection solaire SPF 30–50 (indispensable)', note: 'Option : fine couche de baume sur zones très sèches' },
          ],
        },
      },
    ],
    mistakes: [
      'Appliquer une huile végétale avant un sérum aqueux (le sérum ne pénètre plus).',
      'Mélanger son SPF directement dans sa crème hydratante ou son fond de teint (réduit drastiquement la protection).',
      'Oublier le cou, le décolleté et le dos des mains dans l’application du SPF.',
    ],
    bestPractices: [
      'La règle des deux doigts de longueur de crème solaire assure un dosage réaliste pour le visage et le cou.',
      'La régularité sur 8 à 12 semaines compte infiniment plus que le nombre de flacons.',
      'Nettoyer sa taie d’oreiller une fois par semaine limite la prolifération bactérienne.',
    ],
    checklist: [
      'Ranger ses produits dans l’ordre exact d’application pour simplifier le geste.',
      'Respecter la séparation nette entre hydratant et SPF.',
      'Retirer soigneusement SPF et maquillage chaque soir.',
      'Suivre une routine constante au moins 8 semaines avant de juger ses effets.',
    ],
    relatedIds: ['bea-actifs', 'bea-barriere-peau', 'bea-parfums-marketing'],
  },
  {
    id: 'bea-maquillage-soustons',
    domain: 'beaute',
    code: 'B04',
    title: 'Bases du maquillage, sous-tons et finitions',
    subtitle: 'Obtenir un teint naturel et lumineux qui tient toute la journée sans effet masque.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Préparation de la peau, choix exact du fond de teint (chaud, froid, neutre, olive) et équilibre des textures.',
    lead: 'Un maquillage réussi commence dix minutes avant le pinceau : si la peau est mal préparée ou le sous-ton erroné, même le fond de teint le plus cher marquera les zones sèches ou paraîtra gris ou orangé.',
    keyTakeaways: [
      'Tester un fond de teint sur la ligne de la mâchoire (et attendre 5 minutes pour l’oxydation).',
      'Éviter d’empiler silicone lourd sur crème très grasse (effet peluchage).',
      'Placer la couvrance uniquement là où elle est utile plutôt que sur tout le visage.',
    ],
    sections: [
      {
        heading: 'Repérer son sous-ton pour le teint',
        paragraphs: [
          'La hauteur de ton (claire, moyenne, mate, foncée) est différente du sous-ton (la nuance de fond qui ne change jamais avec le bronzage).',
        ],
        table: {
          headers: ['Sous-ton', 'Indices fréquents', 'Nuance à choisir'],
          rows: [
            { label: 'Froid (C / Pink)', value: 'Tendances rosées, veines bleues/violettes', note: 'Bases rosées ou neutres fraîches' },
            { label: 'Chaud (W / Golden)', value: 'Teint doré/pêche, veines plutôt vertes', note: 'Bases dorées, jaunes ou pêche' },
            { label: 'Neutre (N)', value: 'Équilibre subtil chaud/froid', note: 'Bases neutres sans dominante forte' },
            { label: 'Olive (O)', value: 'Légère nuance vert-doré ou cendrée', note: 'Bases olive dédiées (évite l’effet rose/orange)' },
          ],
        },
      },
      {
        heading: 'Équilibrer les finitions',
        paragraphs: [
          'L’alternance entre mat velouté et satiné donne du relief naturel au visage.',
        ],
        bullets: [
          'Poudrer légèrement uniquement la zone T (ailes du nez, centre du front, menton).',
          'Appliquer le blush crème avant la poudre, et la poudre bronzante sèche sur base fixée.',
          'Brosser les sourcils vers le haut avant de combler seulement les petits vides.',
        ],
      },
    ],
    mistakes: [
      'Choisir sa teinte de fond de teint sur le dos de la main sous l’éclairage jaune d’un magasin.',
      'Appliquer une couche épaisse de correcteur sous les yeux (migre inévitablement dans les plis).',
      'Poudrer généreusement l’intégralité du visage, ce qui éteint la luminosité.',
    ],
    bestPractices: [
      'Attendre 5 à 10 minutes entre le SPF et le teint pour éviter les peluches.',
      'Vérifier son rendu à la lumière naturelle du jour près d’une fenêtre.',
      'Laver ses pinceaux et éponges chaque semaine au savon doux.',
    ],
    checklist: [
      'Vérifier la compatibilité entre la teinte actuelle et votre mâchoire à la lumière du jour.',
      'Réserver la poudre libre aux zones de brillance ciblées.',
      'Travailler le correcteur par fines couches localisées.',
      'Nettoyer vos outils d’application régulièrement.',
    ],
    relatedIds: ['mod-couleurs', 'bea-barriere-peau', 'bea-routines'],
  },
  {
    id: 'bea-cheveux',
    domain: 'beaute',
    code: 'B05',
    title: 'Soins capillaires : cuir chevelu et porosité',
    subtitle: 'Traiter la racine et les longueurs comme deux besoins différents pour retrouver brillance et force.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Diagnostic de porosité, équilibre hydratation/protéines, protection thermique et choix des soins.',
    lead: 'Le cuir chevelu est une extension de la peau du visage ; les longueurs, elles, sont une fibre morte qu’il faut protéger mécaniquement et chimiquement. Comprendre sa porosité évite les soins qui alourdissent sans nourrir.',
    keyTakeaways: [
      'Le shampoing lave le cuir chevelu ; l’après-shampoing et le masque traitent uniquement les longueurs.',
      'La porosité détermine la capacité de la fibre à absorber et retenir l’eau.',
      'La chaleur élevée (> 180 °C) sans protecteur thermique brise irréversiblement la kératine.',
    ],
    sections: [
      {
        heading: 'Adapter les soins à la porosité',
        paragraphs: [
          'La porosité dépend de l’ouverture des écailles (cuticules) entourant le cheveu.',
        ],
        table: {
          headers: ['Porosité', 'Comportement', 'Stratégie efficace'],
          rows: [
            { label: 'Faible', value: 'Sèche lentement, l’eau perle en surface', note: 'Textures légères, chaleur douce pour ouvrir les écailles' },
            { label: 'Moyenne', value: 'S’hydrate facilement, bonne tenue', note: 'Équilibre simple hydratation et soin léger' },
            { label: 'Forte', value: 'Absorbe vite mais sèche/frisote très vite', note: 'Protéines, beurres légers, rinçage frais pour refermer' },
          ],
        },
      },
      {
        heading: 'Trois réflexes pour préserver la fibre',
        paragraphs: [
          'La casse mécanique représente une part majeure de la perte de longueur apparente.',
        ],
        bullets: [
          'Essorer doucement dans une serviette microfibre ou un tee-shirt en coton (jamais frotter).',
          'Démêler progressivement en commençant toujours par les pointes puis en remontant.',
          'Limiter la chaleur des outils coiffants à 160–180 °C maximum avec un soin thermoprotecteur.',
        ],
      },
    ],
    mistakes: [
      'Appliquer du masque riche directement sur les racines (étouffe et graisse immédiatement).',
      'Frotter vivement les pointes avec du shampoing à chaque lavage.',
      'Dormir les cheveux mouillés et noués serrés (la fibre humide est très vulnérable).',
    ],
    bestPractices: [
      'Effectuer un shampoing clarifiant doux une fois par mois pour éliminer les résidus accumulés.',
      'Protéger ses cheveux la nuit (tresse lâche, chouchou en soie ou taie en satin/soie).',
      'Couper quelques millimètres de pointes dès l’apparition de fourches pour éviter qu’elles ne remontent.',
    ],
    checklist: [
      'Identifier votre niveau de porosité (temps de séchage et réaction aux huiles).',
      'Appliquer désormais l’après-shampoing uniquement à partir des mi-longueurs.',
      'Utiliser systématiquement un protecteur thermique avant brushing ou fer.',
      'Démêler de bas en haut avec un outil doux.',
    ],
    relatedIds: ['bea-barriere-peau', 'bea-actifs', 'mod-matieres'],
  },
];

// Cross-reference alias helper for clean imports
export const BEAUTE_PARFUM_NOTE: Guide = {
  id: 'bea-parfums-marketing',
  domain: 'beaute',
  code: 'B06',
  title: 'Parfumerie : pyramide olfactive et concentrations',
  subtitle: 'Choisir et porter un parfum avec justesse selon la tenue, les saisons et les matières.',
  level: 'Fondamental',
  readMinutes: 5,
  summary: 'Notes de tête, cœur et fond ; différences entre eau de cologne, toilette, parfum et extrait.',
  lead: 'Un parfum évolue dans le temps comme un morceau de musique : les molécules les plus légères s’envolent en quelques minutes tandis que les bois et résines restent plusieurs heures sur la peau.',
  keyTakeaways: [
    'Attendre au moins 30 minutes sur peau pour juger l’accord véritable (cœur et fond).',
    'Ne jamais frotter ses poignets ensemble : cela réchauffe et écrase les notes de tête.',
    'La concentration indique la richesse en huiles aromatiques, pas nécessairement la supériorité.',
  ],
  sections: [
    {
      heading: 'Comprendre la pyramide olfactive',
      paragraphs: [
        'Chaque composition s’articule en trois strates complémentaires selon la volatilité des molécules.',
      ],
      table: {
        headers: ['Strate', 'Durée', 'Exemples typiques'],
        rows: [
          { label: 'Notes de tête', value: '15 à 30 min', note: 'Agrumes (bergamote, citron), herbes fraîches' },
          { label: 'Notes de cœur', value: '2 à 4 heures', note: 'Fleurs (iris, jasmin, rose), épices douces' },
          { label: 'Notes de fond', value: '4 à 12+ heures', note: 'Bois (cèdre, santal), muscs, ambre, vanille' },
        ],
      },
    },
    {
      heading: 'Les grandes concentrations',
      paragraphs: [
        'Les fourchettes varient selon les maisons mais donnent un repère fiable de tenue et de sillage.',
      ],
      bullets: [
        'Eau de Cologne (2 à 5 %) : fraîche, volatile, idéale après la douche ou par forte chaleur.',
        'Eau de Toilette (5 à 15 %) : aérienne, parfaite au quotidien et au bureau.',
        'Eau de Parfum (15 à 20 %) : équilibrée, tenue soutenue du matin au soir.',
        'Extrait de Parfum (20 à 35 %) : rond, intense, se porte avec parcimonie sur les points de pulsation.',
      ],
    },
  ],
  mistakes: [
    'Acheter un flacon uniquement après 10 secondes sur une mouillette en papier.',
    'Conserver ses flacons dans une salle de bain chaude et humide en plein soleil.',
    'Surdoser un parfum très ambré dans un espace clos ou au travail.',
  ],
  bestPractices: [
    'Stocker ses parfums à l’abri de la lumière et des écarts de température.',
    'Hydrater la peau sans parfum avant vaporisation pour prolonger naturellement la tenue.',
    'Tester au maximum 3 parfums par visite pour éviter la saturation olfactive.',
  ],
  checklist: [
    'Tester tout futur parfum sur peau pendant une demi-journée avant achat.',
    'Déplacer vos flacons hors du rebord de fenêtre ou de la douche.',
    'Adapter la concentration à la saison (plus frais l’été, plus boisé l’hiver).',
    'Appliquer sans frotter sur les zones chaudes (cou, poignets, creux des coudes).',
  ],
  relatedIds: ['mkt-branding', 'bea-routines', 'mod-histoire-styles'],
};
