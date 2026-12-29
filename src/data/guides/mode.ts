import type { Guide } from '../../types';

export const MODE_GUIDES: Guide[] = [
  {
    id: 'mod-proportions',
    domain: 'mode',
    code: 'D01',
    title: 'Proportions, coupes et règle des tiers',
    subtitle: 'Comprendre pourquoi une tenue simple paraît immédiatement élégante et équilibrée.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Silhouette, points d’ancrage, jeu de volumes et impact immédiat d’une retouche réussie.',
    lead: 'Le style tient rarement au prix d’une pièce : il repose à 80 % sur les proportions et le tombé. Deux vêtements très simples deviennent remarquables lorsque leurs longueurs et leurs volumes dialoguent harmonieusement.',
    keyTakeaways: [
      'La règle des tiers (1/3 en haut, 2/3 en bas — ou l’inverse) est plus dynamique qu’une coupe 50/50.',
      'Équilibrer les volumes : pièce ample en bas = haut plus ajusté ou structuré (et inversement).',
      'La couture d’épaule, la longueur de manche et l’ourlet déterminent instantanément la qualité perçue.',
    ],
    sections: [
      {
        heading: 'Construire une silhouette équilibrée',
        paragraphs: [
          'L’œil humain lit une tenue comme une architecture verticale. Marquer naturellement la taille haute ou montrer légèrement la cheville ou le poignet crée une ligne plus nette.',
        ],
        table: {
          headers: ['Principe', 'Réglage concret', 'Effet visuel'],
          rows: [
            { label: 'Proportion 1/3 – 2/3', value: 'Haut rentré ou court + pantalon taille haute', note: 'Allonge la jambe et structure la posture' },
            { label: 'Contraste de volumes', value: 'Manteau oversize + jean droit ou cigarette', note: 'Évite l’effet massif ou négligé' },
            { label: 'Points de respiration', value: 'Manches retroussées, col ouvert en V', note: 'Allège une tenue sombre ou couvrante' },
          ],
        },
      },
      {
        heading: 'Les trois retouches à fort impact',
        paragraphs: [
          'Un vêtement abordable retouché à votre corps surpassera presque toujours une pièce de luxe mal ajustée.',
        ],
        bullets: [
          'Ourlet de pantalon : léger pli simple (break léger) ou bord net frôlant la chaussure.',
          'Longueur de manche de veste : laisser dépasser 1 à 1,5 cm de poignet de chemise.',
          'Cintrage léger à la taille sur une veste ou un manteau : transforme instantanément la stature.',
        ],
      },
    ],
    mistakes: [
      'Couper la silhouette exactement au milieu (tunique longue + pantalon long sans marquer la taille).',
      'Acheter une veste dont les épaules tombent ou tirent (c’est la retouche la plus coûteuse et risquée).',
      'Accumuler trois pièces très larges sans aucune ligne structurée.',
    ],
    bestPractices: [
      'Vérifier les épaules et la longueur d’entrejambe en premier lors de chaque essayage.',
      'Jouer avec le tombé : rentrer partiellement le devant d’un pull ou d’une chemise suffit à changer le ratio.',
      'Photographier ses tenues réussies pour identifier ses propres proportions idéales.',
    ],
    checklist: [
      'Contrôler l’alignement des coutures d’épaule sur vos vestes favorites.',
      'Identifier 2 pantalons dont l’ourlet mérite une retouche simple.',
      'Tester la règle des 1/3 – 2/3 sur une tenue habituelle.',
      'Équilibrer au moins un contraste de volume ou de texture.',
    ],
    relatedIds: ['mod-capsule', 'mod-couleurs', 'mod-matieres'],
  },
  {
    id: 'mod-matieres',
    domain: 'mode',
    code: 'D02',
    title: 'Reconnaître les matières nobles et leur qualité',
    subtitle: 'Lire une étiquette de composition, évaluer un grammage et choisir des tissus qui durent.',
    level: 'Intermédiaire',
    readMinutes: 7,
    summary: 'Laine, cachemire, lin, soie, coton peigné et synthétiques : propriétés, grammages et entretien.',
    lead: 'Le toucher ne suffit pas toujours : certains polyesters imitent brièvement la laine ou la soie en magasin avant de boulocher ou de retenir les odeurs. L’étiquette de composition révèle la vraie vie du vêtement.',
    keyTakeaways: [
      'Privilégier les fibres naturelles (laine, coton, lin, soie) ou artificielles respirantes (lyocell/Tencel).',
      'Plus le grammage (GSM) est élevé sur un tee-shirt en coton (180–240 g/m²), meilleur est le tombé.',
      'Aérer et brosser la laine vaut mieux que de la laver trop souvent.',
    ],
    sections: [
      {
        heading: 'Guide pratique des principales fibres',
        paragraphs: [
          'Chaque fibre répond à une saison et à un usage précis. Les mélanges intelligents (ex. 80 % laine, 20 % polyamide sur des chaussettes) renforcent la solidité.',
        ],
        table: {
          headers: ['Matière', 'Atout majeur', 'Point de vigilance'],
          rows: [
            { label: 'Laine vierge / mérinos', value: 'Thermorégulatrice, anti-odeur, infroissable', note: 'Lavage froid rare, séchage à plat' },
            { label: 'Lin (Europe de l’Ouest)', value: 'Respirant, solide, se bonifie au lavage', note: 'Se froisse naturellement (partie du charme)' },
            { label: 'Soie de mûrier', value: 'Lustre doux, thermorégulatrice, fluide', note: 'Sensible à la transpiration et à la chaleur' },
            { label: 'Coton peigné', value: 'Doux, résistant, facile d’entretien', note: 'Chercher un grammage ≥ 180 g/m² pour les tees' },
            { label: 'Polyester / Acrylique', value: 'Peu coûteux, séchage rapide (sport)', note: 'Retient les odeurs, bouloche, peu respirant' },
          ],
        },
      },
      {
        heading: 'Cinq indices de confection sérieuse',
        paragraphs: [
          'Retournez le vêtement avant d’acheter : l’envers ne ment jamais.',
        ],
        bullets: [
          'Coutures denses et droites sans fils qui dépassent.',
          'Boutons en nacre, corne ou corozo (plutôt que plastique fin), solidement cousus en croix.',
          'Doublure en cupro ou viscose respirante plutôt qu’en polyester brillant étouffant.',
          'Raccords de motifs alignés sur les coutures latérales (carreaux, rayures).',
          'Marge d’ourlet intérieure généreuse permettant une future retouche.',
        ],
      },
    ],
    mistakes: [
      'Acheter un pull « cachemire » fin et duveteux à bas prix (fibres courtes qui boulochent en 3 ports).',
      'Passer systématiquement les vêtements au sèche-linge, ce qui casse les fibres.',
      'Stocker une veste structurée sur un cintre en fil fin qui déforme l’épaule.',
    ],
    bestPractices: [
      'Laisser reposer ses lainages 24 heures entre deux ports sur un cintre large.',
      'Utiliser un défroisseur vapeur plutôt qu’un fer brûlant sur la laine et la soie.',
      'Conserver un peigne anti-bouloche pour prolonger la vie des mailles naturelles.',
    ],
    checklist: [
      'Vérifier l’étiquette de composition sur vos 5 pièces les plus portées.',
      'Identifier les vestes et manteaux nécessitant un cintre large à épaules moulées.',
      'Séparer le lavage délicat à froid de la lessive classique.',
      'Tester la densité d’un tissu face à la lumière avant un futur achat.',
    ],
    relatedIds: ['mod-capsule', 'mod-proportions', 'mkt-mix-pricing'],
  },
  {
    id: 'mod-couleurs',
    domain: 'mode',
    code: 'D03',
    title: 'Harmonies de couleurs et colorimétrie',
    subtitle: 'Associer les teintes sans effort grâce au cercle chromatique et à son sous-ton de peau.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Monochrome, analogique, complémentaire et distinction des sous-tons froids, chauds ou neutres.',
    lead: 'Le noir n’est pas toujours la couleur la plus flatteuse : selon la carnation, le marine profond, l’anthracite, le chocolat ou l’écru illuminent souvent davantage le visage. Comprendre les harmonies évite les achats qui restent au placard.',
    keyTakeaways: [
      'Associer maximum trois teintes dans une tenue (dont une dominante neutre).',
      'Le monochrome (camaïeu d’une même couleur) fonctionne à condition de varier les textures.',
      'La couleur la plus importante est celle située juste sous le visage (haut, écharpe, col).',
    ],
    sections: [
      {
        heading: 'Quatre règles d’association infaillibles',
        paragraphs: [
          'Appuyez-vous sur le cercle chromatique pour sortir des combinaisons répétitives.',
        ],
        table: {
          headers: ['Harmonie', 'Principe', 'Exemple réussi'],
          rows: [
            { label: 'Monochrome', value: 'Nuances d’une même couleur', note: 'Gris perle, anthracite et laine flanelle' },
            { label: 'Analogique', value: 'Teintes voisines du cercle', note: 'Vert sauge, olive et marine doux' },
            { label: 'Complémentaire', value: 'Contraste opposé dosé', note: 'Marine profond + accent camel ou rouille' },
            { label: 'Neutre + Accent', value: 'Base 90 % neutre + 1 touche vive', note: 'Tenue écru/noir + écharpe bordeaux' },
          ],
        },
      },
      {
        heading: 'Identifier son sous-ton en deux minutes',
        paragraphs: [
          'Observez votre visage à la lumière naturelle du jour, sans maquillage.',
        ],
        bullets: [
          'Sous-ton froid : les teintes argentées, le blanc pur, le bleu marine, le gris et les roses froids illuminent le teint.',
          'Sous-ton chaud : l’or, le crème, le camel, l’olive, le chocolat et la terre cuite réchauffent la peau.',
          'Sous-ton neutre : la majorité des teintes fonctionnent avec équilibre, en jouant surtout sur l’intensité (pastel vs profond).',
        ],
      },
    ],
    mistakes: [
      'Mélanger deux teintes très proches mais légèrement décalées (ex. blanc optique et blanc cassé terne).',
      'Porter une couleur très saturée si l’on possède des traits doux et peu contrastés.',
      'Acheter une pièce coup de cœur qui ne s’accorde avec aucun bas de son vestiaire.',
    ],
    bestPractices: [
      'Considérer le denim brut, le marine, le camel, le gris moyen et l’écru comme des ponts universels.',
      'Utiliser les chaussures et la ceinture comme rappel discret pour unifier une silhouette.',
      'Tester une couleur douteuse en l’éloignant du visage (sac, pantalon, chaussures).',
    ],
    checklist: [
      'Faire le test or vs argent devant une fenêtre à la lumière naturelle.',
      'Définir 2 neutres principaux servant de socle à votre garde-robe.',
      'Choisir 1 à 2 couleurs d’accent cohérentes avec ces neutres.',
      'Vérifier avant chaque achat qu’une pièce crée au moins 3 tenues existantes.',
    ],
    relatedIds: ['bea-maquillage-soustons', 'mod-capsule', 'mkt-branding'],
  },
  {
    id: 'mod-capsule',
    domain: 'mode',
    code: 'D04',
    title: 'Construire une garde-robe capsule polyvalente',
    subtitle: 'Posséder moins de pièces mais multiplier les tenues réussies chaque matin.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'La règle des 3 combinaisons, socle essentiel par saison et stratégie d’achat raisonnée.',
    lead: 'Une armoire pleine qui donne l’impression de n’avoir rien à mettre souffre d’un manque de cohérence, pas de volume. Un vestiaire capsule articule des basiques irréprochables autour de quelques pièces de caractère.',
    keyTakeaways: [
      'Chaque haut doit pouvoir s’associer avec au moins trois bas existants.',
      'Établir un ratio d’environ 75 % d’essentiels durables et 25 % de pièces expressives.',
      'Calculer le coût par port pour évaluer la vraie valeur d’un vêtement.',
    ],
    sections: [
      {
        heading: 'Socle universel de 15 pièces (hors sous-vêtements et sport)',
        paragraphs: [
          'Adaptable à tout style personnel, ce socle couvre le quotidien, le travail et les sorties.',
        ],
        bullets: [
          'Hauts (5) : tee-shirt blanc épais, tee-shirt sombre, chemise oxford ou popeline, maille col rond mérinos, maille texturée.',
          'Bas (4) : denim brut droit, pantalon en laine ou chino fluide, pantalon clair (écru ou sable), pièce saisonnière (short ou jupe structurée).',
          'Couches (3) : blazer structuré ou surchemise, blouson court mi-saison, manteau long en laine.',
          'Chaussures (3) : baskets minimalistes en cuir, bottines ou mocassins élégants, paire de saison.',
        ],
      },
      {
        heading: 'Évaluer le coût par port',
        paragraphs: [
          'Un manteau durable porté trois hivers coûte souvent moins cher à l’usage qu’une pièce éphémère remplacée chaque année.',
        ],
        formula: {
          label: 'Formule de valeur réelle',
          expression: 'Coût par port = Prix d’achat (+ retouches) / Nombre estimé de ports',
          explanation: 'Un manteau à 300 € porté 150 fois revient à 2 € par port, contre 15 € pour un vêtement de fête à 60 € porté 4 fois.',
        },
      },
    ],
    mistakes: [
      'Acheter en double des pièces identiques au lieu de combler les vraies lacunes.',
      'Choisir ses vêtements pour une vie fantasmée plutôt que son emploi du temps réel.',
      'Céder aux achats impulsifs pendant les soldes sur des articles jamais repérés avant.',
    ],
    bestPractices: [
      'Attendre 48 heures (ou 7 jours pour un gros achat) avant de valider le panier.',
      'Tourner ses cintres à l’envers en début de saison pour repérer objectivement ce qui n’est jamais porté.',
      'Investir en priorité sur les pièces au contact quotidien (manteau, chaussures en cuir, jean).',
    ],
    checklist: [
      'Inventorier vos 10 tenues réellement portées le plus souvent.',
      'Repérer 2 manques concrets (ex. chaussure de pluie élégante, chemise respirante).',
      'Mettre en place une règle d’attente de 48 h avant tout nouvel achat.',
      'Entretenir et réparer vos essentiels favoris avant de remplacer.',
    ],
    relatedIds: ['mod-proportions', 'mod-matieres', 'mod-couleurs'],
  },
  {
    id: 'mod-histoire-styles',
    domain: 'mode',
    code: 'D05',
    title: 'Grandes familles stylistiques et signature personnelle',
    subtitle: 'Comprendre les codes du vestiaire classique, minimaliste, workwear ou tailoring pour affirmer son allure.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Origines des styles majeurs et méthode simple en 3 mots pour définir son identité vestimentaire.',
    lead: 'Les tendances tournent en cycles de vingt ans, mais les grandes familles de style restent stables. Connaître leurs codes permet d’emprunter avec goût sans jamais tomber dans le déguisement.',
    keyTakeaways: [
      'Un style personnel cohérent se résume souvent à trois mots directeurs (ex. structuré, fluide, naturel).',
      'La plupart des silhouettes modernes résultent du mélange équilibré de deux univers.',
      'L’allure vient autant des détails (chaussures, lunettes, sac, coiffure) que des vêtements eux-mêmes.',
    ],
    sections: [
      {
        heading: 'Cinq grandes familles de référence',
        paragraphs: [
          'Observez quels codes reviennent naturellement dans les tenues où vous vous sentez le plus à l’aise.',
        ],
        table: {
          headers: ['Famille', 'Pièces signatures', 'Origine / Esprit'],
          rows: [
            { label: 'Minimaliste', value: 'Lignes pures, coupes nettes, neutres', note: 'Architecture moderne et discrétion absolue' },
            { label: 'Tailoring / Sartorial', value: 'Blazer, pantalon à pinces, chemise', note: 'Héritage tailleur, posture et structure' },
            { label: 'Workwear', value: 'Veste de travail, toile épaisse, denim brut', note: 'Durabilité utilitaire et patine du temps' },
            { label: 'Ivy / Preppy', value: 'Mocassins, maille torsadée, oxford', note: 'Décontraction cultivée et contrastes subtils' },
            { label: 'Avant-garde / Éditorial', value: 'Volumes sculpturaux, asymétrie, noir', note: 'Expression conceptuelle et recherche textile' },
          ],
        },
      },
    ],
    mistakes: [
      'Adopter un total look caricatural qui donne un air de costume de scène.',
      'Suivre chaque micro-tendance virale qui se démode avant la fin du trimestre.',
      'Négliger l’état des chaussures et des accessoires qui ancrent toute la silhouette.',
    ],
    bestPractices: [
      'Choisir 3 adjectifs : 1 lié à la coupe/énergie, 1 à la praticité, 1 à la touche personnelle.',
      'Tester un style en une seule pièce facile (ex. une surchemise workwear sur une base minimaliste).',
      'Créer un dossier discret d’inspirations puis analyser les points communs récurrents.',
    ],
    checklist: [
      'Identifier 2 familles de style qui vous attirent naturellement.',
      'Formuler votre boussole stylistique personnelle en 3 mots.',
      'Vérifier que vos accessoires soutiennent cette direction.',
      'Écarter les tendances qui ne respectent pas au moins 2 de vos 3 mots.',
    ],
    relatedIds: ['mod-proportions', 'mod-capsule', 'mkt-branding'],
  },
];
