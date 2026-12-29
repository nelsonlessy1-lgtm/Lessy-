import assert from 'node:assert/strict';
import test from 'node:test';
import {
  countAccessibleGuides,
  getExternalPaymentUrl,
  isPremiumGuide,
  isSafeHttpsUrl,
  matchesAccessCode,
  resolveMonetizationConfig,
  sanitizeHttpsUrl,
} from './monetization';

test('identifie correctement les 5 fiches Lessy+', () => {
  assert.equal(isPremiumGuide('cro-retention'), true);
  assert.equal(isPremiumGuide('inf-ia-automatisation'), true);
  assert.equal(isPremiumGuide('mkt-mix-pricing'), true);
  assert.equal(isPremiumGuide('mod-matieres'), true);
  assert.equal(isPremiumGuide('bea-cheveux'), true);
  assert.equal(isPremiumGuide('mkt-positionnement'), false);
  assert.equal(isPremiumGuide('inf-web-api'), false);
});

test('autorise uniquement les liens https:// valides', () => {
  assert.equal(isSafeHttpsUrl('https://paypal.me/monnom'), true);
  assert.equal(isSafeHttpsUrl('https://buy.stripe.com/test_123'), true);
  assert.equal(isSafeHttpsUrl('http://exemple.fr/pay'), false);
  assert.equal(isSafeHttpsUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpsUrl('data:text/html,test'), false);
  assert.equal(isSafeHttpsUrl('pas-un-lien'), false);
  assert.equal(sanitizeHttpsUrl('javascript:alert(1)'), '');
});

test('résout la configuration en priorisant les réglages locaux HTTPS valides', () => {
  const resolved = resolveMonetizationConfig(
    {
      premiumPriceLabel: '7 €',
      premiumPaymentUrl: 'https://buy.stripe.com/env',
      donationUrl: 'https://ko-fi.com/env',
      unlockCode: 'ENV-CODE',
    },
    {
      premiumPriceLabel: '5 € (unique)',
      premiumPaymentUrl: 'javascript:bad()',
      donationUrl: 'https://paypal.me/local',
    },
  );

  assert.equal(resolved.premiumPriceLabel, '5 € (unique)');
  assert.equal(resolved.premiumPaymentUrl, 'https://buy.stripe.com/env');
  assert.equal(resolved.donationUrl, 'https://paypal.me/local');
  assert.equal(resolved.unlockCode, 'ENV-CODE');
});

test('vérifie les codes d’accès sans jamais accepter un code vide', () => {
  assert.equal(matchesAccessCode('atlas-plus', 'ATLAS-PLUS'), true);
  assert.equal(matchesAccessCode('  atlas-plus ', 'ATLAS-PLUS'), true);
  assert.equal(matchesAccessCode('mauvais', 'ATLAS-PLUS'), false);
  assert.equal(matchesAccessCode('', ''), false);
  assert.equal(matchesAccessCode('nimporte', ''), false);
});

test('retourne le lien de paiement externe uniquement s’il est sécurisé', () => {
  assert.equal(getExternalPaymentUrl('https://ko-fi.com/latlas'), 'https://ko-fi.com/latlas');
  assert.equal(getExternalPaymentUrl('http://insecure.example'), null);
  assert.equal(getExternalPaymentUrl(''), null);
});

test('calcule le nombre de fiches gratuites, premium et accessibles', () => {
  const ids = ['mkt-positionnement', 'cro-retention', 'inf-ia-automatisation'];
  assert.deepEqual(countAccessibleGuides(ids, false), {
    freeCount: 1,
    premiumCount: 2,
    unlockedCount: 1,
  });
  assert.deepEqual(countAccessibleGuides(ids, true), {
    freeCount: 1,
    premiumCount: 2,
    unlockedCount: 3,
  });
});

test('expose un lien WhatsApp HTTPS valide pour la confirmation Wave / Orange Money', async () => {
  const { DEFAULT_MOBILE_MONEY } = await import('./monetization');
  assert.equal(isSafeHttpsUrl(DEFAULT_MOBILE_MONEY.whatsappUrl), true);
  assert.match(DEFAULT_MOBILE_MONEY.phoneDisplay, /^\+221 /);
  assert.deepEqual(DEFAULT_MOBILE_MONEY.providers, ['Wave', 'Orange Money']);
});
