import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildFormResponsesTable,
  buildMimeEmail,
  extractEmailHeader,
  isSafeResourceId,
  isValidEmail,
  isValidMeetUrl,
  normalizeContact,
  sanitizeHeaderValue,
} from './workspace';

describe('workspace utils', () => {
  it('validates resource IDs and email addresses safely', () => {
    assert.equal(isSafeResourceId('1AbC_def-123456'), true);
    assert.equal(isSafeResourceId('../etc/passwd'), false);
    assert.equal(isSafeResourceId('ab'), false);

    assert.equal(isValidEmail('client@exemple.com'), true);
    assert.equal(isValidEmail('client@exemple.com\r\nBcc:evil@x.com'), false);
    assert.equal(isValidEmail('pas-un-email'), false);
  });

  it('validates Google Meet HTTPS links strictly', () => {
    assert.equal(isValidMeetUrl('https://meet.google.com/abc-defg-hij'), true);
    assert.equal(isValidMeetUrl('http://meet.google.com/abc-defg-hij'), false);
    assert.equal(isValidMeetUrl('https://evil.example/meet.google.com'), false);
    assert.equal(isValidMeetUrl('javascript:alert(1)'), false);
  });

  it('builds UTF-8 Base64URL MIME emails without header injection', () => {
    assert.equal(sanitizeHeaderValue('Sujet\r\nInjected: yes'), 'Sujet Injected: yes');
    const encoded = buildMimeEmail({
      to: 'aminata@exemple.com',
      subject: 'Votre résumé Lessy : succès garanti',
      body: 'Bonjour Aminata,\nVoici votre lien pour avancer.',
    });
    assert.equal(encoded.includes('+'), false);
    assert.equal(encoded.includes('/'), false);
    assert.equal(encoded.endsWith('='), false);

    const decoded = Buffer.from(encoded, 'base64url').toString('utf8');
    assert.ok(decoded.includes('To: aminata@exemple.com'));
    assert.ok(decoded.includes('Subject: =?UTF-8?B?'));
    assert.ok(decoded.includes('Bonjour Aminata,'));

    assert.throws(() =>
      buildMimeEmail({ to: 'bad\r\naddr@x.com', subject: 'Hi', body: 'Body' }),
    );
  });

  it('extracts Gmail headers case-insensitively', () => {
    const headers = [
      { name: 'From', value: 'Awa Diop <awa@exemple.com>' },
      { name: 'subject', value: 'Commande confirmée' },
    ];
    assert.equal(extractEmailHeader(headers, 'from'), 'Awa Diop <awa@exemple.com>');
    assert.equal(extractEmailHeader(headers, 'Subject'), 'Commande confirmée');
    assert.equal(extractEmailHeader(headers, 'Date'), '');
  });

  it('normalizes Google Contacts entries cleanly', () => {
    const full = normalizeContact({
      resourceName: 'people/c123',
      names: [{ displayName: 'Moussa Ndiaye' }],
      emailAddresses: [{ value: 'moussa@exemple.com' }],
      phoneNumbers: [{ value: '+221 77 000 00 00' }],
      organizations: [{ title: 'Fondateur', name: 'Studio Dakar' }],
    });
    assert.equal(full.displayName, 'Moussa Ndiaye');
    assert.equal(full.email, 'moussa@exemple.com');
    assert.equal(full.phone, '+221 77 000 00 00');
    assert.equal(full.organization, 'Fondateur · Studio Dakar');

    const minimal = normalizeContact({ emailAddresses: [{ value: 'only@exemple.com' }] });
    assert.equal(minimal.displayName, 'only@exemple.com');
  });

  it('builds a clean table from Google Forms items and responses', () => {
    const table = buildFormResponsesTable(
      [
        { itemId: 'i1', title: 'Nom', questionItem: { question: { questionId: 'q1' } } },
        { itemId: 'i2', title: 'Produit souhaité', questionItem: { question: { questionId: 'q2' } } },
      ],
      [
        {
          responseId: 'r1',
          lastSubmittedTime: '2026-12-20T10:00:00Z',
          answers: {
            q1: { textAnswers: { answers: [{ value: 'Fatou' }] } },
            q2: { textAnswers: { answers: [{ value: 'Guide marketing' }] } },
          },
        },
      ],
    );
    assert.deepEqual(table.headers, ['Date', 'Nom', 'Produit souhaité']);
    assert.equal(table.rows.length, 1);
    assert.equal(table.rows[0][1], 'Fatou');
    assert.equal(table.rows[0][2], 'Guide marketing');
  });
});
