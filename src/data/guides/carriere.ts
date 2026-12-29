import type { Guide } from '../../types';

export const CARRIERE_GUIDES: Guide[] = [
  {
    id: 'car-cv-entretien',
    domain: 'carriere',
    code: 'C01',
    title: 'Réussir son CV, son profil et ses entretiens décisifs',
    subtitle: 'Montrer clairement l’impact concret de votre parcours en moins de dix secondes de lecture.',
    level: 'Fondamental',
    readMinutes: 7,
    summary: 'Transformer une liste de tâches en preuves chiffrées et structurer ses réponses grâce à la méthode STAR.',
    lead: 'Un recruteur consacre souvent quelques secondes à un premier tri. Ce qui fait décrocher l’entretien puis le poste n’est pas un design chargé : c’est la preuve claire que vous comprenez le problème de l’entreprise et savez le résoudre.',
    keyTakeaways: [
      'Remplacer les descriptions vagues (« gestion de… ») par des actions et des résultats mesurables.',
      'Adapter les 5 lignes d’accroche en haut du CV à chaque offre importante.',
      'Préparer 4 histoires concrètes structurées en STAR pour répondre calmement à presque toutes les questions.',
    ],
    sections: [
      {
        heading: 'La méthode STAR pour l’entretien',
        paragraphs: [
          'Face à « Parlez-moi d’une difficulté que vous avez résolue », évitez les généralités et déroulez un récit précis en moins de deux minutes.',
        ],
        table: {
          headers: ['Étape', 'Rôle', 'Indication de temps'],
          rows: [
            { label: 'Situation', value: 'Le contexte exact', note: '20 secondes : équipe, enjeu, contrainte' },
            { label: 'Tâche', value: 'Votre responsabilité précise', note: '15 secondes : ce qui dépendait de vous' },
            { label: 'Action', value: 'Les gestes concrets posés', note: '50 secondes : décisions, méthode, outils' },
            { label: 'Résultat', value: 'L’impact obtenu et la leçon', note: '25 secondes : chiffre, gain de temps, satisfaction' },
          ],
        },
      },
      {
        heading: 'Les questions qui font la différence à la fin',
        paragraphs: [
          'Un entretien est une conversation à double sens. Poser des questions réfléchies montre votre maturité professionnelle et vous aide à vérifier que le poste est sain.',
        ],
        bullets: [
          '« À quoi ressemblerait une réussite très claire au bout de 90 jours à ce poste ? »',
          '« Quel est le principal défi sur lequel l’équipe aimerait avancer cette année ? »',
          '« Comment se passent les retours et les évolutions au sein de l’entreprise ? »',
        ],
      },
    ],
    mistakes: [
      'Envoyer exactement le même CV générique et le même message à cinquante offres.',
      'Critiquer son ancien employeur ou se présenter uniquement en victime.',
      'Laisser des fautes d’orthographe ou un format illisible sur mobile.',
    ],
    bestPractices: [
      'Garder un CV propre sur une page (ou deux maximum avec beaucoup d’expérience) et l’envoyer en PDF.',
      'Conserver un mini-portfolio ou des exemples concrets de réalisations (même personnels).',
      'Envoyer un court message de remerciement poli dans les 24 heures suivant l’entretien.',
    ],
    checklist: [
      'Réécrire ses 3 expériences clés avec un verbe d’action et un résultat concret.',
      'Vérifier la cohérence entre son CV et son profil en ligne.',
      'Préparer et répéter à voix haute 4 histoires STAR.',
      'Choisir 3 questions pertinentes à poser au recruteur.',
    ],
    relatedIds: ['car-negociation', 'car-communication', 'pro-ia-quotidien'],
  },
  {
    id: 'car-negociation',
    domain: 'carriere',
    code: 'C02',
    title: 'Négocier son salaire, ses tarifs et ses conditions',
    subtitle: 'Défendre calmement la valeur de son travail avec des faits, des options et sans agressivité.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Préparer son plancher, ancrer une fourchette réaliste, utiliser le silence et élargir l’accord.',
    lead: 'Beaucoup perdent des années de revenus simplement parce qu’ils n’osent pas demander ou justifient trop vite leurs tarifs. Bien négocier ne consiste pas à écraser l’autre partie, mais à présenter un accord logique et documenté.',
    keyTakeaways: [
      'La négociation se gagne à 80 % pendant la préparation (chiffres de marché + preuves d’impact).',
      'Raisonner en valeur créée pour le client ou l’entreprise plutôt qu’en besoin personnel.',
      'Ne jamais oublier le reste de l’offre : primes, horaires flexibles, formation, délais de paiement.',
    ],
    sections: [
      {
        heading: 'La séquence en quatre étapes',
        paragraphs: [
          'Restez chaleureux, factuel et précis : la fermeté calme inspire beaucoup plus confiance que l’insistance.',
        ],
        table: {
          headers: ['Étape', 'Formulation utile', 'Erreur à éviter'],
          rows: [
            { label: '1. Ancrer', value: 'Indiquer une fourchette documentée basée sur le marché', note: 'Donner un chiffre très bas « pour être sûr »' },
            { label: '2. Prouver', value: 'Relier le montant à vos résultats et responsabilités', note: 'Dire « j’ai plus de dépenses cette année »' },
            { label: '3. Écouter', value: 'Poser la proposition puis laisser un silence calme', note: 'Combler le silence en baissant soi-même son prix' },
            { label: '4. Ajuster', value: 'Échanger une concession contre une contrepartie claire', note: 'Accepter un rabais sans réduire le périmètre' },
          ],
        },
      },
      {
        heading: 'Connaître sa limite avant d’entrer dans la salle',
        paragraphs: [
          'Identifiez votre meilleure alternative si la discussion n’aboutit pas. Avoir un plan B réel — un autre client, un projet, une épargne tampon — change radicalement votre posture.',
        ],
      },
    ],
    mistakes: [
      'Accepter la toute première offre par gêne sans demander 24 heures de réflexion.',
      'Baisser son tarif freelance sans retirer une partie du travail demandé.',
      'Mélanger émotion personnelle et discussion professionnelle.',
    ],
    bestPractices: [
      'Demander systématiquement un léger délai avant de dire oui définitivement.',
      'Confirmer par écrit tout accord obtenu (montant, échéance, périmètre, date de révision).',
      'Répéter sa phrase clé à voix haute avant l’entretien pour éviter les hésitations.',
    ],
    checklist: [
      'Vérifier les fourchettes de prix réelles sur 3 sources ou auprès de pairs.',
      'Noter 3 réussites récentes justifiant la valeur apportée.',
      'Définir son montant cible, son minimum acceptable et 2 contreparties alternatives.',
      'Prévoir une reformulation calme en cas de « c’est hors budget ».',
    ],
    relatedIds: ['car-cv-entretien', 'car-communication', 'fin-revenus-multiples'],
  },
  {
    id: 'car-communication',
    domain: 'carriere',
    code: 'C03',
    title: 'Parler clairement, écouter vraiment et convaincre',
    subtitle: 'Se faire comprendre dès la première phrase, désamorcer les tensions et marquer les esprits.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Pyramide inversée, écoute active, reformulation et gestion simple du trac avant de parler.',
    lead: 'On ne juge rarement une idée uniquement sur sa qualité : on la juge aussi sur la clarté avec laquelle elle est portée. Savoir écouter puis résumer en deux phrases nettes est l’une des compétences les plus rares aujourd’hui.',
    keyTakeaways: [
      'Annoncer sa conclusion en premier, puis apporter les arguments si l’interlocuteur veut creuser.',
      'Écouter pour comprendre — pas seulement pour préparer sa réponse pendant que l’autre parle.',
      'Ralentir son débit et accepter les pauses courtes projette immédiatement de l’assurance.',
    ],
    sections: [
      {
        heading: 'Structurer n’importe quelle prise de parole',
        paragraphs: [
          'En réunion, en vidéo ou dans un message vocal, cette structure simple évite de perdre son fil.',
        ],
        table: {
          headers: ['Partie', 'Question traitée', 'Exemple'],
          rows: [
            { label: 'Point clé', value: 'Quelle est mon idée centrale ?', note: 'Je recommande de lancer une version simple dès lundi.' },
            { label: 'Raison', value: 'Pourquoi maintenant ?', note: 'Cela permet de tester avec de vrais clients en une semaine.' },
            { label: 'Preuve / action', value: 'Que faire concrètement ?', note: 'Il nous faut 3 retours clients avant d’ajouter plus de fonctions.' },
          ],
        },
      },
      {
        heading: 'Désamorcer un désaccord sans conflit',
        paragraphs: [
          'Commencez toujours par reformuler ce que vous avez compris du point de vue de l’autre. Se sentir entendu fait tomber la défensive beaucoup plus vite que n’importe quel argument brutal.',
        ],
        bullets: [
          'Utiliser « Je comprends que… » et « Voici ce que je propose… » plutôt que « Tu as tort ».',
          'Poser des questions ouvertes (« Qu’est-ce qui t’inquiète le plus dans cette option ? »).',
          'Revenir toujours aux faits observables et à l’objectif commun.',
        ],
      },
    ],
    mistakes: [
      'Couper la parole ou répondre trop vite avant d’avoir entendu toute la situation.',
      'Tourner autour du sujet pendant trois minutes avant de dire ce que l’on veut.',
      'Parler très vite sous l’effet du trac en remplissant chaque seconde de « euh ».',
    ],
    bestPractices: [
      'Prendre deux respirations lentes juste avant d’ouvrir une prise de parole importante.',
      'S’enregistrer 60 secondes au téléphone pour corriger son rythme et sa posture.',
      'Terminer chaque échange important par un résumé clair : qui fait quoi, pour quand.',
    ],
    checklist: [
      'Commencer sa prochaine demande importante par le point principal dès la 1re phrase.',
      'Reformuler le point de vue de l’autre avant de défendre le sien lors d’un désaccord.',
      'Marquer une pause de deux secondes au lieu de remplir les silences.',
      'Conclure un échange clé par un petit récapitulatif écrit.',
    ],
    relatedIds: ['car-negociation', 'car-reseau', 'mkt-copywriting'],
  },
  {
    id: 'car-reseau',
    domain: 'carriere',
    code: 'C04',
    title: 'Bâtir un réseau utile et authentique',
    subtitle: 'Créer des relations de confiance avant d’en avoir besoin, sans flatterie ni maladresse.',
    level: 'Intermédiaire',
    readMinutes: 5,
    summary: 'Entretenir un cercle restreint mais vivant, apporter de la valeur en premier et rester mémorable.',
    lead: 'Les meilleures opportunités — postes, partenariats, recommandations, premiers clients — circulent souvent entre personnes qui se font confiance avant même d’être publiées. Le vrai réseau n’est pas une collection de cartes de visite : c’est une réputation de fiabilité.',
    keyTakeaways: [
      'Offrir de l’aide, une ressource utile ou une mise en relation avant de demander quoi que ce soit.',
      'La qualité de 15 relations entretenues bat largement 2 000 contacts passifs.',
      'Tenir ses petites promesses (rappeler, envoyer un document) construit plus vite que n’importe quel discours.',
    ],
    sections: [
      {
        heading: 'Écrire un premier message simple qui obtient une réponse',
        paragraphs: [
          'Les gens répondent rarement aux messages vagues (« on peut échanger ? ») mais apprécient les demandes précises, courtes et respectueuses de leur temps.',
        ],
        bullets: [
          'Mentionner précisément pourquoi vous les contactez (un travail, un post, une recommandation).',
          'Poser une seule question claire qui demande moins de deux minutes à répondre.',
          'Remercier brièvement et donner des nouvelles si leur conseil vous a servi.',
        ],
      },
      {
        heading: 'La routine mensuelle de 20 minutes',
        paragraphs: [
          'Entretenir son réseau devient naturel lorsqu’on s’en occupe calmement tout au long de l’année plutôt qu’uniquement en urgence.',
        ],
        bullets: [
          'Envoyer un court message sincère à 2 ou 3 anciens collègues, mentors ou clients.',
          'Partager une fois par mois ce que vous apprenez ou construisez de concret.',
          'Présenter deux personnes de votre entourage qui auraient vraiment intérêt à se connaître.',
        ],
      },
    ],
    mistakes: [
      'Apparaître uniquement lorsqu’on a besoin d’un travail, d’un prêt ou d’un service.',
      'Envoyer des messages copiés-collés impersonnels.',
      'Promettre de donner des nouvelles sans jamais le faire.',
    ],
    bestPractices: [
      'Noter brièvement le contexte de chaque rencontre intéressante pour s’en souvenir.',
      'Toujours remercier et valoriser publiquement les personnes qui vous ont aidé.',
      'Miser sur la régularité et la générosité sur plusieurs années.',
    ],
    checklist: [
      'Identifier 10 personnes dont vous respectez le parcours ou le sérieux.',
      'Écrire cette semaine un message simple sans rien demander à 2 d’entre elles.',
      'Partager une astuce, un retour ou un contact utile à quelqu’un de son cercle.',
      'Tenir une petite note avec les personnes à saluer tous les trimestres.',
    ],
    relatedIds: ['car-communication', 'car-cv-entretien', 'fin-revenus-multiples'],
  },
];
