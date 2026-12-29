export const PREMIUM_GUIDE_IDS: readonly string[] = [
  'mkt-mix-pricing',
  'cro-retention',
  'inf-ia-automatisation',
  'mod-matieres',
  'bea-cheveux',
];

export const DONATION_PRESETS: readonly { label: string; amount: number | null; note: string }[] = [
  { label: '2 €', amount: 2, note: 'Un café' },
  { label: '5 €', amount: 5, note: 'Soutien direct' },
  { label: '10 €', amount: 10, note: 'Grand coup de pouce' },
  { label: 'Libre', amount: null, note: 'Montant au choix' },
];

export interface MobileMoneyInfo {
  providers: string[];
  phoneRaw: string;
  phoneDisplay: string;
  whatsappUrl: string;
}

export const DEFAULT_MOBILE_MONEY: MobileMoneyInfo = {
  providers: ['Wave', 'Orange Money'],
  phoneRaw: '+221772075698',
  phoneDisplay: '+221 77 207 56 98',
  whatsappUrl: 'https://wa.me/221772075698',
};

export interface MonetizationConfig {
  premiumPriceLabel: string;
  premiumPaymentUrl: string;
  donationUrl: string;
  unlockCode: string;
}

export function isPremiumGuide(guideId: string): boolean {
  return PREMIUM_GUIDE_IDS.includes(guideId);
}

export function isSafeHttpsUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

export function sanitizeHttpsUrl(raw: string): string {
  const trimmed = raw.trim();
  return isSafeHttpsUrl(trimmed) ? trimmed : '';
}

export function resolveMonetizationConfig(
  envConfig: Partial<MonetizationConfig>,
  localOverrides: Partial<MonetizationConfig>,
): MonetizationConfig {
  const pickUrl = (localVal?: string, envVal?: string) => {
    const localSafe = localVal ? sanitizeHttpsUrl(localVal) : '';
    if (localSafe) return localSafe;
    return envVal ? sanitizeHttpsUrl(envVal) : '';
  };

  const price =
    (localOverrides.premiumPriceLabel ?? '').trim() ||
    (envConfig.premiumPriceLabel ?? '').trim() ||
    '5 € (paiement unique)';

  const unlockCode =
    (localOverrides.unlockCode ?? '').trim() ||
    (envConfig.unlockCode ?? '').trim();

  return {
    premiumPriceLabel: price,
    premiumPaymentUrl: pickUrl(localOverrides.premiumPaymentUrl, envConfig.premiumPaymentUrl),
    donationUrl: pickUrl(localOverrides.donationUrl, envConfig.donationUrl),
    unlockCode,
  };
}

export function matchesAccessCode(enteredCode: string, expectedCode: string): boolean {
  const cleanEntered = enteredCode.trim().toUpperCase();
  const cleanExpected = expectedCode.trim().toUpperCase();
  if (!cleanExpected || !cleanEntered) {
    return false;
  }
  return cleanEntered === cleanExpected;
}

export function getExternalPaymentUrl(baseUrl: string): string | null {
  return isSafeHttpsUrl(baseUrl) ? baseUrl.trim() : null;
}

export function countAccessibleGuides(
  guideIds: string[],
  premiumUnlocked: boolean,
): { freeCount: number; premiumCount: number; unlockedCount: number } {
  let freeCount = 0;
  let premiumCount = 0;
  for (const id of guideIds) {
    if (isPremiumGuide(id)) {
      premiumCount += 1;
    } else {
      freeCount += 1;
    }
  }
  return {
    freeCount,
    premiumCount,
    unlockedCount: premiumUnlocked ? guideIds.length : freeCount,
  };
}
