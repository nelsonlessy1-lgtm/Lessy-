import type { DomainId } from '../types';

export interface VideoSlide {
  title: string;
  caption: string;
  image: string;
  durationSec: number;
}

export interface VideoLesson {
  id: string;
  domain: DomainId;
  title: string;
  description: string;
  durationLabel: string;
  thumbnail: string;
  relatedGuideId: string;
  slides: VideoSlide[];
}

export const VIDEO_LESSONS: VideoLesson[] = [
  {
    id: 'vid-reseaux-vente',
    domain: 'marketing',
    title: 'Vendre sur TikTok, Instagram & WhatsApp',
    description: 'Comment transformer de petites vues en vrais messages clients et ventes régulières.',
    durationLabel: '1 min 30',
    thumbnail: '/src/assets/images/video_content_creator_1798543925968.jpg',
    relatedGuideId: 'mkt-reseaux-vente',
    slides: [
      {
        title: 'Pas besoin d’être célèbre pour vendre',
        caption: 'Quelques centaines de personnes vraiment intéressées suffisent si votre message répond à un besoin concret.',
        image: '/src/assets/images/video_content_creator_1798543925968.jpg',
        durationSec: 22,
      },
      {
        title: 'Une accroche claire dès 3 secondes',
        caption: 'Montrez le résultat ou posez la vraie question que se pose votre client — sans introduction inutile.',
        image: '/src/assets/images/video_digital_sell_1798543925398.jpg',
        durationSec: 22,
      },
      {
        title: 'Concluez calmement sur WhatsApp',
        caption: 'Préparez un catalogue clair, vos prix transparents et vos moyens de paiement pour rassurer tout de suite.',
        image: '/src/assets/images/domain_marketing_1798499108220.jpg',
        durationSec: 23,
      },
      {
        title: 'La régularité fait la différence',
        caption: 'Trois vidéos simples et utiles par semaine valent mieux qu’une vidéo parfaite publiée une fois par mois.',
        image: '/src/assets/images/video_content_creator_1798543925968.jpg',
        durationSec: 23,
      },
    ],
  },
  {
    id: 'vid-produits-digitaux',
    domain: 'marketing',
    title: 'Créer et vendre un produit digital',
    description: 'Guide PDF, modèles ou mini-formation : créer une fois et vendre à l’infini sans stock.',
    durationLabel: '1 min 30',
    thumbnail: '/src/assets/images/video_digital_products_1798543925920.jpg',
    relatedGuideId: 'mkt-produits-digitaux',
    slides: [
      {
        title: 'Zéro stock, zéro colis à envoyer',
        caption: 'Un guide pratique, un tableau ou un pack de modèles se vend encore et encore depuis votre téléphone.',
        image: '/src/assets/images/video_digital_products_1798543925920.jpg',
        durationSec: 22,
      },
      {
        title: 'Réglez un problème précis',
        caption: 'Les gens achètent ce qui leur fait gagner du temps, éviter une erreur ou gagner plus d’argent.',
        image: '/src/assets/images/video_digital_sell_1798543925398.jpg',
        durationSec: 22,
      },
      {
        title: 'Commencez simple et testez vite',
        caption: 'Pas besoin d’un livre de 150 pages : un guide clair de 20 pages très concret se vend beaucoup mieux.',
        image: '/src/assets/images/hero_lessy_inspiring_1798543667638.jpg',
        durationSec: 23,
      },
      {
        title: 'Calculez vos objectifs en 1 minute',
        caption: 'Ouvrez l’outil Revenus en ligne dans Lessy pour simuler votre prix et le nombre de ventes par jour.',
        image: '/src/assets/images/video_digital_products_1798543925920.jpg',
        durationSec: 23,
      },
    ],
  },
  {
    id: 'vid-clients',
    domain: 'marketing',
    title: 'Trouver des clients et faire ses premières ventes',
    description: 'Expliquer simplement votre offre pour que les gens aient confiance et passent à l’achat.',
    durationLabel: '1 min 25',
    thumbnail: '/src/assets/images/video_digital_sell_1798543925398.jpg',
    relatedGuideId: 'mkt-tunnel-vente',
    slides: [
      {
        title: 'La clarté attire plus que le bruit',
        caption: 'Si un client comprend en cinq secondes ce que vous réglez pour lui, il s’arrête et vous écoute.',
        image: '/src/assets/images/video_digital_sell_1798543925398.jpg',
        durationSec: 21,
      },
      {
        title: 'Montrez le bénéfice concret',
        caption: 'Au lieu de vanter votre produit, expliquez le gain réel : temps gagné, sérénité ou meilleur résultat.',
        image: '/src/assets/images/domain_croissance_1798499109789.jpg',
        durationSec: 21,
      },
      {
        title: 'Prouvez par l’exemple',
        caption: 'Un seul vrai retour client satisfait rassure beaucoup plus que dix promesses exagérées.',
        image: '/src/assets/images/video_carriere_thumb_1798543669673.jpg',
        durationSec: 21,
      },
      {
        title: 'Relancez poliment et guidez l’achat',
        caption: 'Invitez clairement la personne à écrire ou commander, puis faites un petit suivi rassurant.',
        image: '/src/assets/images/video_digital_sell_1798543925398.jpg',
        durationSec: 22,
      },
    ],
  },
  {
    id: 'vid-budget',
    domain: 'finance',
    title: 'Comment organiser son argent sans stress',
    description: 'La méthode simple en 3 parts pour ne plus jamais subir la fin du mois.',
    durationLabel: '1 min 30',
    thumbnail: '/src/assets/images/video_finance_thumb_1798543668236.jpg',
    relatedGuideId: 'fin-budget-50-30-20',
    slides: [
      {
        title: 'Pourquoi l’argent disparaît vite',
        caption: 'Quand tout reste dans le même portefeuille, on dépense sans voir ce qui doit être protégé.',
        image: '/src/assets/images/video_finance_thumb_1798543668236.jpg',
        durationSec: 18,
      },
      {
        title: 'Partager dès que l’argent arrive',
        caption: 'Essayez la règle 50 / 30 / 20 : la moitié pour les besoins essentiels, un tiers pour le plaisir, le reste mis de côté.',
        image: '/src/assets/images/domain_finance_1798505404301.jpg',
        durationSec: 22,
      },
      {
        title: 'Créer un petit coussin de sécurité',
        caption: 'Même une petite somme épargnée chaque mois vous protège des imprévus sans avoir à emprunter.',
        image: '/src/assets/images/hero_lessy_inspiring_1798543667638.jpg',
        durationSec: 22,
      },
      {
        title: 'Passez à l’action aujourd’hui',
        caption: 'Ouvrez l’outil Budget dans Lessy, entrez votre revenu et voyez votre plan clair en quelques secondes.',
        image: '/src/assets/images/video_finance_thumb_1798543668236.jpg',
        durationSec: 20,
      },
    ],
  },
  {
    id: 'vid-ia',
    domain: 'productivite',
    title: 'Utiliser l’IA simplement pour gagner du temps',
    description: 'Apprenez à poser de bonnes questions pour mieux comprendre, rédiger et avancer.',
    durationLabel: '1 min 20',
    thumbnail: '/src/assets/images/video_ia_thumb_1798543669001.jpg',
    relatedGuideId: 'pro-ia-quotidien',
    slides: [
      {
        title: 'L’IA est un assistant, pas un chef',
        caption: 'Elle sert à expliquer, préparer des idées et faire gagner du temps — mais vous gardez toujours la décision finale.',
        image: '/src/assets/images/video_ia_thumb_1798543669001.jpg',
        durationSec: 20,
      },
      {
        title: 'Donnez un contexte précis',
        caption: 'Au lieu d’une phrase vague, précisez votre situation, ce que vous voulez obtenir et le ton souhaité.',
        image: '/src/assets/images/domain_productivite_1798505404076.jpg',
        durationSec: 20,
      },
      {
        title: 'Relisez et vérifiez toujours',
        caption: 'Ne partagez jamais vos mots de passe ni vos infos bancaires, et vérifiez les chiffres ou conseils importants.',
        image: '/src/assets/images/domain_informatique_1798499109984.jpg',
        durationSec: 20,
      },
      {
        title: 'Commencez par un seul usage',
        caption: 'Cette semaine, demandez-lui de préparer un message important ou de vous expliquer simplement un sujet difficile.',
        image: '/src/assets/images/video_ia_thumb_1798543669001.jpg',
        durationSec: 20,
      },
    ],
  },
  {
    id: 'vid-carriere',
    domain: 'carriere',
    title: 'Réussir un entretien et parler avec calme',
    description: 'Comment montrer votre vraie valeur en racontant vos expériences clairement.',
    durationLabel: '1 min 30',
    thumbnail: '/src/assets/images/video_carriere_thumb_1798543669673.jpg',
    relatedGuideId: 'car-cv-entretien',
    slides: [
      {
        title: 'Parlez de résultats concrets',
        caption: 'Un recruteur veut comprendre ce que vous savez résoudre, pas seulement lire une longue liste de tâches.',
        image: '/src/assets/images/video_carriere_thumb_1798543669673.jpg',
        durationSec: 22,
      },
      {
        title: 'Une histoire en 4 étapes simples',
        caption: 'Racontez la situation, votre rôle, ce que vous avez fait et le résultat obtenu — en moins de deux minutes.',
        image: '/src/assets/images/domain_carriere_1798505405063.jpg',
        durationSec: 24,
      },
      {
        title: 'Respirez et écoutez vraiment',
        caption: 'Parler plus lentement et marquer de courtes pauses donne tout de suite une image calme et sérieuse.',
        image: '/src/assets/images/hero_lessy_inspiring_1798543667638.jpg',
        durationSec: 22,
      },
      {
        title: 'Posez vos propres questions',
        caption: 'Demandez ce qui fera réussir votre arrivée au bout de trois mois : cela montre votre motivation et votre sérieux.',
        image: '/src/assets/images/video_carriere_thumb_1798543669673.jpg',
        durationSec: 22,
      },
    ],
  },
  {
    id: 'vid-sante',
    domain: 'sante',
    title: 'Mieux dormir pour avoir plus d’énergie',
    description: 'Quatre habitudes gratuites pour vous réveiller plus reposé dès cette semaine.',
    durationLabel: '1 min 20',
    thumbnail: '/src/assets/images/video_sante_thumb_1798543669849.jpg',
    relatedGuideId: 'san-sommeil',
    slides: [
      {
        title: 'La lumière du matin change tout',
        caption: 'Sortir dix minutes à la lumière du jour règle naturellement votre horloge interne pour le soir.',
        image: '/src/assets/images/video_sante_thumb_1798543669849.jpg',
        durationSec: 20,
      },
      {
        title: 'Attention au café trop tard',
        caption: 'Arrêtez le café et les boissons excitantes huit heures avant de dormir pour garder un sommeil profond.',
        image: '/src/assets/images/domain_sante_1798505404657.jpg',
        durationSec: 20,
      },
      {
        title: 'Posez le téléphone avant le lit',
        caption: 'Offrez-vous trente minutes calmes sans écran brillant : votre esprit s’endormira beaucoup plus vite.',
        image: '/src/assets/images/hero_lessy_inspiring_1798543667638.jpg',
        durationSec: 20,
      },
      {
        title: 'Une heure de réveil régulière',
        caption: 'Garder presque la même heure de lever chaque jour est le secret le plus simple contre la fatigue.',
        image: '/src/assets/images/video_sante_thumb_1798543669849.jpg',
        durationSec: 20,
      },
    ],
  },
  {
    id: 'vid-croissance',
    domain: 'croissance',
    title: 'Faire grandir un projet étape par étape',
    description: 'Tester une petite idée, garder ses premiers clients et bâtir une activité rentable.',
    durationLabel: '1 min 25',
    thumbnail: '/src/assets/images/video_croissance_1798544399729.jpg',
    relatedGuideId: 'cro-aarrr',
    slides: [
      {
        title: 'Testez vite avec une petite version',
        caption: 'Avant de dépenser beaucoup, proposez votre idée à 5 ou 10 vrais clients pour vérifier qu’elle leur est vraiment utile.',
        image: '/src/assets/images/video_croissance_1798544399729.jpg',
        durationSec: 21,
      },
      {
        title: 'Gardez d’abord vos premiers clients',
        caption: 'Un client satisfait qui revient acheter coûte beaucoup moins cher qu’un inconnu à convaincre de zéro.',
        image: '/src/assets/images/domain_croissance_1798499109789.jpg',
        durationSec: 21,
      },
      {
        title: 'Regardez ce qui rapporte vraiment',
        caption: 'Comparez toujours ce que vous dépensez pour trouver un client avec le bénéfice net qu’il vous laisse.',
        image: '/src/assets/images/video_finance_thumb_1798543668236.jpg',
        durationSec: 21,
      },
      {
        title: 'Avancez par petits tests réguliers',
        caption: 'Améliorez une seule chose chaque semaine : votre message, votre page ou votre suivi après commande.',
        image: '/src/assets/images/video_croissance_1798544399729.jpg',
        durationSec: 22,
      },
    ],
  },
  {
    id: 'vid-tech',
    domain: 'informatique',
    title: 'Comprendre le web et protéger ses comptes',
    description: 'Les bases simples du numérique pour travailler en ligne sans stress ni piratage.',
    durationLabel: '1 min 25',
    thumbnail: '/src/assets/images/video_tech_1798544398736.jpg',
    relatedGuideId: 'inf-securite',
    slides: [
      {
        title: 'Comment fonctionne un site web',
        caption: 'Votre téléphone affiche une page, demande les informations utiles à un serveur, puis les présente clairement.',
        image: '/src/assets/images/video_tech_1798544398736.jpg',
        durationSec: 21,
      },
      {
        title: 'Protégez vos mots de passe',
        caption: 'Utilisez un mot de passe différent pour chaque compte important et activez toujours la double vérification.',
        image: '/src/assets/images/domain_informatique_1798499109984.jpg',
        durationSec: 21,
      },
      {
        title: 'Méfiez-vous des faux messages',
        caption: 'Ne cliquez jamais sur un lien suspect qui réclame un code secret, un mot de passe ou un paiement urgent.',
        image: '/src/assets/images/video_ia_thumb_1798543669001.jpg',
        durationSec: 21,
      },
      {
        title: 'Sauvegardez l’essentiel',
        caption: 'Conservez vos fichiers importants et contacts sur le cloud pour ne jamais perdre votre travail si votre téléphone tombe en panne.',
        image: '/src/assets/images/video_tech_1798544398736.jpg',
        durationSec: 22,
      },
    ],
  },
  {
    id: 'vid-mode',
    domain: 'mode',
    title: 'Bien s’habiller avec une garde-robe simple',
    description: 'Choisir de bonnes matières, respecter ses proportions et assortir 3 couleurs facilement.',
    durationLabel: '1 min 20',
    thumbnail: '/src/assets/images/video_mode_1798544398231.jpg',
    relatedGuideId: 'mod-proportions',
    slides: [
      {
        title: 'La coupe compte plus que la marque',
        caption: 'Un vêtement simple et bien ajusté à vos épaules donne tout de suite une allure nette et soignée.',
        image: '/src/assets/images/video_mode_1798544398231.jpg',
        durationSec: 20,
      },
      {
        title: 'Trois couleurs maximum ensemble',
        caption: 'Une couleur principale neutre, une couleur secondaire douce et une petite touche d’accent suffisent toujours.',
        image: '/src/assets/images/domain_mode_1798499111000.jpg',
        durationSec: 20,
      },
      {
        title: 'Privilégiez les belles matières',
        caption: 'Coton épais, lin et laine respirent mieux, tombent joliment et durent beaucoup plus longtemps.',
        image: '/src/assets/images/video_mode_1798544398231.jpg',
        durationSec: 20,
      },
      {
        title: 'Achetez moins, mais mieux',
        caption: 'Dix pièces qui vont toutes ensemble valent mieux qu’une armoire pleine de vêtements jamais portés.',
        image: '/src/assets/images/domain_mode_1798499111000.jpg',
        durationSec: 20,
      },
    ],
  },
  {
    id: 'vid-style',
    domain: 'beaute',
    title: 'Prendre soin de sa peau simplement',
    description: 'Trois gestes essentiels chaque jour pour garder une peau saine sans dépenser trop.',
    durationLabel: '1 min 20',
    thumbnail: '/src/assets/images/domain_beaute_1798499110606.jpg',
    relatedGuideId: 'bea-actifs',
    slides: [
      {
        title: 'Nettoyer en douceur',
        caption: 'Matin et soir, lavez votre visage avec un produit doux qui ne tire pas et ne décape pas la peau.',
        image: '/src/assets/images/domain_beaute_1798499110606.jpg',
        durationSec: 20,
      },
      {
        title: 'Hydrater pour protéger',
        caption: 'Une crème hydratante adaptée maintient la barrière cutanée souple, même si vous avez la peau mixte ou grasse.',
        image: '/src/assets/images/video_sante_thumb_1798543669849.jpg',
        durationSec: 20,
      },
      {
        title: 'La protection solaire chaque matin',
        caption: 'C’est le geste le plus efficace contre les taches et le vieillissement prématuré de la peau.',
        image: '/src/assets/images/domain_beaute_1798499110606.jpg',
        durationSec: 20,
      },
      {
        title: 'La constance bat le superflu',
        caption: 'Mieux vaut trois produits utiles appliqués chaque jour que dix flacons agressifs mélangés au hasard.',
        image: '/src/assets/images/domain_beaute_1798499110606.jpg',
        durationSec: 20,
      },
    ],
  },
];

export function getVideosByDomain(domain: DomainId): VideoLesson[] {
  return VIDEO_LESSONS.filter((lesson) => lesson.domain === domain);
}

export function getPrimaryVideoForDomain(domain: DomainId): VideoLesson | undefined {
  return VIDEO_LESSONS.find((lesson) => lesson.domain === domain);
}
