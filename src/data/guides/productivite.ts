import type { Guide } from '../../types';

export const PRODUCTIVITE_GUIDES: Guide[] = [
  {
    id: 'pro-priorisation',
    domain: 'productivite',
    code: 'P01',
    title: 'Prioriser ce qui compte vraiment (Eisenhower & règle des 3)',
    subtitle: 'Arrêter de confondre agitation quotidienne et progression réelle sur vos objectifs de vie.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Trier chaque tâche selon son impact et son urgence pour finir ses journées fier de l’essentiel.',
    lead: 'Une longue liste de choses à faire donne souvent l’illusion d’avancer tout en repoussant les décisions qui changent vraiment une vie ou une carrière. Bien prioriser consiste d’abord à décider ce que vous n’allez pas faire aujourd’hui.',
    keyTakeaways: [
      'L’urgent crie fort ; l’important construit l’avenir en silence.',
      'Choisir au maximum 3 priorités non négociables chaque matin.',
      'Dire non à une tâche secondaire revient à dire oui à votre objectif principal.',
    ],
    sections: [
      {
        heading: 'La matrice d’Eisenhower en action',
        paragraphs: [
          'Classez chaque demande entrante dans l’un des quatre cadrans avant d’y consacrer votre énergie.',
        ],
        table: {
          headers: ['Cadran', 'Nature', 'Action recommandée'],
          rows: [
            { label: 'Q1 · Faire', value: 'Urgent + Important', note: 'Échéance critique, crise réelle, client bloqué' },
            { label: 'Q2 · Planifier', value: 'Important, non urgent', note: 'Compétences, santé, stratégie, projet long terme — le cœur du progrès' },
            { label: 'Q3 · Déléguer / réduire', value: 'Urgent, peu important', note: 'Notifications, demandes rapides, réunions sans ordre du jour' },
            { label: 'Q4 · Éliminer', value: 'Ni urgent, ni important', note: 'Scroll passif, perfectionnisme inutile, tâches de remplissage' },
          ],
        },
      },
      {
        heading: 'Le rituel des 5 minutes',
        paragraphs: [
          'Préparer la journée la veille au soir supprime la fatigue décisionnelle du matin et vous permet de démarrer immédiatement par la tâche la plus forte.',
        ],
        bullets: [
          'Choisir 1 grande priorité qui rend la journée réussie même si tout le reste échoue.',
          'Ajouter au maximum 2 tâches de soutien rapides.',
          'Bloquer un créneau réel dans l’agenda plutôt que de laisser la tâche sur une liste flottante.',
        ],
      },
    ],
    mistakes: [
      'Commencer sa matinée par les messages et réseaux sociaux, ce qui confie son agenda aux autres.',
      'Empiler 15 tâches « prioritaires » en sachant que la moitié seront reportées.',
      'Reporter sans fin les tâches Q2 parce que personne ne les réclame aujourd’hui.',
    ],
    bestPractices: [
      'Utiliser l’outil Matrice d’Eisenhower dans Lessy pour trier une semaine chargée.',
      'Regrouper les petites tâches administratives sur un seul créneau l’après-midi.',
      'Faire le bilan de fin de semaine en supprimant au moins un engagement inutile.',
    ],
    checklist: [
      'Écrire son objectif numéro un des 90 prochains jours.',
      'Trier sa liste actuelle en quatre cadrans Eisenhower.',
      'Bloquer chaque matin un créneau dédié à une tâche Q2.',
      'Définir ses 3 priorités du lendemain avant de quitter son bureau.',
    ],
    relatedIds: ['pro-deep-work', 'pro-habitudes', 'fin-revenus-multiples'],
  },
  {
    id: 'pro-deep-work',
    domain: 'productivite',
    code: 'P02',
    title: 'Concentration profonde et gestion des distractions',
    subtitle: 'Produire en deux heures calmes ce qui prendrait sinon une journée entière coupée par le téléphone.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Structurer des blocs focalisés, éliminer les micro-coupures et retrouver une vraie clarté mentale.',
    lead: 'Chaque notification ou changement d’onglet laisse un résidu d’attention : le cerveau met de nombreuses minutes à retrouver son niveau de réflexion précédent. Protéger son attention est devenu un avantage décisif.',
    keyTakeaways: [
      'Le multitâche ralentit la réflexion et augmente nettement le taux d’erreur.',
      'Des blocs de 45 à 90 minutes sans écran parasite suffisent à accomplir l’essentiel.',
      'Un environnement calme vaut mieux qu’une bataille permanente contre la tentation.',
    ],
    sections: [
      {
        heading: 'Créer son protocole de concentration',
        paragraphs: [
          'Rendez la distraction difficile d’accès pendant le bloc de travail plutôt que de lutter contre vos impulsions toutes les cinq minutes.',
        ],
        table: {
          headers: ['Étape', 'Durée', 'Règle simple'],
          rows: [
            { label: 'Préparation', value: '2 min', note: 'Eau, feuille papier, téléphone hors de vue ou en mode Ne pas déranger' },
            { label: 'Bloc focalisé', value: '50 à 90 min', note: 'Une seule tâche, un seul onglet, aucune messagerie ouverte' },
            { label: 'Pause réelle', value: '10 à 15 min', note: 'Marcher, boire, regarder au loin — sans scroller sur un écran' },
          ],
        },
      },
      {
        heading: 'L’astuce de la feuille de capture',
        paragraphs: [
          'Si une idée parasite ou une course à ne pas oublier surgit en plein travail, notez-la simplement sur un papier à côté de vous et revenez aussitôt à la tâche en cours. Votre esprit se rassure sans casser son élan.',
        ],
      },
    ],
    mistakes: [
      'Travailler avec 25 onglets ouverts et le téléphone posé face vers le haut à côté du clavier.',
      'Enchaîner trois heures sans pause puis perdre toute l’après-midi par fatigue.',
      'Confondre être joignable instantanément avec être efficace et professionnel.',
    ],
    bestPractices: [
      'Consulter ses messages à heures fixes (par exemple 11 h, 14 h et 17 h).',
      'Placer le travail cognitif exigeant aux heures où votre énergie naturelle est la plus haute.',
      'Désactiver toutes les notifications non humaines sur le téléphone.',
    ],
    checklist: [
      'Couper dès aujourd’hui les alertes des applications non essentielles.',
      'Planifier au moins un bloc quotidien de 60 minutes sans interruption.',
      'Éloigner physiquement son téléphone pendant la session de travail.',
      'Prendre une vraie pause loin des écrans entre deux blocs.',
    ],
    relatedIds: ['pro-priorisation', 'san-sommeil', 'pro-ia-quotidien'],
  },
  {
    id: 'pro-habitudes',
    domain: 'productivite',
    code: 'P03',
    title: 'Construire des habitudes durables sans compter sur la volonté',
    subtitle: 'Remplacer les grands départs éphémères par de petits systèmes quotidiens presque automatiques.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Boucle signal–routine–récompense, règle des 2 minutes et façon de ne jamais décrocher deux jours de suite.',
    lead: 'La motivation lance un projet, mais c’est le système quotidien qui le mène jusqu’au bout. Les personnes constantes ne possèdent pas une volonté surhumaine : elles conçoivent des routines si simples et évidentes qu’il devient naturel de continuer.',
    keyTakeaways: [
      'Rendre une bonne habitude évidente, facile et immédiatement gratifiante.',
      'Commencer ridiculement petit (2 minutes) pour éliminer la friction du démarrage.',
      'Ne jamais manquer deux jours consécutifs : un écart est humain, deux créent une nouvelle habitude.',
    ],
    sections: [
      {
        heading: 'Les quatre leviers d’une habitude solide',
        paragraphs: [
          'Pour installer un comportement utile — ou casser une habitude nocive — agissez directement sur l’environnement.',
        ],
        table: {
          headers: ['Levier', 'Installer une bonne habitude', 'Stopper une mauvaise habitude'],
          rows: [
            { label: 'Signal', value: 'La rendre visible et ancrée à une routine', note: 'Cacher le déclencheur (hors de la pièce)' },
            { label: 'Attrait', value: 'L’associer à un moment agréable', note: 'Observer lucidement son coût réel' },
            { label: 'Friction', value: 'La réduire au minimum (2 min)', note: 'Ajouter des étapes gênantes avant d’y céder' },
            { label: 'Suivi', value: 'Cocher visuellement chaque réussite', note: 'Suivre les jours sans écart' },
          ],
        },
      },
      {
        heading: 'L’empilement d’habitudes',
        paragraphs: [
          'Branchez un nouveau geste sur un réflexe déjà ancré depuis des années.',
        ],
        formula: {
          label: 'Formule simple',
          expression: 'Après [habitude actuelle], je ferai [nouvelle micro-habitude de 2 minutes].',
          explanation: 'Exemple : « Après avoir posé ma tasse du matin, j’ouvre mon carnet et j’écris ma priorité numéro un. »',
        },
      },
    ],
    mistakes: [
      'Tout changer d’un coup (sport 6 j/7, régime strict, 2 h de lecture) et abandonner au jour 8.',
      'Attendre d’avoir « envie » avant de s’y mettre.',
      'Tout arrêter après un seul jour manqué par découragement.',
    ],
    bestPractices: [
      'Viser d’abord la régularité de présence avant la performance.',
      'Préparer son matériel la veille (chaussures, livre, carnet, repas).',
      'Garder une version allégée « mauvais jour » pour maintenir la chaîne intacte.',
    ],
    checklist: [
      'Choisir une seule nouvelle habitude prioritaire pour les 30 prochains jours.',
      'Définir sa version minimale de 2 minutes.',
      'L’attacher à un moment précis déjà existant de la journée.',
      'Préparer son environnement pour que l’action soit immédiate.',
    ],
    relatedIds: ['pro-deep-work', 'san-mouvement', 'fin-budget-50-30-20'],
  },
  {
    id: 'pro-ia-quotidien',
    domain: 'productivite',
    code: 'P04',
    title: 'Utiliser l’IA au quotidien pour gagner 5 heures par semaine',
    subtitle: 'Passer de questions vagues à des consignes précises pour apprendre plus vite, rédiger mieux et structurer vos projets.',
    level: 'Fondamental',
    readMinutes: 7,
    summary: 'Méthode de formulation efficace, usages concrets, vérification critique et protection des données personnelles.',
    lead: 'L’intelligence artificielle ne remplace pas votre jugement : elle agit comme un assistant disponible à tout moment pour dégrossir, expliquer, comparer et accélérer. La différence de résultat dépend avant tout de la clarté de votre demande et de votre esprit critique.',
    keyTakeaways: [
      'Une bonne consigne précise toujours le rôle, le contexte, la tâche exacte et le format attendu.',
      'Toujours relire, vérifier les faits importants et personnaliser la réponse finale.',
      'Ne jamais partager de mots de passe, numéros de carte, pièces d’identité ou secrets confidentiels.',
    ],
    sections: [
      {
        heading: 'La structure de demande en 4 blocs',
        paragraphs: [
          'Remplacez une demande floue (« écris-moi un message ») par un cadre clair qui divise par trois les allers-retours.',
        ],
        table: {
          headers: ['Bloc', 'Rôle', 'Exemple rapide'],
          rows: [
            { label: 'Contexte', value: 'Qui vous êtes & la situation', note: 'Je prépare un entretien pour un poste commercial junior.' },
            { label: 'Objectif', value: 'Le livrable exact attendu', note: 'Pose-moi 5 questions réalistes et critique mes réponses.' },
            { label: 'Contraintes', value: 'Ton, longueur, public', note: 'Ton direct, phrases courtes, conseils concrets.' },
            { label: 'Format', value: 'Présentation de la sortie', note: 'Liste numérotée avec un exemple de meilleure réponse.' },
          ],
        },
      },
      {
        heading: 'Cinq usages à fort rendement',
        paragraphs: [
          'Utilisez l’outil comme levier sur les tâches chronophages tout en gardant la décision finale.',
        ],
        bullets: [
          'Comprendre un sujet complexe : « Explique-moi [concept] simplement puis avec un exemple réel. »',
          'Préparer un rendez-vous : simuler les objections d’un client ou d’un recruteur.',
          'Clarifier un texte : corriger l’orthographe, raccourcir et renforcer la lisibilité d’un message important.',
          'Structurer un plan : découper un gros projet en étapes de 30 minutes.',
          'Apprendre une langue ou une compétence : créer des exercices progressifs adaptés à votre niveau.',
        ],
      },
    ],
    mistakes: [
      'Copier-coller sans relire un texte générique et sans âme.',
      'Croire aveuglément un chiffre, une date, une référence juridique ou un conseil médical.',
      'Coller des informations bancaires ou privées dans un outil en ligne.',
    ],
    bestPractices: [
      'Itérer : demander une version plus simple, plus critique ou plus concise jusqu’à obtenir ce qu’il faut.',
      'Utiliser l’IA pour challenger vos propres idées (« donne-moi 3 faiblesses de ce plan »).',
      'Garder toujours une trace de vos meilleures formulations pour les réutiliser.',
    ],
    checklist: [
      'Reformuler sa prochaine demande importante avec contexte + objectif + contraintes + format.',
      'Vérifier au moins deux sources officielles pour tout fait juridique, financier ou médical.',
      'Supprimer systématiquement toute donnée sensible avant d’envoyer un texte.',
      'Créer une liste personnelle de 5 usages hebdomadaires qui font réellement gagner du temps.',
    ],
    relatedIds: ['inf-ia-automatisation', 'car-cv-entretien', 'pro-priorisation'],
  },
];
