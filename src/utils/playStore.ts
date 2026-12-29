export interface AssetLinkEntry {
  relation: string[];
  target: {
    namespace: 'android_app';
    package_name: string;
    sha256_cert_fingerprints: string[];
  };
}

const PACKAGE_NAME_REGEX = /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/i;
const SHA256_COLON_REGEX = /^([0-9A-Fa-f]{2}:){31}[0-9A-Fa-f]{2}$/;
const SHA256_COMPACT_REGEX = /^[0-9A-Fa-f]{64}$/;

export function isValidAndroidPackageName(packageName: string): boolean {
  const trimmed = packageName.trim();
  if (!trimmed || trimmed.length > 150) return false;
  return PACKAGE_NAME_REGEX.test(trimmed);
}

export function normalizeSha256Fingerprint(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, '');
  if (SHA256_COMPACT_REGEX.test(cleaned)) {
    const pairs = cleaned.toUpperCase().match(/.{2}/g);
    return pairs ? pairs.join(':') : '';
  }
  if (SHA256_COLON_REGEX.test(cleaned)) {
    return cleaned.toUpperCase();
  }
  return '';
}

export function isValidSha256Fingerprint(raw: string): boolean {
  return normalizeSha256Fingerprint(raw).length > 0;
}

export function parseFingerprintList(raw: string): {
  valid: string[];
  invalid: string[];
} {
  const tokens = raw
    .split(/[\n,;]+/)
    .map((item) => item.trim())
    .filter(Boolean);

  const valid: string[] = [];
  const invalid: string[] = [];

  for (const token of tokens) {
    const normalized = normalizeSha256Fingerprint(token);
    if (normalized) {
      if (!valid.includes(normalized)) {
        valid.push(normalized);
      }
    } else {
      invalid.push(token);
    }
  }

  return { valid, invalid };
}

export function buildAssetLinksPayload(
  packageName: string,
  fingerprints: string[],
): AssetLinkEntry[] | null {
  const trimmedPackage = packageName.trim();
  if (!isValidAndroidPackageName(trimmedPackage)) {
    return null;
  }

  const normalized = Array.from(
    new Set(
      fingerprints
        .map((fp) => normalizeSha256Fingerprint(fp))
        .filter((fp) => fp.length > 0),
    ),
  );

  if (normalized.length === 0) {
    return null;
  }

  return [
    {
      relation: ['delegate_permission/common.handle_all_urls'],
      target: {
        namespace: 'android_app',
        package_name: trimmedPackage,
        sha256_cert_fingerprints: normalized,
      },
    },
  ];
}

export function buildAssetLinksJson(
  packageName: string,
  fingerprints: string[],
): string | null {
  const payload = buildAssetLinksPayload(packageName, fingerprints);
  if (!payload) return null;
  return JSON.stringify(payload, null, 2);
}

export function buildPrivacyPolicyText(
  appName: string,
  contactEmail: string,
  updatedDate: string,
): string {
  const safeName = appName.trim() || 'Lessy';
  const safeEmail = contactEmail.trim() || 'contact@votre-domaine.fr';
  const safeDate = updatedDate.trim() || new Date().toLocaleDateString('fr-FR');

  return [
    `Politique de confidentialité — ${safeName}`,
    `Dernière mise à jour : ${safeDate}`,
    '',
    '1. Présentation',
    `${safeName} est une application éducative et pratique permettant de consulter des fiches, des outils de calcul, un glossaire et un quiz.`,
    '',
    '2. Données stockées',
    `L'application enregistre uniquement votre progression locale (favoris, fiches lues, cases cochées, meilleur score au quiz et avancement de la check-list) dans la mémoire locale de votre navigateur ou appareil (localStorage). Aucune donnée personnelle n'est transmise à un serveur tiers ni revendue.`,
    '',
    '3. Création de compte et suivi',
    `Aucune création de compte n'est requise. L'application n'intègre pas de publicité ciblée ni de traceur de profilage.`,
    '',
    '4. Suppression de vos données',
    `Vous pouvez supprimer à tout moment toutes vos données locales depuis la section « Favoris » (bouton de réinitialisation) ou en effaçant les données de l'application dans les réglages Android / navigateur.`,
    '',
    '5. Contact',
    `Pour toute question relative à cette politique de confidentialité, vous pouvez écrire à : ${safeEmail}.`,
  ].join('\n');
}

export function calculateChecklistProgress(
  checkedIds: Record<string, boolean>,
  allIds: string[],
): { completed: number; total: number; percent: number } {
  const total = allIds.length;
  if (total === 0) {
    return { completed: 0, total: 0, percent: 0 };
  }
  const completed = allIds.reduce((acc, id) => acc + (checkedIds[id] ? 1 : 0), 0);
  return {
    completed,
    total,
    percent: Math.round((completed / total) * 100),
  };
}
