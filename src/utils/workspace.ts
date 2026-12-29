export interface ContactSummary {
  resourceName: string;
  displayName: string;
  email: string;
  phone: string;
  organization: string;
}

export interface GmailHeader {
  name: string;
  value: string;
}

export interface RawPerson {
  resourceName?: string;
  names?: { displayName?: string; givenName?: string; familyName?: string }[];
  emailAddresses?: { value?: string }[];
  phoneNumbers?: { value?: string }[];
  organizations?: { name?: string; title?: string }[];
}

export interface RawFormItem {
  itemId?: string;
  title?: string;
  questionItem?: {
    question?: {
      questionId?: string;
      required?: boolean;
    };
  };
}

export interface RawFormResponse {
  responseId?: string;
  createTime?: string;
  lastSubmittedTime?: string;
  respondentEmail?: string;
  answers?: Record<
    string,
    {
      textAnswers?: {
        answers?: { value?: string }[];
      };
    }
  >;
}

export interface FormResponsesTable {
  headers: string[];
  rows: string[][];
}

export function isSafeResourceId(id: string): boolean {
  const trimmed = id.trim();
  return /^[a-zA-Z0-9_-]{4,160}$/.test(trimmed);
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  if (/[\r\n]/.test(trimmed)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidMeetUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' && parsed.hostname === 'meet.google.com';
  } catch {
    return false;
  }
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  if (typeof globalThis.btoa === 'function') {
    return globalThis.btoa(binary);
  }
  return Buffer.from(bytes).toString('base64');
}

export function encodeUtf8Base64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  return bytesToBase64(bytes);
}

export function encodeUtf8Base64Url(input: string): string {
  return encodeUtf8Base64(input).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function buildMimeEmail(params: {
  to: string;
  subject: string;
  body: string;
}): string {
  const safeTo = sanitizeHeaderValue(params.to);
  const safeSubject = sanitizeHeaderValue(params.subject);
  if (!isValidEmail(safeTo)) {
    throw new Error('Adresse e-mail du destinataire invalide.');
  }
  const encodedSubject = `=?UTF-8?B?${encodeUtf8Base64(safeSubject || 'Message Lessy')}?=`;
  const lines = [
    `To: ${safeTo}`,
    `Subject: ${encodedSubject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    params.body.replace(/\r\n/g, '\n').replace(/\n/g, '\r\n'),
  ];
  return encodeUtf8Base64Url(lines.join('\r\n'));
}

export function extractEmailHeader(headers: GmailHeader[] | undefined, name: string): string {
  if (!Array.isArray(headers)) return '';
  const target = name.toLowerCase();
  const found = headers.find((h) => h.name?.toLowerCase() === target);
  return found?.value?.trim() ?? '';
}

export function normalizeContact(person: RawPerson): ContactSummary {
  const primaryName = person.names?.[0];
  const fallbackName = [primaryName?.givenName, primaryName?.familyName]
    .filter(Boolean)
    .join(' ')
    .trim();
  const email = person.emailAddresses?.[0]?.value?.trim() ?? '';
  const displayName = primaryName?.displayName?.trim() || fallbackName || email || 'Sans nom';
  const phone = person.phoneNumbers?.[0]?.value?.trim() ?? '';
  const org = person.organizations?.[0];
  const organization = [org?.title, org?.name].filter(Boolean).join(' · ').trim();

  return {
    resourceName: person.resourceName?.trim() ?? '',
    displayName,
    email,
    phone,
    organization,
  };
}

export function buildFormResponsesTable(
  items: RawFormItem[] | undefined,
  responses: RawFormResponse[] | undefined,
): FormResponsesTable {
  const questions: { id: string; title: string }[] = [];
  for (const item of items ?? []) {
    const qId = item.questionItem?.question?.questionId;
    if (qId) {
      questions.push({
        id: qId,
        title: item.title?.trim() || 'Question',
      });
    }
  }

  const headers = ['Date', ...questions.map((q) => q.title)];
  const rows: string[][] = (responses ?? []).map((resp) => {
    const rawDate = resp.lastSubmittedTime || resp.createTime || '';
    const formattedDate = rawDate
      ? (() => {
          const d = new Date(rawDate);
          return Number.isNaN(d.getTime()) ? rawDate : d.toLocaleDateString('fr-FR');
        })()
      : '—';

    const answerCells = questions.map((q) => {
      const values = resp.answers?.[q.id]?.textAnswers?.answers ?? [];
      const joined = values
        .map((a) => a.value?.trim() ?? '')
        .filter(Boolean)
        .join(', ');
      return joined || '—';
    });

    return [formattedDate, ...answerCells];
  });

  return { headers, rows };
}
