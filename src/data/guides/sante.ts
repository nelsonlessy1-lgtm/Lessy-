import type { Guide } from '../../types';

export const SANTE_GUIDES: Guide[] = [
  {
    id: 'san-sommeil',
    domain: 'sante',
    code: 'S01',
    title: 'Retrouver un sommeil réparateur et une énergie stable',
    subtitle: 'Les réglages simples de lumière, d’horaires et de caféine qui améliorent radicalement vos journées.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Ancrer son horloge biologique pour s’endormir plus vite, mieux mémoriser et éviter la fatigue permanente.',
    lead: 'Le sommeil n’est pas du temps perdu : c’est l’atelier nocturne où le cerveau consolide la mémoire, régule les émotions et répare le corps. La plupart des problèmes de concentration ou d’irritabilité commencent par une dette de sommeil silencieuse.',
    keyTakeaways: [
      'La lumière naturelle du matin et la régularité de l’heure de réveil pèsent plus que tout gadget.',
      'La caféine prise trop tard dégrade la profondeur du sommeil même si vous vous endormez vite.',
      'Un sas de décompression de 30 minutes sans écran stimulant prépare naturellement le repos.',
    ],
    sections: [
      {
        heading: 'Les quatre repères de l’horloge biologique',
        paragraphs: [
          'Ces gestes gratuits alignent votre rythme naturel sans complément ni matériel coûteux.',
        ],
        table: {
          headers: ['Moment', 'Repère simple', 'Effet'],
          rows: [
            { label: 'Au réveil', value: '10 à 20 min de lumière du jour', note: 'Signale au cerveau le début de la journée et prépare le sommeil du soir' },
            { label: 'Après-midi', value: 'Couper la caféine 8 à 10 h avant le coucher', note: 'Préserve le sommeil profond réparateur' },
            { label: 'Soirée', value: 'Lumières douces + pièce fraîche et sombre', note: 'Facilite la baisse de vigilance naturelle' },
            { label: 'Horaires', value: 'Réveil stable (écart max ~1 h)', note: 'Réduit la sensation de « gueule de bois » le lundi matin' },
          ],
        },
      },
      {
        heading: 'Si vous tournez dans votre lit',
        paragraphs: [
          'Rester éveillé à fixer le plafond associe le lit au stress. Après environ 20 minutes sans sommeil, levez-vous dans une lumière tamisée, lisez quelques pages papier calmes puis retournez vous coucher dès que la fatigue revient.',
        ],
      },
    ],
    mistakes: [
      'Scroller au lit juste sous les yeux avant de fermer les paupières.',
      'Multiplier les siestes tardives et longues qui décalent toute la nuit.',
      'Compter uniquement sur le café et le sucre pour compenser des nuits écourtées.',
    ],
    bestPractices: [
      'Utiliser un réveil simple et laisser le téléphone charger hors de portée du lit.',
      'Écrire sur papier ses soucis du lendemain pour vider son esprit avant de dormir.',
      'Consulter un professionnel de santé en cas d’insomnie persistante ou de ronflements sévères.',
    ],
    checklist: [
      'S’exposer à la lumière naturelle dès la première heure après le réveil.',
      'Fixer une heure limite quotidienne pour le café, le thé noir et les boissons énergisantes.',
      'Poser ses écrans 30 minutes avant de dormir.',
      'Garder la même heure de réveil pendant 7 jours consécutifs pour sentir la différence.',
    ],
    relatedIds: ['san-stress', 'san-nutrition', 'pro-deep-work'],
  },
  {
    id: 'san-nutrition',
    domain: 'sante',
    code: 'S02',
    title: 'Manger simplement pour nourrir son cerveau et son corps',
    subtitle: 'Des repères réalistes sans régime extrême ni privation pour garder une énergie régulière toute la journée.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Composer une assiette équilibrée, éviter les coups de barre sucrés et s’hydrater sans obsession.',
    lead: 'Bien manger n’a pas besoin d’être compliqué ni hors de prix. Revenir à des aliments simples et peu transformés stabilise l’humeur, évite le coup de fatigue de 15 heures et soutient durablement la santé.',
    keyTakeaways: [
      'Chaque repas principal gagne à réunir protéines, fibres (légumes/fruits) et énergie lente.',
      'Les sucres rapides isolés provoquent un pic puis une chute brutale de concentration.',
      'La régularité et le plaisir comptent beaucoup plus que la perfection sur une seule journée.',
    ],
    sections: [
      {
        heading: 'La règle visuelle de l’assiette simple',
        paragraphs: [
          'Sans peser ni compter chaque calorie, cette répartition fonctionne avec presque toutes les cuisines du monde.',
        ],
        table: {
          headers: ['Part', 'Famille', 'Exemples accessibles'],
          rows: [
            { label: 'La moitié', value: 'Légumes & végétaux', note: 'Légumes cuits ou crus, salades, tomates, carottes, feuilles vertes' },
            { label: 'Un quart', value: 'Protéines', note: 'Œufs, poisson, poulet, haricots, lentilles, pois chiches, yaourt nature' },
            { label: 'Un quart', value: 'Féculents complets / lents', note: 'Riz, patate douce, mil, manioc, pâtes complètes, pain complet' },
          ],
        },
      },
      {
        heading: 'Hydratation et organisation',
        paragraphs: [
          'Une légère déshydratation suffit à provoquer maux de tête et baisse d’attention. Garder une bouteille d’eau visible à côté de son bureau reste la méthode la plus fiable.',
        ],
        bullets: [
          'Manger des protéines au premier repas réduit nettement les envies de sucre l’après-midi.',
          'Préparer une portion double lors du dîner règle sans effort le déjeuner du lendemain.',
          'Privilégier l’eau et les fruits entiers plutôt que les sodas et jus sucrés au quotidien.',
        ],
      },
    ],
    mistakes: [
      'Sauter tous ses repas puis craquer le soir sur des aliments ultra-transformés.',
      'Suivre des régimes restrictifs impossibles à tenir plus de trois semaines.',
      'Boire ses calories en continu via des boissons très sucrées.',
    ],
    bestPractices: [
      'Cuisiner simple 5 jours sur 7 et savourer ses repas plaisir sans culpabilité.',
      'Manger plus lentement et éloigné des écrans pour mieux écouter la satiété.',
      'Lire brièvement la liste d’ingrédients : plus elle est courte et compréhensible, mieux c’est.',
    ],
    checklist: [
      'Ajouter une vraie source de protéines et de fibres à son repas principal.',
      'Garder une carafe ou gourde d’eau à portée de vue pendant la journée.',
      'Prévoir une collation simple (fruit, poignée d’arachides/amandes, yaourt).',
      'Réduire progressivement les boissons sucrées du quotidien.',
    ],
    relatedIds: ['san-sommeil', 'san-mouvement', 'san-stress'],
  },
  {
    id: 'san-mouvement',
    domain: 'sante',
    code: 'S03',
    title: 'Bouger durablement même avec un agenda chargé',
    subtitle: 'Protéger son cœur, sa posture et son moral grâce à un minimum intelligent et régulier.',
    level: 'Fondamental',
    readMinutes: 5,
    summary: 'Marche active, renforcement simple au poids du corps et lutte contre la sédentarité assise.',
    lead: 'Le corps humain est conçu pour bouger fréquemment, pas pour rester figé huit heures devant un écran. Trois séances courtes et la marche quotidienne suffisent déjà à transformer votre posture, votre sommeil et votre confiance.',
    keyTakeaways: [
      'La marche rapide reste l’outil de santé le plus simple, accessible et sous-estimé.',
      'Deux ou trois courtes séances de renforcement par semaine protègent dos, articulations et énergie.',
      'Une séance imparfaite de 15 minutes vaut infiniment mieux qu’une séance parfaite annulée.',
    ],
    sections: [
      {
        heading: 'La semaine réaliste pour débuter',
        paragraphs: [
          'Combinez mouvement léger quotidien et petits rendez-vous de renforcement faciles à tenir chez soi.',
        ],
        table: {
          headers: ['Type', 'Fréquence', 'Format concret'],
          rows: [
            { label: 'Marche active', value: 'Chaque jour', note: '20 à 30 min (trajets, escaliers, marche après un repas)' },
            { label: 'Renforcement simple', value: '2 à 3 fois / sem.', note: '15 à 25 min : squats, pompes adaptées, gainage, tirage élastique' },
            { label: 'Mobilité & posture', value: '5 min / jour', note: 'Étirements doux du cou, des hanches et des épaules' },
          ],
        },
      },
      {
        heading: 'Casser la position assise',
        paragraphs: [
          'Se lever deux minutes toutes les heures, téléphoner en marchant et prendre les escaliers améliorent la circulation et relancent l’attention sans empiéter sur l’emploi du temps.',
        ],
      },
    ],
    mistakes: [
      'Reprendre trop fort après des mois d’arrêt et se blesser ou se décourager dès la première semaine.',
      'Croire que seuls les abonnements chers en salle produisent des résultats.',
      'Rester assis des heures d’affilée en pensant que 30 minutes le week-end suffisent.',
    ],
    bestPractices: [
      'Progresser lentement : un peu plus longtemps ou quelques répétitions de plus chaque semaine.',
      'Choisir une activité que vous appréciez un minimum pour durer des années.',
      'Demander un avis médical en cas de douleur inhabituelle ou de pathologie connue.',
    ],
    checklist: [
      'Planifier 2 ou 3 créneaux courts de mouvement cette semaine comme de vrais rendez-vous.',
      'Marcher 10 minutes juste après le déjeuner ou le dîner.',
      'Se lever et bouger 2 minutes toutes les heures de travail assis.',
      'Noter sa progression simple pour voir les progrès au bout d’un mois.',
    ],
    relatedIds: ['pro-habitudes', 'san-sommeil', 'san-stress'],
  },
  {
    id: 'san-stress',
    domain: 'sante',
    code: 'S04',
    title: 'Gérer le stress chronique et prévenir l’épuisement',
    subtitle: 'Reconnaître les signaux d’alerte tôt et retrouver du calme mental grâce à des outils concrets.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Respiration physiologique, tri mental, limites saines et récupération vraie avant le burn-out.',
    lead: 'Le stress ponctuel aide à réagir face à un défi ; le stress permanent sans récupération épuise la mémoire, le système immunitaire et le plaisir d’agir. Savoir relâcher la pression fait partie intégrante de la performance durable.',
    keyTakeaways: [
      'Rallonger l’expiration ralentit naturellement le rythme cardiaque en moins de deux minutes.',
      'Écrire ce qui inquiète transforme un brouillard confus en actions concrètes (ou en faits acceptables).',
      'Poser des limites claires protège à la fois votre santé et la qualité de votre travail.',
    ],
    sections: [
      {
        heading: 'La boîte à outils anti-pression',
        paragraphs: [
          'Choisissez le levier adapté à la situation plutôt que d’attendre les vacances pour souffler.',
        ],
        table: {
          headers: ['Situation', 'Outil rapide', 'Durée'],
          rows: [
            { label: 'Pic de tension immédiat', value: 'Double inspiration + longue expiration lente', note: '1 à 2 minutes pour calmer le corps' },
            { label: 'Tête trop pleine', value: 'Décharge papier : tout vider puis trier ce qui dépend de vous', note: '5 minutes' },
            { label: 'Charge excessive', value: 'Dire non ou renégocier un délai calmement', note: '1 message honnête' },
            { label: 'Fin de semaine chargée', value: 'Activité sans écran ni objectif de résultat (marche, amis, musique)', note: '1 heure minimum' },
          ],
        },
      },
      {
        heading: 'Repérer les signaux précoces d’épuisement',
        paragraphs: [
          'Fatigue persistante même après une nuit complète, irritabilité inhabituelle, perte de plaisir sur des choses aimées ou difficulté à prendre des petites décisions : ce sont des alertes à prendre au sérieux sans attendre.',
        ],
        bullets: [
          'Alléger temporairement la charge et en parler à un proche de confiance.',
          'Revenir aux trois piliers simples : sommeil, nourriture simple et marche quotidienne.',
          'Se faire accompagner par un médecin ou un psychologue si la tension ne redescend pas.',
        ],
      },
    ],
    mistakes: [
      'Attendre d’être totalement à bout pour s’accorder un vrai moment de repos.',
      'Confondre défilement compulsif sur écran avec vraie récupération mentale.',
      'Porter seul toutes les attentes des autres par peur de décevoir.',
    ],
    bestPractices: [
      'Créer une petite coupure nette entre la fin du travail et le reste de la soirée.',
      'Séparer chaque souci entre ce qui dépend de vous et ce qui n’en dépend pas.',
      'Conserver au moins un rendez-vous personnel agréable chaque semaine.',
    ],
    checklist: [
      'Tester aujourd’hui 5 cycles de respiration lente avec expiration prolongée.',
      'Faire une décharge mentale sur papier dès que la tête sature.',
      'Identifier une limite simple à poser cette semaine pour protéger son énergie.',
      'Prévoir un moment réel de déconnexion sans écran ce week-end.',
    ],
    relatedIds: ['san-sommeil', 'san-mouvement', 'pro-priorisation'],
  },
];
