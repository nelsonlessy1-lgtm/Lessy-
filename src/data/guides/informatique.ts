import type { Guide } from '../../types';

export const INFORMATIQUE_GUIDES: Guide[] = [
  {
    id: 'inf-web-api',
    domain: 'informatique',
    code: 'I01',
    title: 'Comment fonctionne le Web : HTTP, DNS et API REST',
    subtitle: 'Comprendre le trajet exact d’une requête entre le navigateur, le serveur et la base de données.',
    level: 'Fondamental',
    readMinutes: 7,
    summary: 'DNS, TLS, verbes HTTP, codes de statut et conception propre d’API REST.',
    lead: 'Toute application moderne — boutique en ligne, réseau social ou outil métier — repose sur le même dialogue simple : un client envoie une requête structurée, un serveur traite la logique et renvoie une réponse typée.',
    keyTakeaways: [
      'Le DNS traduit un nom lisible en adresse IP ; HTTPS chiffre tout l’échange avec TLS.',
      'Les verbes HTTP expriment l’intention : GET (lire), POST (créer), PUT/PATCH (modifier), DELETE (supprimer).',
      'Les codes 2xx indiquent le succès, 4xx une erreur client, 5xx une défaillance serveur.',
    ],
    sections: [
      {
        heading: 'Anatomie d’un échange API REST',
        paragraphs: [
          'Une API claire modélise des ressources sous forme de noms au pluriel et s’appuie sur des réponses JSON prévisibles.',
        ],
        code: {
          language: 'HTTP',
          snippet: `POST /api/commandes HTTP/1.1
Host: exemple.fr
Authorization: Bearer <jeton>
Content-Type: application/json

{ "produitId": "sku_402", "quantite": 2 }

--- Réponse ---
HTTP/1.1 201 Created
{ "id": "cmd_981", "statut": "confirmee", "totalEur": 78 }`,
        },
      },
      {
        heading: 'Codes de statut essentiels à connaître',
        paragraphs: [
          'Utiliser le bon code évite des bugs silencieux côté frontend et facilite le débogage.',
        ],
        table: {
          headers: ['Code', 'Signification', 'Usage courant'],
          rows: [
            { label: '200 / 201', value: 'OK / Created', note: 'Lecture réussie ou ressource créée' },
            { label: '400 / 422', value: 'Bad Request', note: 'Données invalides ou champ manquant' },
            { label: '401 / 403', value: 'Unauthorized / Forbidden', note: 'Non connecté / Droits insuffisants' },
            { label: '404 / 429', value: 'Not Found / Too Many', note: 'Ressource absente / Limite atteinte' },
            { label: '500 / 503', value: 'Server Error', note: 'Bug interne ou service saturé' },
          ],
        },
      },
    ],
    mistakes: [
      'Renvoyer un code 200 OK avec un message d’erreur caché dans le JSON.',
      'Exposer des clés secrètes directement dans le code JavaScript envoyé au navigateur.',
      'Négliger la pagination sur une route susceptible de renvoyer des milliers d’enregistrements.',
    ],
    bestPractices: [
      'Valider systématiquement toutes les entrées côté serveur (schéma strict).',
      'Utiliser HTTPS partout et limiter les origines autorisées (CORS explicite).',
      'Versionner les API publiques et documenter chaque format de réponse.',
    ],
    checklist: [
      'Vérifier que chaque route utilise le verbe HTTP approprié.',
      'Protéger les routes privées par authentification et contrôle des droits.',
      'Mettre en place une pagination sur les listes volumineuses.',
      'Ne jamais renvoyer de trace interne (stack trace) en production.',
    ],
    relatedIds: ['inf-securite', 'inf-donnees-sql', 'inf-cloud-git'],
  },
  {
    id: 'inf-donnees-sql',
    domain: 'informatique',
    code: 'I02',
    title: 'Bases de données : SQL, NoSQL et indexation',
    subtitle: 'Choisir le bon stockage et structurer les données pour rester rapide à grande échelle.',
    level: 'Intermédiaire',
    readMinutes: 7,
    summary: 'Modèle relationnel, transactions ACID, compromis documentaires et optimisation des requêtes.',
    lead: 'Le code d’une interface change souvent ; le schéma de données reste des années. Un choix judicieux entre base relationnelle (PostgreSQL) et documentaire évite de douloureuses migrations.',
    keyTakeaways: [
      'SQL excelle pour les données structurées, les relations fortes et la cohérence stricte (paiements, commandes).',
      'NoSQL convient aux documents flexibles, aux journaux ou aux caches à très faible latence (Redis).',
      'Un index bien placé transforme une requête de plusieurs secondes en quelques millisecondes.',
    ],
    sections: [
      {
        heading: 'Comparer les grandes familles de stockage',
        paragraphs: [
          'Il n’existe pas de base universelle : les architectures solides combinent souvent une base principale et un cache spécialisé.',
        ],
        table: {
          headers: ['Famille', 'Points forts', 'Cas d’usage idéal'],
          rows: [
            { label: 'SQL (PostgreSQL)', value: 'Jointures, ACID, requêtes riches', note: 'SaaS, e-commerce, finance, comptes' },
            { label: 'Document (Firestore/Mongo)', value: 'Schéma souple, temps réel', note: 'Catalogues variés, synchro mobile' },
            { label: 'Clé-valeur (Redis)', value: 'Vitesse en mémoire (< 2 ms)', note: 'Cache, sessions, compteurs, rate limit' },
          ],
        },
      },
      {
        heading: 'Exemple de requête paramétrée et sûre',
        paragraphs: [
          'Les index accélèrent la lecture (WHERE, JOIN, ORDER BY) mais ralentissent légèrement l’écriture : indexez les colonnes réellement filtrées.',
        ],
        code: {
          language: 'SQL',
          snippet: `-- Création d'un index pour les commandes d'un client triées par date
CREATE INDEX idx_commandes_client_date
  ON commandes (client_id, cree_le DESC);

-- Requête paramétrée (immunisée contre l'injection SQL)
SELECT id, montant_ht, statut
FROM commandes
WHERE client_id = $1
ORDER BY cree_le DESC
LIMIT 20;`,
        },
      },
    ],
    mistakes: [
      'Construire des requêtes SQL en concaténant directement du texte utilisateur (faille critique).',
      'Oublier les sauvegardes automatiques et ne jamais tester une restauration.',
      'Charger toute une table en mémoire pour filtrer ensuite dans le code (problème N+1).',
    ],
    bestPractices: [
      'Utiliser des migrations versionnées pour toute modification de schéma.',
      'Stocker les montants financiers en centimes (entiers) pour éviter les erreurs d’arrondi flottant.',
      'Toujours conserver les dates en UTC et convertir à l’affichage.',
    ],
    checklist: [
      'Vérifier que chaque requête utilise des paramètres liés.',
      'Ajouter des index sur les clés étrangères et les filtres fréquents.',
      'Activer des sauvegardes quotidiennes automatiques.',
      'Limiter la taille maximale de chaque lecture par défaut.',
    ],
    relatedIds: ['inf-web-api', 'inf-algo', 'inf-securite'],
  },
  {
    id: 'inf-algo',
    domain: 'informatique',
    code: 'I03',
    title: 'Algorithmique et structures de données utiles',
    subtitle: 'Comprendre la complexité Big-O et choisir la structure qui évite les lenteurs.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Tableaux, tables de hachage, piles, files, arbres et raisonnement sur la performance.',
    lead: 'Un programme qui semble rapide sur 50 éléments peut geler sur 50 000. La notation Big-O mesure comment le temps d’exécution évolue quand la taille des données grandit.',
    keyTakeaways: [
      'Remplacer une double boucle O(n²) par une table de hachage (Map/Set) divise souvent le temps par cent.',
      'La recherche dichotomique O(log n) trouve un élément parmi un million en seulement 20 étapes.',
      'Choisir d’abord la bonne structure de données rend l’algorithme presque évident.',
    ],
    sections: [
      {
        heading: 'Repères de complexité temporelle',
        paragraphs: [
          'Ces ordres de grandeur guident les décisions quotidiennes de développement logiciel.',
        ],
        table: {
          headers: ['Notation', 'Nom', 'Comportement à 10 000 items'],
          rows: [
            { label: 'O(1)', value: 'Constante', note: 'Accès direct par clé (Map, index tableau)' },
            { label: 'O(log n)', value: 'Logarithmique', note: '14 comparaisons (recherche triée, index B-Tree)' },
            { label: 'O(n)', value: 'Linéaire', note: '1 parcours simple (filtre, somme)' },
            { label: 'O(n log n)', value: 'Linéarithmique', note: 'Tri efficace standard (Timsort, Mergesort)' },
            { label: 'O(n²)', value: 'Quadratique', note: '100 millions d’opérations — à éviter !' },
          ],
        },
      },
      {
        heading: 'Exemple concret : recherche rapide en JavaScript',
        paragraphs: [
          'Plutôt que d’appeler .find() dans une boucle, indexer une seule fois dans un Set ou un Map rend la vérification quasi instantanée.',
        ],
        code: {
          language: 'TypeScript',
          snippet: `// O(n²) : lent sur de grandes listes
const communsLent = listeA.filter(x => listeB.includes(x));

// O(n) : rapide même à 100 000 éléments
const ensembleB = new Set(listeB);
const communsRapide = listeA.filter(x => ensembleB.has(x));`,
        },
      },
    ],
    mistakes: [
      'Optimiser prématurément des boucles qui traitent seulement 10 éléments.',
      'Confondre lisibilité et code compact : une fonction claire vaut mieux qu’une astuce illisible.',
      'Ignorer la consommation mémoire lors de chargements massifs.',
    ],
    bestPractices: [
      'Utiliser Set pour tester la présence unique, Map pour associer des clés dynamiques.',
      'Mesurer avant et après toute optimisation avec des données de taille réaliste.',
      'Découper les problèmes complexes en petites fonctions pures et testables.',
    ],
    checklist: [
      'Repérer les boucles imbriquées sur des listes de taille variable.',
      'Utiliser un Set ou Map pour les vérifications répétées d’existence.',
      'Écrire au moins un test unitaire couvrant les cas limites (liste vide, doublons).',
      'Vérifier la stabilité du tri si l’ordre d’origine compte.',
    ],
    relatedIds: ['inf-donnees-sql', 'inf-ia-automatisation', 'inf-web-api'],
  },
  {
    id: 'inf-securite',
    domain: 'informatique',
    code: 'I04',
    title: 'Cybersécurité pratique : les essentiels OWASP',
    subtitle: 'Éviter les vulnérabilités qui causent 90 % des incidents sur le web.',
    level: 'Intermédiaire',
    readMinutes: 6,
    summary: 'Hachage de mots de passe, protection XSS/CSRF/SQLi, gestion des secrets et principe du moindre privilège.',
    lead: 'La sécurité n’est pas une couche qu’on ajoute la veille du lancement : c’est une hygiène de conception. Quelques règles simples protègent efficacement les utilisateurs et la réputation d’un produit.',
    keyTakeaways: [
      'Ne jamais stocker de mot de passe en clair ni avec MD5/SHA-1 : utiliser Argon2id ou bcrypt.',
      'Toujours vérifier les autorisations côté serveur : masquer un bouton dans l’UI n’est pas une sécurité.',
      'Activer l’authentification multi-facteurs (MFA) sur tous les comptes d’administration et cloud.',
    ],
    sections: [
      {
        heading: 'Les cinq protections prioritaires',
        paragraphs: [
          'Concentrez vos efforts en premier sur les failles les plus fréquemment exploitées.',
        ],
        table: {
          headers: ['Menace', 'Principe', 'Défense efficace'],
          rows: [
            { label: 'Injection SQL', value: 'Code injecté via un champ', note: 'Requêtes paramétrées / ORM strict' },
            { label: 'XSS', value: 'Script exécuté dans le navigateur', note: 'Échappement natif, bannir HTML brut non assaini' },
            { label: 'Contrôle d’accès cassé', value: 'Lire les données d’un autre client', note: 'Vérifier ownerId === session.userId sur le serveur' },
            { label: 'Fuite de secrets', value: 'Clé API publiée sur Git', note: 'Variables d’environnement (.env ignoré) + rotation' },
            { label: 'Force brute', value: 'Essais massifs de mots de passe', note: 'Rate limiting + blocage progressif + MFA' },
          ],
        },
      },
    ],
    mistakes: [
      'Publier un fichier .env contenant des clés privées dans un dépôt public.',
      'Faire confiance à un identifiant ou un prix envoyé par le client lors du paiement.',
      'Laisser des dépendances obsolètes présentant des failles critiques connues.',
    ],
    bestPractices: [
      'Appliquer le principe du moindre privilège à chaque clé et chaque rôle.',
      'Configurer les cookies de session en HttpOnly, Secure et SameSite.',
      'Journaliser les actions sensibles (connexion, changement d’e-mail, export) sans jamais logger de mots de passe.',
    ],
    checklist: [
      'Vérifier que .env figure dans .gitignore.',
      'Contrôler l’appartenance de la ressource côté serveur sur chaque route.',
      'Recalculer les prix et totaux exclusivement côté serveur.',
      'Activer la double authentification sur le dépôt de code et l’hébergeur.',
    ],
    relatedIds: ['inf-web-api', 'inf-cloud-git', 'inf-donnees-sql'],
  },
  {
    id: 'inf-cloud-git',
    domain: 'informatique',
    code: 'I05',
    title: 'Git, déploiement continu et architectures modernes',
    subtitle: 'Travailler proprement en équipe et livrer des mises à jour fiables sans coupure.',
    level: 'Fondamental',
    readMinutes: 6,
    summary: 'Workflow Git propre, tests automatisés, conteneurs Docker et surveillance de base.',
    lead: 'Une bonne organisation technique permet de livrer rapidement sans craindre de tout casser. Quelques conventions Git et un pipeline automatisé suffisent à transformer la qualité d’un projet.',
    keyTakeaways: [
      'Faire de petits commits atomiques avec des messages clairs décrivant le pourquoi.',
      'Toujours passer par une branche dédiée et une revue avant de fusionner sur main.',
      'Privilégier un monolithe modulaire propre avant d’envisager des microservices complexes.',
    ],
    sections: [
      {
        heading: 'Workflow Git essentiel',
        paragraphs: [
          'Ces commandes couvrent la majorité du travail quotidien et garantissent un historique lisible.',
        ],
        code: {
          language: 'Bash',
          snippet: `# Créer une branche dédiée à une fonctionnalité
git checkout -b feat/filtre-recherche

# Enregistrer uniquement les changements cohérents
git status
git add -p
git commit -m "Ajoute le filtre par niveau dans la bibliothèque"

# Envoyer pour relecture et intégration continue
git push -u origin feat/filtre-recherche`,
        },
      },
      {
        heading: 'Les trois piliers de la fiabilité en production',
        paragraphs: [
          'Lorsque l’application est en ligne, l’équipe doit savoir rapidement si elle fonctionne et pouvoir revenir en arrière.',
        ],
        bullets: [
          'Intégration continue (CI) : compilation, lint et tests automatisés à chaque changement.',
          'Environnements séparés : développement local, préproduction (staging) et production isolée.',
          'Observabilité sobre : suivi des erreurs, latence P95 et alertes actionnables (pas de bruit).',
        ],
      },
    ],
    mistakes: [
      'Adopter des microservices pour une petite équipe de deux personnes.',
      'Pousser directement du code non testé sur la branche de production.',
      'Faire un seul commit géant intitulé « fix » contenant 40 fichiers modifiés.',
    ],
    bestPractices: [
      'Prévoir un mécanisme de retour arrière (rollback) rapide en moins de 5 minutes.',
      'Rédiger un README clair permettant de lancer le projet en trois commandes.',
      'Épingler les versions de dépendances pour des builds reproductibles.',
    ],
    checklist: [
      'Protéger la branche principale (pas de push direct forcé).',
      'Automatiser la vérification de build et de lint avant chaque déploiement.',
      'Vérifier la séparation stricte entre clés de test et clés de production.',
      'Documenter la procédure d’installation locale dans le README.',
    ],
    relatedIds: ['inf-web-api', 'inf-securite', 'cro-experimentation'],
  },
  {
    id: 'inf-ia-automatisation',
    domain: 'informatique',
    code: 'I06',
    title: 'Systèmes modernes, API intelligentes et automatisation',
    subtitle: 'Concevoir des automatisations fiables, vérifiables et sobres sans céder à la complexité inutile.',
    level: 'Avancé',
    readMinutes: 6,
    summary: 'Webhooks, files d’attente, contexte documentaire, évaluation qualité et garde-fous.',
    lead: 'Automatiser un mauvais processus ne fait que produire des erreurs plus vite. Une architecture d’automatisation robuste associe déclencheurs fiables, sorties structurées, journalisation claire et validation humaine sur les décisions sensibles.',
    keyTakeaways: [
      'Préférer les sorties JSON structurées et validées par schéma pour relier des briques logicielles.',
      'Rendre chaque tâche automatisée idempotente : l’exécuter deux fois ne doit pas créer de doublon.',
      'Toujours mesurer le taux d’erreur et prévoir un mode dégradé manuel.',
    ],
    sections: [
      {
        heading: 'Les trois niveaux d’automatisation utile',
        paragraphs: [
          'Choisissez systématiquement le mécanisme le plus simple qui résout le besoin.',
        ],
        table: {
          headers: ['Niveau', 'Outil adapté', 'Exemple'],
          rows: [
            { label: 'Déterministe', value: 'Script / Webhook / Cron', note: 'Facture générée dès paiement validé' },
            { label: 'Asynchrone', value: 'File d’attente (Queue) + Retry', note: 'Envoi de milliers d’e-mails transactionnels' },
            { label: 'Assisté', value: 'Classification / Extraction guidée', note: 'Trier un ticket client avant réponse humaine' },
          ],
        },
      },
    ],
    mistakes: [
      'Automatiser un parcours critique sans alerte en cas d’échec silencieux.',
      'Ne pas prévoir de délai d’attente maximal (timeout) sur les appels externes.',
      'Envoyer des données sensibles ou personnelles vers des services tiers non vérifiés.',
    ],
    bestPractices: [
      'Appliquer des retries avec attente exponentielle sur les erreurs réseau temporaires.',
      'Séparer la collecte de contexte, le traitement et l’action finale pour faciliter le test.',
      'Mesurer le temps réellement économisé sur un mois avant d’étendre le système.',
    ],
    checklist: [
      'Documenter le comportement attendu en cas de panne d’un service externe.',
      'Valider strictement chaque réponse externe avant écriture en base.',
      'Prévoir un moyen simple de rejouer une tâche échouée sans doublon.',
      'Contrôler l’accès aux journaux contenant des données clients.',
    ],
    relatedIds: ['inf-algo', 'inf-web-api', 'cro-experimentation'],
  },
];
