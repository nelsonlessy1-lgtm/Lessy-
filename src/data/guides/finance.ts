import type { Guide } from '../../types';

export const FINANCE_GUIDES: Guide[] = [
  {
    id: 'fin-budget-50-30-20',
    domain: 'finance',
    code: 'F01',
    title: 'Maîtriser son budget avec la méthode 50/30/20',
    subtitle: 'Donner un rôle précis à chaque entrée d’argent dès sa réception, même avec des revenus modestes ou variables.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Répartir automatiquement ses revenus entre essentiels, envies maîtrisées et construction d’avenir.',
    lead: 'Gérer son argent n’exige pas de tout noter au centime près chaque soir : cela demande une règle simple appliquée avant de dépenser. Le budget 50/30/20 remplace le stress de la fin de mois par une structure claire et adaptable.',
    keyTakeaways: [
      'Se payer en premier : mettre de côté sa part épargne le jour même de l’entrée d’argent.',
      'Séparer les dépenses vitales (loyer, nourriture, transport, factures) des envies réversibles.',
      'Avec des revenus variables, calculer son budget sur la moyenne des 6 mois les plus faibles.',
    ],
    sections: [
      {
        heading: 'La répartition de référence',
        paragraphs: [
          'Ces pourcentages servent de boussole, pas de prison. Si vos charges essentielles dépassent 50 %, commencez à 70/20/10 puis ajustez progressivement à mesure que vos revenus montent ou que vos frais fixes baissent.',
        ],
        table: {
          headers: ['Catégorie', 'Part cible', 'Contenu concret'],
          rows: [
            { label: 'Besoins essentiels', value: '50 %', note: 'Logement, alimentation de base, eau, énergie, santé, transport, école' },
            { label: 'Envies & confort', value: '30 %', note: 'Sorties, abonnements, vêtements non urgents, loisirs, cadeaux' },
            { label: 'Épargne & dettes', value: '20 %', note: 'Fonds d’urgence, investissement long terme, remboursement anticipé' },
          ],
        },
      },
      {
        heading: 'Automatiser la discipline',
        paragraphs: [
          'La volonté humaine faiblit en fin de journée. Créer deux comptes distincts — un pour les dépenses courantes, un pour la réserve — transforme l’épargne en réflexe automatique plutôt qu’en effort permanent.',
        ],
        bullets: [
          'Définir un virement ou transfert programmé vers l’épargne dès le versement.',
          'Bloquer 48 heures de réflexion avant tout achat plaisir dépassant une journée de travail.',
          'Revoir une fois par trimestre les petits abonnements oubliés qui grignotent le budget.',
        ],
      },
    ],
    mistakes: [
      'Épargner uniquement « ce qu’il reste à la fin du mois » : il ne reste presque jamais rien.',
      'Confondre un paiement fractionné ou un crédit facile avec une baisse de prix.',
      'Oublier les dépenses annuelles prévisibles (assurance, rentrée, réparations) dans le budget mensuel.',
    ],
    bestPractices: [
      'Provisionner chaque mois 1/12e des dépenses annuelles importantes dans une enveloppe dédiée.',
      'Garder la même structure simple lorsqu’un revenu augmente pour éviter l’inflation du train de vie.',
      'Mesurer son reste à vivre réel sur une feuille ou l’outil Budget de Lessy.',
    ],
    checklist: [
      'Calculer son revenu net moyen mensuel réel.',
      'Lister toutes ses charges fixes obligatoires et vérifier leur pourcentage.',
      'Isoler une enveloppe d’épargne séparée des dépenses quotidiennes.',
      'Programmer une revue rapide de 15 minutes au premier dimanche de chaque mois.',
    ],
    relatedIds: ['fin-epargne-urgence', 'fin-interets-composes', 'pro-habitudes'],
  },
  {
    id: 'fin-epargne-urgence',
    domain: 'finance',
    code: 'F02',
    title: 'Fonds d’urgence et sortie méthodique des dettes',
    subtitle: 'Protéger sa tranquillité d’esprit face aux imprévus avant de chercher à faire fructifier son capital.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Combien mettre de côté, où le garder disponible et comment éliminer les dettes coûteuses sans paniquer.',
    lead: 'Un imprévu sans réserve (panne, soin, perte de contrat) oblige souvent à emprunter dans l’urgence à des taux écrasants. Le fonds d’urgence n’est pas fait pour « rapporter » : il achète la liberté de décider calmement.',
    keyTakeaways: [
      'Viser d’abord un premier palier réaliste équivalent à 1 mois de dépenses essentielles.',
      'Monter ensuite progressivement vers 3 à 6 mois selon la stabilité de ses revenus.',
      'Rembourser en priorité les dettes à fort taux d’intérêt avant d’investir sur des actifs risqués.',
    ],
    sections: [
      {
        heading: 'Deux méthodes reconnues pour solder ses dettes',
        paragraphs: [
          'Dès que le paiement minimum de chaque dette est honoré, orientez tout votre effort supplémentaire vers une seule cible à la fois afin de ressentir des progrès tangibles.',
        ],
        table: {
          headers: ['Méthode', 'Principe', 'Quand la choisir'],
          rows: [
            { label: 'Boule de neige', value: 'Plus petit solde d’abord', note: 'Idéal si vous avez besoin de victoires rapides pour rester motivé' },
            { label: 'Avalanche', value: 'Taux d’intérêt le plus élevé d’abord', note: 'Mathématiquement la plus économique sur le coût total' },
          ],
        },
      },
      {
        heading: 'Où conserver sa réserve de sécurité',
        paragraphs: [
          'Cette somme doit rester liquide, sûre et légèrement séparée de votre portefeuille principal pour éviter les achats impulsifs.',
        ],
        formula: {
          label: 'Objectif de sécurité',
          expression: 'Fonds d’urgence = Charges essentielles mensuelles × nombre de mois cible (3 à 6)',
          explanation: 'Ne basez pas le calcul sur votre salaire total, mais uniquement sur ce qui est indispensable pour vivre dignement chaque mois.',
        },
      },
    ],
    mistakes: [
      'Placer son fonds d’urgence dans un actif volatil qui peut chuter au moment exact où vous en avez besoin.',
      'Piocher dans la réserve pour des envies courantes (fêtes, sorties, téléphone dernier cri).',
      'Reprendre de nouvelles dettes de consommation pendant un plan de désendettement.',
    ],
    bestPractices: [
      'Définir par écrit ce qui constitue une vraie urgence (santé, logement, outil de travail).',
      'Reconstruire immédiatement le matelas après un imprévu avant de reprendre d’autres projets.',
      'Négocier un étalement ou un taux réduit avec son créancier dès le premier signe de tension.',
    ],
    checklist: [
      'Additionner ses dépenses vitales d’un mois normal.',
      'Fixer la date d’atteinte du premier palier (1 mois de sécurité).',
      'Lister toutes ses dettes avec solde, mensualité et taux.',
      'Choisir entre la méthode boule de neige ou avalanche et s’y tenir.',
    ],
    relatedIds: ['fin-budget-50-30-20', 'fin-interets-composes', 'san-stress'],
  },
  {
    id: 'fin-interets-composes',
    domain: 'finance',
    code: 'F03',
    title: 'Investir tôt et comprendre les intérêts composés',
    subtitle: 'Pourquoi la régularité et le temps battent presque toujours la recherche du coup parfait.',
    level: 'Intermédiaire',
    readMinutes: 7,
    summary: 'Mécanisme de la capitalisation, diversification, frais cachés et règle de prudence face aux promesses rapides.',
    lead: 'Les intérêts composés font travailler vos gains passés pour générer de nouveaux gains. Leur secret n’est pas un coup de chance spectaculaire, mais la patience combinée à des versements réguliers et des frais faibles.',
    keyTakeaways: [
      'Commencer tôt même avec une petite somme vaut mieux que d’attendre de « gros moyens ».',
      'Diversifier entre plusieurs actifs ou secteurs évite qu’une seule erreur n’efface des années d’effort.',
      'Tout placement promettant un rendement élevé garanti et immédiat est un signal d’alerte majeur.',
    ],
    sections: [
      {
        heading: 'La règle de 72 pour estimer le doublement',
        paragraphs: [
          'Sans calculatrice complexe, cette règle donne une intuition rapide du temps nécessaire pour doubler un capital selon son rendement annuel net.',
        ],
        formula: {
          label: 'Estimation rapide',
          expression: 'Années pour doubler ≈ 72 ÷ taux de rendement annuel (%)',
          explanation: 'À 6 % par an, un capital double en environ 12 ans. À 3 % par an, il faut 24 ans. Les frais prélevés chaque année réduisent donc fortement le résultat final.',
        },
      },
      {
        heading: 'Les trois garde-fous avant d’investir',
        paragraphs: [
          'Investir sainement suit toujours un ordre logique afin de ne jamais être forcé de vendre dans la panique.',
        ],
        bullets: [
          'Comprendre ce que l’on achète : si vous ne savez pas l’expliquer en deux phrases, passez votre tour.',
          'Investir uniquement l’argent dont vous n’aurez pas besoin pendant au moins 5 ans.',
          'Surveiller les frais annuels, la fiscalité et la réputation réelle de l’intermédiaire.',
        ],
      },
    ],
    mistakes: [
      'Investir dans une mode ou un groupe privé promettant « x2 en 30 jours ».',
      'Mettre toutes ses économies sur un seul projet, une seule entreprise ou un seul actif.',
      'Vendre sous le coup de la peur lors d’une baisse temporaire normale.',
    ],
    bestPractices: [
      'Privilégier des apports réguliers (mensuels) qui lissent le prix d’entrée dans le temps.',
      'Investir d’abord dans ses compétences : augmenter sa capacité à gagner accélère tout le reste.',
      'Faire vérifier toute grosse décision auprès d’un conseiller indépendant ou de sources officielles.',
    ],
    checklist: [
      'Vérifier que son fonds d’urgence est déjà constitué avant d’investir.',
      'Définir son horizon de temps réel (court, moyen ou long terme).',
      'Comparer les frais totaux et vérifier l’agrément de la plateforme choisie.',
      'Écrire sa règle personnelle de diversification pour éviter les décisions émotionnelles.',
    ],
    relatedIds: ['fin-budget-50-30-20', 'fin-revenus-multiples', 'cro-unit-economics'],
  },
  {
    id: 'fin-revenus-multiples',
    domain: 'finance',
    code: 'F04',
    title: 'Créer un revenu complémentaire sans s’éparpiller',
    subtitle: 'Passer d’une compétence que vous maîtrisez déjà à une première offre simple, testée et rentable.',
    level: 'Intermédiaire',
    readMinutes: 7,
    summary: 'Choisir le bon modèle, valider la demande avant de construire et facturer justement dès les premiers clients.',
    lead: 'Beaucoup cherchent l’idée du siècle alors que le revenu complémentaire le plus rapide naît d’un problème concret que vous savez déjà résoudre pour d’autres. Vendre un service ou une ressource utile permet d’encaisser sans stock ni lourd capital.',
    keyTakeaways: [
      'Vendre d’abord un service simple valide la demande beaucoup plus vite qu’un produit complexe.',
      'Réinvestir ses premiers bénéfices dans la qualité, l’outil de travail et l’acquisition.',
      'Protéger ses heures de sommeil et son emploi principal en visant une seule offre à la fois.',
    ],
    sections: [
      {
        heading: 'Comparer les formats de lancement',
        paragraphs: [
          'Choisissez le format qui correspond à votre temps libre et à votre capital de départ réel, pas à ce qui semble prestigieux sur les réseaux.',
        ],
        table: {
          headers: ['Modèle', 'Démarrage', 'Force principale'],
          rows: [
            { label: 'Service ciblé', value: 'Capital quasi nul', note: 'Premiers revenus rapides (design, rédaction, montage, conseil, tech)' },
            { label: 'Produit numérique', value: 'Temps de création initial', note: 'Marge élevée, revendable à l’infini (guides, modèles, outils)' },
            { label: 'Commerce ciblé', value: 'Stock ou fournisseur fiable', note: 'Forte demande locale si la marge et la logistique sont maîtrisées' },
          ],
        },
      },
      {
        heading: 'Le test de validation en 7 jours',
        paragraphs: [
          'Avant de créer un logo, un site complexe ou des cartes de visite, parlez à dix personnes qui vivent réellement le problème ciblé et proposez-leur une solution concrète à tarif de lancement.',
        ],
        bullets: [
          'Un compliment (« super idée ! ») ne prouve rien ; une commande payée prouve tout.',
          'Documenter chaque résultat obtenu pour transformer vos premiers clients en preuves.',
          'Séparer les revenus du projet de vos dépenses personnelles dès la première vente.',
        ],
      },
    ],
    mistakes: [
      'Lancer trois projets en même temps sans jamais en mener un seul jusqu’à la première vente.',
      'Passer deux mois sur la décoration et le nom de marque au lieu de parler aux clients.',
      'Sous-facturer tellement que chaque vente fait perdre du temps et de la motivation.',
    ],
    bestPractices: [
      'Rédiger une offre claire en une phrase : pour qui, quel résultat, en combien de temps.',
      'Garder un suivi simple des recettes, coûts réels et temps passé par commande.',
      'Améliorer l’expérience du premier client pour déclencher naturellement le bouche-à-oreille.',
    ],
    checklist: [
      'Identifier 2 compétences déjà utiles que des gens paieraient pour gagner du temps.',
      'Formuler une offre test claire et simple avec un prix réaliste.',
      'Contacter 10 personnes concernées directement cette semaine.',
      'Mesurer la marge nette réelle après frais, outils et transport.',
    ],
    relatedIds: ['mkt-positionnement', 'car-negociation', 'pro-priorisation'],
  },
];
