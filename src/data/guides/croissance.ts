import type { Guide } from '../../types';

export const CROISSANCE_GUIDES: Guide[] = [
  {
    id: 'cro-aarrr',
    domain: 'croissance',
    code: 'C01',
    title: 'Le framework AARRR et le diagnostic de funnel',
    subtitle: 'Localiser précisément où l’activité perd de la valeur avant d’augmenter le trafic.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Acquisition, Activation, Rétention, Recommandation, Revenus : lire son entonnoir de bout en bout.',
    lead: 'Verser davantage de trafic dans un produit qui ne retient pas ses utilisateurs revient à remplir un seau percé. Le cadre AARRR (Pirate Metrics) force à diagnostiquer chaque étape dans le bon ordre.',
    keyTakeaways: [
      'Commencer presque toujours par réparer l’Activation et la Rétention avant d’amplifier l’Acquisition.',
      'Chaque étape possède une métrique directrice unique (taux de conversion et délai).',
      'Le moment « Aha » correspond à l’instant exact où l’utilisateur ressent la valeur promise.',
    ],
    sections: [
      {
        heading: 'Les cinq étages du système',
        paragraphs: [
          'En analysant les taux de passage d’une étape à l’autre, l’équipe identifie immédiatement le plus grand goulot d’étranglement.',
        ],
        table: {
          headers: ['Étape', 'Question clé', 'Indicateur type'],
          rows: [
            { label: 'Acquisition', value: 'Comment les gens vous découvrent-ils ?', note: 'Trafic qualifié, coût par visiteur' },
            { label: 'Activation', value: 'Vivent-ils une première réussite rapide ?', note: '% atteignant le moment Aha en < 10 min' },
            { label: 'Rétention', value: 'Reviennent-ils sans être poussés ?', note: 'Cohortes J7, J30, M3, taux de réachat' },
            { label: 'Recommandation', value: 'En parlent-ils autour d’eux ?', note: 'Part du trafic organique, facteur K' },
            { label: 'Revenus', value: 'La valeur est-elle monétisée durablement ?', note: 'Panier moyen, ARPU, marge nette' },
          ],
        },
      },
      {
        heading: 'Identifier la contrainte principale',
        paragraphs: [
          'Améliorer de 20 % une étape déjà performante rapporte peu. En revanche, doubler une étape défaillante (par exemple un taux d’activation bloqué à 12 %) multiplie le résultat global sans dépenser plus en publicité.',
        ],
      },
    ],
    mistakes: [
      'Optimiser le coût par clic alors que la moitié des inscrits abandonnent dès l’écran d’accueil.',
      'Suivre des métriques flatteuses (abonnés, vues totales) qui n’impactent ni la rétention ni les revenus.',
      'Oublier de segmenter les résultats par canal d’acquisition.',
    ],
    bestPractices: [
      'Définir une seule « North Star Metric » reflétant la valeur réellement délivrée aux utilisateurs.',
      'Tracer l’entonnoir chaque semaine avec les mêmes définitions d’événements.',
      'Écourter au maximum le chemin entre l’arrivée sur le site et la première valeur obtenue.',
    ],
    checklist: [
      'Définir concrètement ce qui caractérise un utilisateur activé.',
      'Mesurer les taux de passage entre chacune des 5 étapes AARRR.',
      'Entourer l’étape qui présente la plus forte perte relative.',
      'Formuler 3 hypothèses ciblées uniquement sur cette étape.',
    ],
    relatedIds: ['cro-unit-economics', 'cro-retention', 'cro-experimentation'],
  },
  {
    id: 'cro-unit-economics',
    domain: 'croissance',
    code: 'C02',
    title: 'Économie unitaire : CAC, LTV et Payback',
    subtitle: 'Vérifier mathématiquement qu’un modèle est rentable avant de changer d’échelle.',
    level: 'Intermédiaire',
    readMinutes: 7,
    summary: 'Maîtriser les formules financières indispensables pour piloter les budgets de croissance.',
    lead: 'Beaucoup d’entreprises accélèrent vers la faillite en vendant à perte chaque nouveau client. Comprendre la relation entre le coût d’acquisition et la valeur générée sur la durée rend chaque décision d’investissement lucide.',
    keyTakeaways: [
      'Toujours calculer la LTV à partir de la marge brute, jamais du chiffre d’affaires brut.',
      'Un ratio LTV:CAC sain se situe généralement autour de 3:1 ou plus.',
      'Le délai de récupération (Payback Period) détermine la trésorerie nécessaire pour croître.',
    ],
    sections: [
      {
        heading: 'Les trois équations fondamentales',
        paragraphs: [
          'Ces calculs simples permettent de savoir instantanément si un canal publicitaire est viable ou destructeur de trésorerie.',
        ],
        formula: {
          label: 'Valeur vie client (LTV) & Coût d’acquisition (CAC)',
          expression: 'LTV = Panier moyen × Fréquence/an × Durée (ans) × Marge brute (%)  |  CAC = Dépenses acquisition / Nouveaux clients',
          explanation: 'En abonnement SaaS : LTV = (ARPU × Marge brute %) / Taux de churn mensuel. Comparez toujours le LTV au CAC sur la même cohorte.',
        },
      },
      {
        heading: 'Repères de diagnostic rapide',
        paragraphs: [
          'Ces seuils sont des ordres de grandeur utiles pour interpréter votre situation sans illusion.',
        ],
        table: {
          headers: ['Ratio LTV : CAC', 'Interprétation', 'Action prioritaire'],
          rows: [
            { label: '< 1,5 : 1', value: 'Modèle non rentable', note: 'Couper la pub, retravailler marge/prix/rétention' },
            { label: '2 : 1 à 3 : 1', value: 'Équilibre fragile', note: 'Optimiser conversion et fréquence de réachat' },
            { label: '3 : 1 à 5 : 1', value: 'Moteur sain', note: 'Investir progressivement dans les canaux rentables' },
            { label: '> 6 : 1', value: 'Sous-investissement probable', note: 'Accélérer la capture de part de marché' },
          ],
        },
      },
    ],
    mistakes: [
      'Oublier les salaires marketing, créas et outils dans le calcul du CAC complet (blended vs paid).',
      'Calculer une LTV théorique sur 5 ans pour un produit lancé il y a 3 mois.',
      'Négliger le besoin en fonds de roulement lorsque le Payback dépasse 12 mois.',
    ],
    bestPractices: [
      'Suivre le Payback Period en mois (idéalement < 3 mois en e-commerce, < 12 mois en SaaS).',
      'Séparer le CAC organique/global du CAC purement payant.',
      'Simuler les scénarios prudents avant d’augmenter un budget publicitaire.',
    ],
    checklist: [
      'Lister tous les coûts d’acquisition mensuels (pub, créas, agence, outils).',
      'Calculer la marge brute réelle après livraison et retours.',
      'Calculer votre ratio LTV:CAC et votre délai de récupération en mois.',
      'Identifier le levier le plus rapide entre prix, rétention et coût d’acquisition.',
    ],
    relatedIds: ['mkt-mix-pricing', 'cro-aarrr', 'cro-retention'],
  },
  {
    id: 'cro-experimentation',
    domain: 'croissance',
    code: 'C03',
    title: 'Méthode d’expérimentation et priorisation ICE',
    subtitle: 'Remplacer les débats d’opinion par une cadence rapide de tests mesurables.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Formuler une hypothèse falsifiable, prioriser avec ICE et interpréter un test A/B.',
    lead: 'Les équipes à forte croissance ne sont pas plus chanceuses : elles apprennent plus vite grâce à un processus discipliné. Une expérience bien menée produit de la valeur même lorsqu’elle échoue, car elle évite d’investir dans une mauvaise idée.',
    keyTakeaways: [
      'Une hypothèse solide contient un changement précis, une métrique attendue et une durée limite.',
      'Le score ICE (Impact, Confiance, Facilité) classe objectivement le backlog d’idées.',
      'Un test A/B arrêté trop tôt produit des faux positifs coûteux.',
    ],
    sections: [
      {
        heading: 'Structurer son score ICE',
        paragraphs: [
          'Chaque idée reçoit une note de 1 à 10 sur trois critères. La moyenne ou le produit permet de comparer rapidement deux initiatives très différentes.',
        ],
        formula: {
          label: 'Formule de priorisation',
          expression: 'Score ICE = (Impact + Confiance + Facilité) / 3',
          explanation: 'Impact : ampleur du gain potentiel. Confiance : preuves déjà observées. Facilité : temps et effort de mise en œuvre.',
        },
      },
      {
        heading: 'Rédiger une hypothèse testable',
        paragraphs: [
          'Imposez un gabarit court à chaque expérience : « Parce que nous avons observé [donnée/retour], nous pensons que [changement] va augmenter [métrique] de [ampleur] d’ici [date]. »',
        ],
        bullets: [
          'Ne tester qu’une seule variable majeure à la fois pour attribuer la cause sans ambiguïté.',
          'Viser au moins 95 % de confiance statistique et un cycle hebdomadaire complet.',
          'Documenter systématiquement le résultat dans un journal d’apprentissages partagé.',
        ],
      },
    ],
    mistakes: [
      'Déclarer un test gagnant après 40 visites sur un coup de chance statistique.',
      'Multiplier les tests simultanés qui interfèrent entre eux sur la même page.',
      'Oublier de nettoyer ou de généraliser les variantes gagnantes.',
    ],
    bestPractices: [
      'Tenir une réunion hebdomadaire courte de 30 minutes centrée sur les résultats et les prochains tests.',
      'Équilibrer des tests rapides (titres, formulaires) et des paris structurels (nouvel onboarding, pricing).',
      'Vérifier la taille d’échantillon nécessaire avant de lancer un test A/B.',
    ],
    checklist: [
      'Créer une liste de 10 idées classées par score ICE.',
      'Rédiger une hypothèse falsifiable pour les 2 premières idées.',
      'Vérifier le volume de trafic minimum avant de lancer un A/B test.',
      'Archiver chaque résultat (gagné, perdu, neutre) avec la leçon tirée.',
    ],
    relatedIds: ['cro-aarrr', 'mkt-copywriting', 'inf-donnees-sql'],
  },
  {
    id: 'cro-retention',
    domain: 'croissance',
    code: 'C04',
    title: 'Rétention, cohortes et boucles virales',
    subtitle: 'Comprendre pourquoi la courbe de rétention s’aplatit (ou s’effondre) et créer l’effet cumulé.',
    level: 'Avancé',
    readMinutes: 7,
    summary: 'Analyse de cohortes, onboarding gagnant et mécanismes de croissance portée par le produit.',
    lead: 'Lorsque la courbe de rétention d’une cohorte finit par se stabiliser au-dessus de zéro, un produit a trouvé son adéquation au marché (Product-Market Fit). Sans cette base, toute dépense d’acquisition s’évapore.',
    keyTakeaways: [
      'Lire la rétention par cohorte d’inscription révèle la réalité masquée par les moyennes globales.',
      'La plupart des départs ont lieu dans les 7 premiers jours : le premier usage est décisif.',
      'Une vraie boucle virale (facteur K) naît de l’usage normal du produit, pas d’un spam forcé.',
    ],
    sections: [
      {
        heading: 'Mesurer la viralité organique',
        paragraphs: [
          'Le facteur viral mesure combien de nouveaux utilisateurs actifs chaque utilisateur existant génère naturellement.',
        ],
        formula: {
          label: 'Coefficient viral (K)',
          expression: 'K = i × c',
          explanation: 'Où i = nombre moyen d’invitations ou partages émis par utilisateur, et c = taux de conversion des invités. Au-delà de K = 1, la croissance devient exponentielle.',
        },
      },
      {
        heading: 'Quatre leviers concrets pour améliorer la rétention',
        paragraphs: [
          'La rétention ne s’achète pas par des relances agressives : elle se construit par la valeur répétée.',
        ],
        bullets: [
          'Onboarding guidé : éliminer les champs inutiles et faire réussir une première action dès la première minute.',
          'Création d’habitudes : associer l’usage à un déclencheur naturel (bilan du lundi, routine du soir).',
          'Valeur accumulée : historique, favoris, préférences ou données qui rendent le départ coûteux.',
          'Prévention du churn : repérer la baisse d’usage avant l’annulation et proposer une aide pertinente.',
        ],
      },
    ],
    mistakes: [
      'Envoyer des notifications quotidiennes inutiles qui provoquent la désinstallation.',
      'Regarder uniquement le nombre total d’utilisateurs actifs sans distinguer nouveaux et anciens.',
      'Lancer un programme de parrainage sur un produit que les clients n’aiment pas encore.',
    ],
    bestPractices: [
      'Réaliser une enquête courte de sortie pour comprendre la raison réelle du départ.',
      'Comparer les actions effectuées durant la première semaine par vos meilleurs clients.',
      'Simplifier le parcours de réachat en 2 clics maximum.',
    ],
    checklist: [
      'Construire un tableau de rétention par cohorte mensuelle.',
      'Lister les 3 frictions majeures rencontrées lors des 5 premières minutes.',
      'Identifier l’élément qui rend votre produit plus utile au 10e usage qu’au 1er.',
      'Mettre en place un rappel sobre et vraiment utile lié à l’usage.',
    ],
    relatedIds: ['cro-aarrr', 'cro-unit-economics', 'cro-canaux'],
  },
  {
    id: 'cro-canaux',
    domain: 'croissance',
    code: 'C05',
    title: 'Stratégie de canaux : méthode Bull’s-Eye',
    subtitle: 'Concentrer son énergie sur un ou deux canaux maîtres plutôt que se disperser partout.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Tester méthodiquement, sélectionner le canal central et éviter l’épuisement multi-plateforme.',
    lead: 'La plupart des lancements échouent par dispersion : être présent sur six réseaux avec des efforts médiocres. La méthode Bull’s-Eye (Gabriel Weinberg) impose de tester largement à petit budget puis de concentrer 80 % des ressources sur le gagnant.',
    keyTakeaways: [
      'Un canal fonctionne rarement éternellement : il faut connaître sa phase de maturité et de saturation.',
      'En phase de démarrage, privilégier un canal à boucle rapide avant un actif long terme comme le SEO.',
      'Deux entreprises identiques peuvent réussir sur des canaux totalement opposés selon leur cible.',
    ],
    sections: [
      {
        heading: 'Les trois cercles de sélection',
        paragraphs: [
          'Progressez de l’extérieur vers le centre de la cible pour éliminer le biais de préférence personnelle.',
        ],
        table: {
          headers: ['Cercle', 'Action', 'Règle d’or'],
          rows: [
            { label: 'Cercle externe', value: 'Imaginer 1 idée concrète par canal', note: 'Forcer l’objectivité sur tous les canaux' },
            { label: 'Cercle médian', value: 'Tester les 3 canaux les plus prometteurs', note: 'Budget et durée strictement limités' },
            { label: 'Cercle central', value: 'Tout miser sur le canal gagnant', note: 'Optimiser jusqu’à saturation avant d’ouvrir le 2e' },
          ],
        },
      },
      {
        heading: 'Familles de canaux à connaître',
        paragraphs: [
          'Les canaux d’acquisition se regroupent en quatre moteurs complémentaires.',
        ],
        bullets: [
          'Contenu & organique : SEO, newsletters, vidéo éducative, communautés spécialisées.',
          'Payant : recherche payante (intention haute), réseaux sociaux (découverte visuelle), créateurs.',
          'Partenariats : affiliations, co-créations, distribution physique, relations presse ciblées.',
          'Prospection directe : prise de contact personnalisée, démonstrations, événements locaux.',
        ],
      },
    ],
    mistakes: [
      'Recopier exactement le canal d’un géant établi alors que son coût est déjà saturé.',
      'Abandonner un canal de fond comme le SEO au bout de trois semaines.',
      'Gérer cinq comptes sociaux sans capacité de produire de la qualité sur chacun.',
    ],
    bestPractices: [
      'Choisir le canal où votre audience passe déjà du temps avec un état d’esprit réceptif.',
      'Associer chaque canal à un coût d’acquisition cible et un délai de retour réaliste.',
      'Poser la question « Comment nous avez-vous connus ? » juste après l’achat pour capter le bouche-à-oreille.',
    ],
    checklist: [
      'Choisir 3 canaux maximum à tester sur les 30 prochains jours.',
      'Fixer un critère chiffré clair de réussite ou d’arrêt par canal.',
      'Mesurer les conversions assistées et le bouche-à-oreille direct.',
      'Mettre en pause les canaux secondaires tant que le canal n°1 n’est pas maîtrisé.',
    ],
    relatedIds: ['mkt-seo-contenu', 'mkt-positionnement', 'cro-unit-economics'],
  },
];
