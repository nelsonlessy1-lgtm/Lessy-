import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildAssetLinksJson,
  buildPrivacyPolicyText,
  calculateChecklistProgress,
  isValidAndroidPackageName,
  isValidSha256Fingerprint,
  normalizeSha256Fingerprint,
  parseFingerprintList,
} from './playStore';

const SAMPLE_FP =
  'AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99';
const SAMPLE_FP_COMPACT = SAMPLE_FP.replace(/:/g, '').toLowerCase();

test('valide correctement les identifiants de paquet Android', () => {
  assert.equal(isValidAndroidPackageName('com.monnom.latlas'), true);
  assert.equal(isValidAndroidPackageName('fr.atelier_savoir.atlas2'), true);
  assert.equal(isValidAndroidPackageName('latlas'), false);
  assert.equal(isValidAndroidPackageName('123.app.test'), false);
  assert.equal(isValidAndroidPackageName('com..atlas'), false);
  assert.equal(isValidAndroidPackageName(''), false);
});

test('normalise et valide les empreintes SHA-256 avec ou sans deux-points', () => {
  assert.equal(isValidSha256Fingerprint(SAMPLE_FP), true);
  assert.equal(isValidSha256Fingerprint(SAMPLE_FP_COMPACT), true);
  assert.equal(normalizeSha256Fingerprint(SAMPLE_FP_COMPACT), SAMPLE_FP);
  assert.equal(isValidSha256Fingerprint('AA:BB:CC'), false);
  assert.equal(isValidSha256Fingerprint('ZZ:' + SAMPLE_FP.slice(3)), false);
});

test('sépare les empreintes valides et invalides et déduplique', () => {
  const result = parseFingerprintList(`${SAMPLE_FP}\n${SAMPLE_FP_COMPACT}\ninvalid-fp`);
  assert.deepEqual(result.valid, [SAMPLE_FP]);
  assert.deepEqual(result.invalid, ['invalid-fp']);
});

test('génère un fichier assetlinks.json valide conforme à Digital Asset Links', () => {
  const json = buildAssetLinksJson('com.example.latlas', [SAMPLE_FP_COMPACT]);
  assert.ok(json !== null);
  const parsed = JSON.parse(json);
  assert.equal(Array.isArray(parsed), true);
  assert.equal(parsed[0].target.namespace, 'android_app');
  assert.equal(parsed[0].target.package_name, 'com.example.latlas');
  assert.deepEqual(parsed[0].target.sha256_cert_fingerprints, [SAMPLE_FP]);
  assert.deepEqual(parsed[0].relation, ['delegate_permission/common.handle_all_urls']);
});

test('refuse de générer assetlinks.json si le paquet ou l’empreinte est invalide', () => {
  assert.equal(buildAssetLinksJson('mauvaispaquet', [SAMPLE_FP]), null);
  assert.equal(buildAssetLinksJson('com.example.latlas', ['trop-court']), null);
  assert.equal(buildAssetLinksJson('com.example.latlas', []), null);
});

test('génère une politique de confidentialité en français avec les coordonnées', () => {
  const text = buildPrivacyPolicyText('Lessy', 'equipe@exemple.fr', '28/12/2026');
  assert.match(text, /Lessy/);
  assert.match(text, /equipe@exemple\.fr/);
  assert.match(text, /28\/12\/2026/);
  assert.match(text, /localStorage/);
});

test('calcule la progression de la check-list Play Store', () => {
  assert.deepEqual(calculateChecklistProgress({ a: true, b: false, c: true }, ['a', 'b', 'c', 'd']), {
    completed: 2,
    total: 4,
    percent: 50,
  });
  assert.deepEqual(calculateChecklistProgress({}, []), {
    completed: 0,
    total: 0,
    percent: 0,
  });
});
