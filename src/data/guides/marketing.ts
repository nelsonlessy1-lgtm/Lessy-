import type { Guide } from '../../types';

export const MARKETING_GUIDES: Guide[] = [
  {
    id: 'mkt-positionnement',
    domain: 'marketing',
    code: 'M01',
    title: 'Positionnement et proposition de valeur',
    subtitle: 'Définir une place claire dans l’esprit du client avant de dépenser un euro en communication.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'La méthode April Dunford adaptée en 5 étapes pour différencier durablement une offre.',
    lead: 'Le positionnement n’est pas un slogan publicitaire : c’est le contexte qui rend la valeur d’un produit évidente. Lorsqu’une offre peine à vendre, le problème vient rarement du manque de publicité, mais d’une comparaison défavorable ou d’une cible trop vague.',
    keyTakeaways: [
      'Partir de l’alternative réelle du client (souvent un tableur, un concurrent indirect ou l’inaction).',
      'Lister des attributs factuels et uniques, puis les traduire en bénéfices concrets.',
      'Choisir une catégorie de marché qui met naturellement en valeur vos forces.',
      'Vérifier la promesse avec la règle des cinq secondes : Qui ? Quoi ? Pourquoi mieux ?',
    ],
    sections: [
      {
        heading: 'Les cinq piliers du positionnement',
        paragraphs: [
          'Un positionnement solide relie cinq éléments cohérents. Changer un seul d’entre eux — par exemple passer d’une cible grand public à une cible professionnelle — impose de recalibrer les quatre autres.',
        ],
        table: {
          headers: ['Pilier', 'Question clé', 'Exemple concret'],
          rows: [
            { label: 'Alternatives concurrentes', value: 'Que ferait le client sans vous ?', note: 'Carnet papier, agence locale, ne rien faire' },
            { label: 'Attributs différenciants', value: 'Qu’avez-vous qu’ils n’ont pas ?', note: 'Formule sans parfum, livraison le jour même' },
            { label: 'Valeur perçue', value: 'Quel résultat cela produit-il ?', note: 'Zéro irritation, 4 heures gagnées par semaine' },
            { label: 'Segment idéal', value: 'Qui y attache le plus de prix ?', note: 'Peaux réactives urbaines, dirigeants occupés' },
            { label: 'Catégorie de marché', value: 'Dans quel rayon vous classe-t-on ?', note: 'Dermo-cosmétique minimaliste' },
          ],
        },
      },
      {
        heading: 'La formule de proposition de valeur',
        paragraphs: [
          'Évitez les superlatifs creux (« innovant », « premium », « leader »). Une proposition de valeur mémorable énonce le mécanisme qui produit un changement mesurable pour un groupe précis.',
        ],
        formula: {
          label: 'Structure canonique',
          expression: 'Pour [cible précise] qui [problème urgent], [marque] est [catégorie] qui [bénéfice unique], contrairement à [alternative].',
          explanation: 'Cette phrase sert de boussole interne pour vos pages d’accueil, vos fiches produit et vos argumentaires commerciaux.',
        },
      },
    ],
    mistakes: [
      'Vouloir plaire à « tout le monde de 18 à 65 ans », ce qui dilue l’impact du message.',
      'Confondre caractéristiques techniques et bénéfices ressentis par le client.',
      'Copier le vocabulaire du leader de marché au lieu d’occuper un angle différent.',
    ],
    bestPractices: [
      'Interroger 10 clients satisfaits avec le verbatim exact qu’ils utilisent pour recommander le produit.',
      'Tester deux titres de page d’accueil présentant deux angles distincts avant de figer la charte.',
      'Documenter explicitement qui n’est pas votre client cible.',
    ],
    checklist: [
      'Lister les 3 alternatives réelles choisies par vos prospects.',
      'Traduire chaque caractéristique produit en un résultat concret.',
      'Rédiger une phrase de positionnement claire de moins de 25 mots.',
      'Faire lire la page d’accueil 5 secondes à un inconnu et lui demander ce que vous vendez.',
    ],
    relatedIds: ['mkt-copywriting', 'cro-canaux', 'mod-capsule'],
  },
  {
    id: 'mkt-copywriting',
    domain: 'marketing',
    code: 'M02',
    title: 'Copywriting et psychologie de la persuasion',
    subtitle: 'Écrire des textes clairs qui retiennent l’attention, lèvent les doutes et déclenchent l’action.',
    level: 'Fondamental',
    readMinutes: 7,
    summary: 'Structures AIDA, PAS, BAB et principes d’influence de Cialdini appliqués au digital.',
    lead: 'Un bon texte de vente ne force jamais la main : il met des mots précis sur une frustration déjà présente et trace un chemin crédible vers sa résolution. La clarté bat toujours la créativité obscure.',
    keyTakeaways: [
      'Consacrer 50 % du temps de rédaction à l’accroche et à la promesse initiale.',
      'Utiliser des preuves spécifiques (chiffres, témoignages nommés, démonstrations) plutôt que des adjectifs.',
      'Un paragraphe = une idée ; une page = un objectif d’action principal.',
    ],
    sections: [
      {
        heading: 'Trois structures éprouvées',
        paragraphs: [
          'Choisir une structure évite la page blanche et garantit une progression logique entre émotion, logique et preuve.',
        ],
        table: {
          headers: ['Modèle', 'Déroulé', 'Usage idéal'],
          rows: [
            { label: 'AIDA', value: 'Attention · Intérêt · Désir · Action', note: 'Pages de vente, publicités, lancements' },
            { label: 'PAS', value: 'Problème · Agitation · Solution', note: 'E-mails courts, accroches réseaux sociaux' },
            { label: 'BAB', value: 'Avant · Après · Pont (méthode)', note: 'Études de cas, newsletters, avant/après' },
          ],
        },
      },
      {
        heading: 'Les leviers de persuasion éthiques',
        paragraphs: [
          'Popularisés par Robert Cialdini, ces mécanismes psychologiques guident les décisions rapides lorsque l’information est abondante.',
        ],
        bullets: [
          'Preuve sociale : avis clients authentiques, études chiffrées, cas réels vérifiables.',
          'Réciprocité : offrir un guide, un échantillon ou un outil utile avant de vendre.',
          'Autorité : démonstrations techniques, certifications réelles, expertise documentée.',
          'Cohérence : proposer un premier engagement modeste (lecture, essai, quiz).',
          'Rareté honnête : éditions réellement limitées ou dates de fermeture réelles (jamais de faux compte à rebours).',
        ],
      },
    ],
    mistakes: [
      'Enchaîner les promesses exagérées qui déclenchent immédiatement la méfiance.',
      'Terminer avec trois boutons d’action concurrents qui paralysent le lecteur.',
      'Parler de soi (« Nous sommes fiers… ») au lieu de parler du lecteur (« Vous gagnez… »).',
    ],
    bestPractices: [
      'Remplacer chaque affirmation abstraite par un exemple chiffré ou observable.',
      'Lire son texte à voix haute : toute phrase qui essouffle doit être coupée en deux.',
      'Placer la réponse aux 3 objections principales juste à côté du bouton d’action.',
    ],
    checklist: [
      'Vérifier que le titre annonce un bénéfice clair et spécifique.',
      'Intégrer au moins une preuve concrète près de l’appel à l’action.',
      'Supprimer les adverbes inutiles (« très », « vraiment », « extrêmement »).',
      'Garder un seul bouton d’action principal par section clé.',
    ],
    relatedIds: ['mkt-positionnement', 'mkt-branding', 'cro-experimentation'],
  },
  {
    id: 'mkt-mix-pricing',
    domain: 'marketing',
    code: 'M03',
    title: 'Mix marketing 7P et stratégie de prix',
    subtitle: 'Fixer un prix juste, cohérent avec la marque, les marges et la psychologie d’achat.',
    level: 'Intermédiaire',
    readMinutes: 7,
    summary: 'Au-delà du produit : prix basé sur la valeur, ancrage, marges et cohérence des 7P.',
    lead: 'Le prix est le levier de rentabilité le plus puissant : une hausse maîtrisée de 10 % se répercute presque intégralement en marge nette, là où un volume supplémentaire exige davantage de coûts logistiques et publicitaires.',
    keyTakeaways: [
      'Trois méthodes de tarification : coût majoré, alignement concurrentiel, valeur perçue.',
      'Un prix trop bas peut dégrader la perception de qualité (effet Veblen dans la mode et la beauté).',
      'Les offres structurées en 3 paliers orientent naturellement vers l’option intermédiaire.',
    ],
    sections: [
      {
        heading: 'Le cadre des 7P',
        paragraphs: [
          'Le marketing opérationnel aligne sept dimensions. Une dissonance — par exemple un soin vendu cher mais livré dans un carton abîmé — brise instantanément la confiance.',
        ],
        bullets: [
          'Produit : qualité intrinsèque, packaging, garantie et expérience d’ouverture.',
          'Prix : niveau tarifaire, facilités de paiement, structure d’offres groupées.',
          'Place (Distribution) : e-commerce direct, boutiques physiques, détaillants sélectifs.',
          'Promotion : publicité, relations presse, contenu éditorial, bouche-à-oreille.',
          'Personnel : ton du service client, conseil en boutique, expertise humaine.',
          'Processus : simplicité de commande, délais d’expédition, retours fluides.',
          'Preuve physique : qualité du site, photos, boutique, avis et certificats.',
        ],
      },
      {
        heading: 'Calcul de la marge et du coefficient multiplicateur',
        paragraphs: [
          'Beaucoup de créateurs confondent taux de marge et taux de marque. Vérifiez toujours votre prix plancher avant toute promotion.',
        ],
        formula: {
          label: 'Taux de marge brute',
          expression: 'Marge brute (%) = ((Prix de vente HT - Coût de revient) / Prix de vente HT) × 100',
          explanation: 'En e-commerce mode et beauté, une marge brute inférieure à 60 % laisse peu d’espace pour absorber la publicité et la logistique.',
        },
      },
    ],
    mistakes: [
      'Brader systématiquement avec des promotions permanentes qui habituent le client à attendre.',
      'Fixer son prix uniquement d’après ses coûts sans mesurer la valeur perçue.',
      'Ignorer les frais cachés : retours, frais bancaires, emballage et acquisition.',
    ],
    bestPractices: [
      'Créer des lots (bundles) qui augmentent le panier moyen sans dévaloriser le prix unitaire.',
      'Tester la sensibilité prix avec la méthode Van Westendorp (4 questions aux prospects).',
      'Expliquer factuellement la composition du prix (matières, confection, recherche).',
    ],
    checklist: [
      'Calculer le coût complet unitaire (fabrication, emballage, logistique, frais de paiement).',
      'Vérifier que la marge brute absorbe au moins 2 à 3 fois le coût d’acquisition prévu.',
      'Comparer votre grille tarifaire à 3 concurrents directs et 2 substituts.',
      'Prévoir une politique claire de promotions (fréquence limitée dans l’année).',
    ],
    relatedIds: ['cro-unit-economics', 'mkt-positionnement', 'mod-matieres'],
  },
  {
    id: 'mkt-seo-contenu',
    domain: 'marketing',
    code: 'M04',
    title: 'SEO et stratégie de contenu durable',
    subtitle: 'Attirer un trafic qualifié mois après mois sans dépendre uniquement des enchères publicitaires.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Intention de recherche, architecture en cocons sémantiques, technique et distribution.',
    lead: 'Contrairement à la publicité qui s’arrête dès que le budget est coupé, le référencement naturel et le contenu de fond constituent un actif cumulatif. La clé n’est pas de publier plus, mais de répondre mieux à une intention précise.',
    keyTakeaways: [
      'Chaque page doit cibler une seule intention de recherche (informationnelle, comparative ou transactionnelle).',
      'L’autorité repose sur trois piliers : technique saine, contenu original utile et liens entrants pertinents.',
      'Mesurer le SEO en conversions et en leads qualifiés, pas seulement en volume de clics.',
    ],
    sections: [
      {
        heading: 'Aligner le contenu sur l’intention',
        paragraphs: [
          'Avant d’écrire un article, regardez les dix premiers résultats pour le mot-clé visé : le moteur vous indique déjà le format attendu par l’utilisateur.',
        ],
        table: {
          headers: ['Intention', 'Exemple de requête', 'Format optimal'],
          rows: [
            { label: 'Informationnelle', value: 'Comment appliquer du rétinol', note: 'Guide structuré pas à pas avec schémas' },
            { label: 'Commerciale', value: 'Meilleur sérum niacinamide', note: 'Comparatif transparent avec critères précis' },
            { label: 'Transactionnelle', value: 'Crème hydratante céramides 50ml', note: 'Fiche produit complète + avis + FAQ' },
          ],
        },
      },
      {
        heading: 'Les fondamentaux techniques indispensables',
        paragraphs: [
          'Un contenu brillant échoue si le site est lent ou illisible sur mobile. Quatre vérifications couvrent l’essentiel des besoins.',
        ],
        bullets: [
          'Balises title et H1 uniques, descriptives et alignées avec la requête principale.',
          'Chargement rapide (Core Web Vitals : images compressées WebP/AVIF, peu de scripts bloquants).',
          'Maillage interne logique reliant les guides piliers aux articles spécialisés et aux offres.',
          'Données structurées JSON-LD (FAQ, Article, Product) pour enrichir l’affichage.',
        ],
      },
    ],
    mistakes: [
      'Publier des dizaines de textes génériques qui répètent exactement les concurrents.',
      'Rédiger des pages en doublon sur le même sujet (cannibalisation de mots-clés).',
      'Oublier de mettre à jour les contenus piliers qui commencent à perdre des positions.',
    ],
    bestPractices: [
      'Privilégier la longue traîne au lancement (requêtes spécifiques à intention forte).',
      'Apporter une donnée propre : test réel, retour terrain, tableau comparatif ou illustration originale.',
      'Recycler chaque guide de fond en newsletter, carrousel court et fiche FAQ.',
    ],
    checklist: [
      'Classer 20 requêtes prioritaires selon leur intention et leur potentiel commercial.',
      'Rédiger des titres uniques de moins de 60 caractères.',
      'Vérifier la vitesse mobile et la lisibilité des polices sans zoom.',
      'Ajouter 2 à 3 liens internes vers des guides complémentaires dans chaque article.',
    ],
    relatedIds: ['inf-web-api', 'cro-canaux', 'mkt-copywriting'],
  },
  {
    id: 'mkt-branding',
    domain: 'marketing',
    code: 'M05',
    title: 'Identité de marque et codes visuels',
    subtitle: 'Construire une signature immédiatement reconnaissable dans la durée.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Plateforme de marque, cohérence typographique, ton éditorial et actifs distinctifs.',
    lead: 'Le branding ne se résume pas à un logo. C’est la mémoire émotionnelle et visuelle que vous laissez après chaque interaction : le choix d’un mot, la lumière d’une photo, la façon de gérer un retard de livraison.',
    keyTakeaways: [
      'Un actif distinctif (couleur, typographie, cadrage, tournure de phrase) ne fonctionne que par la répétition.',
      'Définir trois adjectifs de ton éditorial avec des exemples « On dit / On ne dit pas ».',
      'La simplicité vieillit mieux que les effets graphiques à la mode.',
    ],
    sections: [
      {
        heading: 'Construire une plateforme de marque concise',
        paragraphs: [
          'En une seule page, toute l’équipe doit comprendre ce que la marque défend et comment elle s’exprime.',
        ],
        bullets: [
          'Raison d’être : le problème concret que vous refusez d’accepter dans votre secteur.',
          'Valeurs prouvées : trois principes vérifiables par vos décisions réelles (pas des mots vagues).',
          'Territoire visuel : deux typographies complémentaires, une palette hiérarchisée (60-30-10) et une direction photo constante.',
          'Voix éditoriale : niveau de langage, tutoiement ou vouvoiement, rythme des phrases.',
        ],
      },
      {
        heading: 'La règle des 60-30-10 en direction artistique',
        paragraphs: [
          'En marketing comme en mode ou en design d’interface, l’équilibre visuel naît de la retenue chromatique.',
        ],
        table: {
          headers: ['Proportion', 'Rôle', 'Effet recherché'],
          rows: [
            { label: '60 %', value: 'Teinte dominante neutre', note: 'Apporte calme, espace et lisibilité' },
            { label: '30 %', value: 'Teinte structurelle secondaire', note: 'Organise la hiérarchie et les contrastes' },
            { label: '10 %', value: 'Accent identitaire', note: 'Guide le regard vers l’action et signe la marque' },
          ],
        },
      },
    ],
    mistakes: [
      'Changer de logo, de couleurs et de ton tous les six mois par lassitude interne.',
      'Utiliser des photos hétérogènes qui ne partagent ni la même lumière ni le même cadrage.',
      'Déclarer des valeurs écologiques ou éthiques sans preuve concrète vérifiable.',
    ],
    bestPractices: [
      'Tester la reconnaissance de vos visuels sans le logo : si l’on vous reconnaît encore, le branding fonctionne.',
      'Documenter un guide de style minimal de 2 pages accessible à tout prestataire.',
      'Préserver une cohérence absolue entre l’image en ligne et l’objet physique reçu.',
    ],
    checklist: [
      'Choisir 1 typographie de titre et 1 typographie de lecture maximum.',
      'Définir une palette 60-30-10 avec contraste AA vérifié.',
      'Rédiger 5 exemples de phrases « Nous écrivons ainsi / Jamais ainsi ».',
      'Créer une charte photo simple (lumière, fond, cadrage).',
    ],
    relatedIds: ['mod-couleurs', 'mkt-positionnement', 'bea-parfums-marketing'],
  },
  {
    id: 'mkt-reseaux-vente',
    domain: 'marketing',
    code: 'M06',
    title: 'Vendre sur TikTok, Instagram et WhatsApp Business',
    subtitle: 'Transformer de simples vues en messages sérieux et en vraies ventes, même avec un petit compte.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'La méthode simple pour publier des vidéos utiles, répondre vite sur WhatsApp et encaisser vos premières commandes.',
    lead: 'Vous n’avez pas besoin de 100 000 abonnés pour vendre en ligne. Quelques centaines de personnes vraiment intéressées suffisent largement si votre message est clair, si vous montrez la preuve de ce que vous vendez et si le chemin pour commander est simple.',
    keyTakeaways: [
      'Un bon profil explique en une phrase : ce que vous vendez, pour qui, et comment vous écrire.',
      'Montrer le produit en vrai, expliquer un problème ou partager un avis client vend mieux que les longs discours.',
      'WhatsApp Business transforme la curiosité en vente grâce à un catalogue propre et des réponses rapides.',
      'La régularité (3 à 5 publications simples par semaine) bat la perfection une fois par mois.',
    ],
    sections: [
      {
        heading: 'Quel réseau choisir pour commencer ?',
        paragraphs: [
          'Ne vous éparpillez pas sur cinq plateformes dès le premier jour. Choisissez un réseau pour attirer l’attention et WhatsApp Business pour conclure la vente calmement.',
        ],
        table: {
          headers: ['Plateforme', 'Son vrai rôle', 'Format qui marche'],
          rows: [
            { label: 'TikTok & Reels', value: 'Faire connaître à des inconnus', note: 'Vidéo courte de 20 à 45 secondes avec accroche claire' },
            { label: 'Instagram', value: 'Rassurer et montrer la qualité', note: 'Carrousels simples, stories du quotidien, preuves clients' },
            { label: 'WhatsApp Business', value: 'Discuter et fermer la vente', note: 'Catalogue photo, prix clairs, statut quotidien, liens de paiement' },
          ],
        },
      },
      {
        heading: 'Le plan simple d’une vidéo qui vend',
        paragraphs: [
          'Suivez ces quatre temps à chaque vidéo pour capter l’attention dès la première seconde sans paraître agressif.',
        ],
        bullets: [
          'Accroche (3 premières secondes) : posez la question exacte que votre client se pose ou montrez le résultat.',
          'Problème : décrivez brièvement ce qui bloque les gens aujourd’hui.',
          'Solution : montrez comment votre produit, guide ou service règle ce point concrètement.',
          'Action simple : terminez par une seule invitation (« Écris GUIDE en commentaire » ou « Clique sur le lien WhatsApp »).',
        ],
      },
    ],
    mistakes: [
      'Poster uniquement des affiches avec le prix, sans jamais expliquer à quoi sert le produit.',
      'Laisser les commentaires et messages privés sans réponse pendant 24 heures.',
      'Copier des danses à la mode au lieu de parler aux vrais problèmes de vos acheteurs.',
    ],
    bestPractices: [
      'Installer WhatsApp Business avec message d’accueil, catalogue produit et réponses enregistrées.',
      'Publier les témoignages et captures de livraisons réussies chaque semaine pour bâtir la confiance.',
      'Répondre aux questions fréquentes en vidéo : chaque question d’un prospect est une idée de contenu.',
    ],
    checklist: [
      'Clarifier votre bio en 2 lignes avec votre lien direct vers WhatsApp ou votre boutique.',
      'Créer 3 fiches dans votre catalogue WhatsApp Business avec photos nettes et prix.',
      'Préparer 5 idées de vidéos courtes répondant aux questions de vos clients.',
      'Mettre en place un message rapide donnant les infos de paiement (Wave, Orange Money, carte) et livraison.',
    ],
    relatedIds: ['mkt-tunnel-vente', 'mkt-copywriting', 'mkt-produits-digitaux'],
  },
  {
    id: 'mkt-produits-digitaux',
    domain: 'marketing',
    code: 'M07',
    title: 'Créer et vendre des produits digitaux',
    subtitle: 'Concevoir un guide, un modèle ou une mini-formation une seule fois et le vendre à l’infini.',
    level: 'Fondamental',
    readMinutes: 7,
    summary: 'Choisir un sujet demandé, fabriquer un produit simple et utile en un week-end, puis le livrer automatiquement.',
    lead: 'Le produit digital est l’un des moyens les plus accessibles pour démarrer en ligne : pas de stock à acheter, pas de colis à envoyer et une marge très élevée. La seule règle d’or est de vendre une solution claire qui fait gagner du temps ou de l’argent à votre acheteur.',
    keyTakeaways: [
      'Les produits digitaux les plus achetés sont courts, pratiques et rapides à utiliser.',
      'Commencez petit (un guide PDF ou un pack de modèles entre 2 000 et 15 000 FCFA / 5 à 25 €).',
      'Validez que le sujet intéresse avant de passer des semaines à tout fabriquer.',
      'Proposez un moyen de paiement simple que vos clients utilisent déjà au quotidien.',
    ],
    sections: [
      {
        heading: 'Cinq formats faciles qui se vendent très bien',
        paragraphs: [
          'Vous n’avez pas besoin d’être un grand expert mondial : il suffit d’avoir une étape d’avance et de bien organiser votre méthode.',
        ],
        table: {
          headers: ['Produit digital', 'Exemple concret', 'Temps pour créer'],
          rows: [
            { label: 'Guide pratique (PDF)', value: 'Réussir ses ventes WhatsApp en 7 jours', note: '1 à 2 week-ends' },
            { label: 'Modèles prêts à l’emploi', value: '30 modèles Canva pour boutiques ou restaurants', note: '3 à 5 jours' },
            { label: 'Feuille de calcul / Budget', value: 'Tableau simple pour suivre ses ventes et bénéfices', note: '2 à 3 jours' },
            { label: 'Mini-formation vidéo', value: '5 courtes vidéos pour apprendre un outil ou un métier', note: '1 à 2 semaines' },
            { label: 'Pack d’idées & scripts', value: '50 accroches vidéo prêtes à copier pour vendre', note: '2 à 4 jours' },
          ],
        },
      },
      {
        heading: 'Comment passer de l’idée à la première vente',
        paragraphs: [
          'Beaucoup de débutants restent bloqués pendant des mois à améliorer la couverture d’un ebook. Suivez ce parcours rapide en 4 étapes.',
        ],
        bullets: [
          'Choisir un problème précis que les gens essaient déjà de résoudre aujourd’hui.',
          'Créer un plan clair en 5 à 8 chapitres sans blabla inutile.',
          'Tester l’intérêt en publiant 3 vidéos ou posts gratuits sur le sujet et en proposant une précommande.',
          'Livrer le fichier proprement (lien privé, WhatsApp, plateforme de vente en ligne) et demander un avis aux premiers acheteurs.',
        ],
      },
    ],
    mistakes: [
      'Écrire un guide de 150 pages trop long que personne ne finit jamais.',
      'Choisir un sujet trop vague (« Devenir riche ») au lieu d’un résultat concret.',
      'Attendre d’avoir un site web parfait pour faire sa toute première vente.',
    ],
    bestPractices: [
      'Inclure une liste d’actions ou des exemples prêts à copier dans chaque produit.',
      'Vendre moins cher aux 10 premiers clients en échange de leur retour honnête.',
      'Utiliser les retours et questions reçus pour améliorer la version suivante.',
    ],
    checklist: [
      'Écrire en une phrase le problème précis réglé par votre produit digital.',
      'Choisir un format simple (PDF pratique, modèles ou mini-vidéos).',
      'Fixer un prix accessible et cohérent avec la valeur apportée.',
      'Tester votre lien de téléchargement et votre moyen de paiement sur téléphone.',
    ],
    relatedIds: ['mkt-reseaux-vente', 'mkt-tunnel-vente', 'mkt-freelance-affiliation'],
  },
  {
    id: 'mkt-freelance-affiliation',
    domain: 'marketing',
    code: 'M08',
    title: 'Gagner ses premiers revenus en ligne : freelance & affiliation',
    subtitle: 'Démarrer sans budget de départ en vendant une compétence utile ou en recommandant des produits fiables.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Comparer les deux chemins les plus rapides pour encaisser ses premiers euros ou FCFA sur Internet.',
    lead: 'Avant d’investir dans un stock ou de la publicité payante, deux modèles permettent de commencer presque gratuitement : vendre un service en freelance (votre temps et votre savoir-faire) ou faire de l’affiliation (recommander un produit utile et toucher une commission sur chaque vente).',
    keyTakeaways: [
      'Le freelance rapporte plus vite car un seul client peut déjà couvrir vos besoins de départ.',
      'L’affiliation demande zéro service après-vente, mais exige de bâtir la confiance avec du contenu honnête.',
      'Évitez les promesses magiques (« gagner 500 € par jour sans rien faire ») : les vrais revenus viennent de la valeur rendue.',
    ],
    sections: [
      {
        heading: 'Freelance ou affiliation : comment choisir ?',
        paragraphs: [
          'Vous pouvez même combiner les deux : proposer un service simple pour gagner vite, puis recommander les outils que vous utilisez réellement.',
        ],
        table: {
          headers: ['Critère', 'Vendre un service (Freelance)', 'Affiliation (Commission)'],
          rows: [
            { label: 'Premiers gains', value: 'Rapides (quelques jours à semaines)', note: 'Progressifs (le temps de créer une audience)' },
            { label: 'Exemples simples', value: 'Montage vidéo, visuels Canva, gestion de pages, rédaction', note: 'Outils web, formations utiles, boutiques partenaires' },
            { label: 'Effort principal', value: 'Trouver des clients et livrer du bon travail', note: 'Créer des avis honnêtes et des démonstrations' },
            { label: 'Capital de départ', value: 'Téléphone ou ordinateur + connexion', note: 'Presque zéro (un compte social ou un blog)' },
          ],
        },
      },
      {
        heading: 'Cinq compétences faciles à apprendre et très demandées',
        paragraphs: [
          'Les commerçants, marques et créateurs ont tous besoin d’aide pour vendre plus en ligne.',
        ],
        bullets: [
          'Montage de vidéos courtes (TikTok, Reels, YouTube Shorts) avec sous-titres propres.',
          'Création de visuels et catalogues simples sur Canva pour les boutiques.',
          'Gestion des messages clients et commandes sur Instagram / WhatsApp Business.',
          'Rédaction de fiches produits et textes de vente clairs.',
          'Création de petites vidéos d’avis réalistes (UGC) pour les marques locales.',
        ],
      },
    ],
    mistakes: [
      'Promouvoir des produits douteux ou que vous n’avez jamais vérifiés pour une grosse commission.',
      'Envoyer un message copier-coller à 100 inconnus au lieu de montrer une vraie amélioration.',
      'Travailler sans définir clairement le prix, le délai et le nombre de modifications avant de commencer.',
    ],
    bestPractices: [
      'Réaliser 2 ou 3 exemples concrets gratuits (portfolio simple) pour prouver ce que vous savez faire.',
      'Contacter 5 boutiques ou entrepreneurs par jour avec une idée précise pour les aider à vendre plus.',
      'Rester transparent en affiliation : recommandez seulement ce qui vous a vraiment servi.',
    ],
    checklist: [
      'Choisir une seule compétence précise ou une thématique claire pour vos recommandations.',
      'Préparer 3 exemples concrets visibles sur un lien simple ou dans votre galerie.',
      'Fixer une offre de départ claire avec prix et délai annoncé.',
      'Envoyer vos 5 premiers messages personnalisés cette semaine.',
    ],
    relatedIds: ['mkt-produits-digitaux', 'mkt-reseaux-vente', 'car-cv-entretien'],
  },
  {
    id: 'mkt-pub-en-ligne',
    domain: 'marketing',
    code: 'M09',
    title: 'Publicité en ligne (Meta & TikTok Ads) sans gaspiller',
    subtitle: 'Comprendre comment payer pour toucher plus de clients tout en protégeant votre budget.',
    level: 'Intermédiaire',
    readMinutes: 7,
    summary: 'Tester avec un petit budget, choisir le bon objectif et lire les chiffres qui comptent vraiment.',
    lead: 'La publicité en ligne est un amplificateur : si votre offre vend déjà un peu naturellement, la publicité apporte beaucoup plus de clients rapidement. À l’inverse, lancer une pub sur une offre floue revient à brûler de l’argent plus vite.',
    keyTakeaways: [
      'Choisissez toujours le vrai objectif voulu (Messages ou Ventes), jamais juste « Booster pour avoir des J’aime ».',
      'Testez au moins 2 à 3 visuels ou vidéos différents avec un petit budget avant d’augmenter.',
      'Regardez le prix d’une vraie conversation ou d’une vente — pas le nombre de vues.',
    ],
    sections: [
      {
        heading: 'Les 4 chiffres simples pour savoir si votre pub marche',
        paragraphs: [
          'Inutile d’être mathématicien pour piloter vos campagnes. Surveillez seulement ces indicateurs clairs.',
        ],
        table: {
          headers: ['Chiffre', 'Question simple', 'Ce qu’il faut faire si c’est faible'],
          rows: [
            { label: 'Taux de clic', value: 'Est-ce que la vidéo donne envie d’appuyer ?', note: 'Changer les 3 premières secondes et le titre' },
            { label: 'Coût par message', value: 'Combien coûte un client qui m’écrit ?', note: 'Préciser votre cible et clarifier l’offre' },
            { label: 'Taux de conclusion', value: 'Combien de discussions deviennent une vente ?', note: 'Améliorer votre réponse WhatsApp ou votre page' },
            { label: 'Bénéfice réel', value: 'Est-ce que je gagne plus que ce que j’ai payé ?', note: 'Couper la pub ou augmenter le panier moyen' },
          ],
        },
      },
      {
        heading: 'Règle simple pour débuter en sécurité',
        paragraphs: [
          'Ne misez jamais tout votre argent sur une seule journée de publicité.',
        ],
        bullets: [
          'Commencez avec un petit budget quotidien que vous pouvez accepter de tester pendant 4 à 5 jours.',
          'Écrivez un message naturel qui ressemble à une vraie recommandation, pas à un panneau criard.',
          'Coupez une annonce qui coûte cher sans apporter de messages ou de ventes après quelques jours.',
          'Augmentez doucement le budget (+20 à 30 %) uniquement sur la vidéo qui rapporte déjà de vraies commandes.',
        ],
      },
    ],
    mistakes: [
      'Cliquer sur le bouton bleu « Booster la publication » qui vise souvent des curieux qui n’achètent pas.',
      'Changer tous les réglages au bout de 5 heures sans laisser le temps au test.',
      'Oublier de calculer sa marge produit avant de fixer le coût acceptable par vente.',
    ],
    bestPractices: [
      'Réutiliser une vidéo organique qui a déjà bien fonctionné gratuitement comme publicité.',
      'Préciser votre zone de livraison, votre prix ou votre avantage clé dès l’annonce pour filtrer les curieux.',
      'Noter vos résultats chaque semaine dans un tableau simple.',
    ],
    checklist: [
      'Valider d’abord que votre offre a déjà convaincu quelques clients sans publicité.',
      'Calculer le bénéfice exact gagné sur une vente avant de définir le budget pub.',
      'Préparer 2 vidéos courtes différentes à tester en parallèle.',
      'Fixer une date précise (jour 4) pour analyser les ventes réelles et ajuster.',
    ],
    relatedIds: ['mkt-tunnel-vente', 'mkt-copywriting', 'mkt-mix-pricing'],
  },
  {
    id: 'mkt-tunnel-vente',
    domain: 'marketing',
    code: 'M10',
    title: 'Transformer un visiteur en client : le tunnel simple',
    subtitle: 'Guider doucement une personne qui vous découvre jusqu’à l’achat et la recommandation.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Le parcours en 4 étapes claires (Attirer, Capturer, Rassurer, Vendre) avec suivi WhatsApp ou e-mail.',
    lead: 'La plupart des gens n’achètent pas la toute première fois qu’ils vous voient. Un tunnel de vente n’est pas un piège compliqué : c’est simplement un chemin clair pour garder le contact, prouver votre sérieux et rappeler votre offre au bon moment.',
    keyTakeaways: [
      'Offrir une petite aide gratuite (astuce, mini-guide, échantillon) permet de garder le contact avec les intéressés.',
      'Une bonne page de vente répond aux 3 peurs : « Est-ce pour moi ? », « Est-ce fiable ? », « Comment je paie ? ».',
      'Relancer poliment une personne intéressée double souvent le nombre de commandes finales.',
    ],
    sections: [
      {
        heading: 'Les 4 étapes d’un tunnel qui marche pour tous',
        paragraphs: [
          'Que vous vendiez un ebook, une robe, un soin visage ou un service freelance, ce schéma simple fonctionne partout.',
        ],
        table: {
          headers: ['Étape', 'Objectif', 'Outil concret'],
          rows: [
            { label: '1. Attirer', value: 'Se faire découvrir par la bonne personne', note: 'Vidéo courte, post utile, publicité ciblée' },
            { label: '2. Capturer', value: 'Ne pas perdre la personne intéressée', note: 'Contact WhatsApp, liste e-mail, mini-guide gratuit' },
            { label: '3. Rassurer', value: 'Prouver que vous êtes sérieux et utile', note: 'Témoignages réels, démonstration, FAQ claire' },
            { label: '4. Vendre & suivre', value: 'Rendre le paiement simple et fidéliser', note: 'Lien clair, paiement mobile/carte, suivi après achat' },
          ],
        },
      },
      {
        heading: 'Une relance polie en 3 messages',
        paragraphs: [
          'Quand un prospect vous demande le prix puis ne répond plus, il est souvent simplement occupé. Envoyez des suivis respectueux et utiles.',
        ],
        bullets: [
          'Le lendemain : « Bonjour, avez-vous eu le temps de voir les détails ? Je reste disponible si vous avez une question. »',
          '3 jours plus tard : partager une preuve (photo client, résultat obtenu ou réponse à une question fréquente).',
          'Une semaine plus tard : un dernier rappel simple précisant la disponibilité ou une petite offre limitée réelle.',
        ],
      },
    ],
    mistakes: [
      'Envoyer un visiteur froid directement vers un long formulaire compliqué.',
      'Ne jamais relancer les personnes qui ont déjà demandé le prix ou posé une question.',
      'Oublier de remercier un client satisfait et de lui demander un court avis.',
    ],
    bestPractices: [
      'Rendre chaque étape évidente sur téléphone (boutons visibles, texte court, prix transparent).',
      'Garder une trace simple des prospects chauds de la semaine pour faire le suivi.',
      'Proposer un produit complémentaire utile après une première commande réussie.',
    ],
    checklist: [
      'Dessiner sur une feuille le chemin exact d’un inconnu jusqu’à son paiement.',
      'Ajouter une petite ressource gratuite ou une FAQ claire avant votre offre.',
      'Écrire vos 2 messages de suivi polis prêts à envoyer.',
      'Demander systématiquement un retour aux clients heureux pour nourrir votre preuve sociale.',
    ],
    relatedIds: ['mkt-reseaux-vente', 'mkt-pub-en-ligne', 'mkt-copywriting'],
  },
];
