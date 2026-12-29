import {
  buildFormResponsesTable,
  buildMimeEmail,
  extractEmailHeader,
  isSafeResourceId,
  normalizeContact,
  type ContactSummary,
  type FormResponsesTable,
  type GmailHeader,
  type RawFormItem,
  type RawFormResponse,
  type RawPerson,
} from '../utils/workspace';

export class WorkspaceApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'WorkspaceApiError';
    this.status = status;
  }
}

async function wsFetch<T>(url: string, accessToken: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${accessToken}`);
  if (typeof init.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, { ...init, headers });
  if (!res.ok) {
    let message = `Erreur Google Workspace (${res.status}).`;
    try {
      const body = (await res.json()) as { error?: { message?: string } };
      if (body?.error?.message) {
        message = body.error.message;
      }
    } catch {
      // Keep default French message
    }
    throw new WorkspaceApiError(message, res.status);
  }
  if (res.status === 204) {
    return {} as T;
  }
  return (await res.json()) as T;
}

/* ==================== GMAIL ==================== */

export interface GmailMessageSummary {
  id: string;
  threadId: string;
  from: string;
  subject: string;
  date: string;
  snippet: string;
}

export async function listGmailMessages(
  accessToken: string,
  query = '',
  maxResults = 15,
): Promise<GmailMessageSummary[]> {
  const params = new URLSearchParams({
    maxResults: String(Math.min(Math.max(maxResults, 1), 25)),
    labelIds: 'INBOX',
  });
  if (query.trim()) {
    params.set('q', query.trim());
  }

  const list = await wsFetch<{ messages?: { id: string; threadId: string }[] }>(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages?${params.toString()}`,
    accessToken,
  );
  const refs = list.messages ?? [];
  if (refs.length === 0) return [];

  const details = await Promise.all(
    refs.map(async (ref) => {
      const safeId = encodeURIComponent(ref.id);
      const metaParams = new URLSearchParams({
        format: 'metadata',
      });
      metaParams.append('metadataHeaders', 'From');
      metaParams.append('metadataHeaders', 'Subject');
      metaParams.append('metadataHeaders', 'Date');

      const msg = await wsFetch<{
        id: string;
        threadId: string;
        snippet?: string;
        payload?: { headers?: GmailHeader[] };
      }>(
        `https://gmail.googleapis.com/gmail/v1/users/me/messages/${safeId}?${metaParams.toString()}`,
        accessToken,
      );

      return {
        id: msg.id,
        threadId: msg.threadId,
        from: extractEmailHeader(msg.payload?.headers, 'From') || 'Expéditeur inconnu',
        subject: extractEmailHeader(msg.payload?.headers, 'Subject') || '(Sans objet)',
        date: extractEmailHeader(msg.payload?.headers, 'Date'),
        snippet: msg.snippet?.trim() ?? '',
      };
    }),
  );

  return details;
}

export async function sendGmailMessage(
  accessToken: string,
  params: { to: string; subject: string; body: string },
): Promise<{ id: string }> {
  const raw = buildMimeEmail(params);
  return wsFetch<{ id: string }>(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({ raw }),
    },
  );
}

export async function trashGmailMessage(accessToken: string, messageId: string): Promise<void> {
  if (!isSafeResourceId(messageId)) {
    throw new WorkspaceApiError('Identifiant de message invalide.', 400);
  }
  await wsFetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(messageId)}/trash`,
    accessToken,
    { method: 'POST' },
  );
}

/* ==================== GOOGLE FORMS ==================== */

export interface DriveFormItem {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export interface FormDetails {
  formId: string;
  title: string;
  description: string;
  responderUri: string;
  items: RawFormItem[];
}

export async function listUserForms(
  accessToken: string,
  searchTerm = '',
): Promise<DriveFormItem[]> {
  const clauses = ["mimeType='application/vnd.google-apps.form'", 'trashed=false'];
  const cleanSearch = searchTerm.trim().replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  if (cleanSearch) {
    clauses.push(`name contains '${cleanSearch}'`);
  }

  const params = new URLSearchParams({
    q: clauses.join(' and '),
    pageSize: '25',
    orderBy: 'modifiedTime desc',
    fields: 'files(id,name,modifiedTime,webViewLink)',
  });

  const data = await wsFetch<{ files?: DriveFormItem[] }>(
    `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
    accessToken,
  );
  return data.files ?? [];
}

export async function fetchFormDetails(
  accessToken: string,
  formId: string,
): Promise<FormDetails> {
  const safeFormId = encodeURIComponent(formId.trim());
  if (!isSafeResourceId(formId)) {
    throw new WorkspaceApiError('Identifiant de formulaire invalide.', 400);
  }
  const data = await wsFetch<{
    formId: string;
    info?: { title?: string; description?: string };
    responderUri?: string;
    items?: RawFormItem[];
  }>(`https://forms.googleapis.com/v1/forms/${safeFormId}`, accessToken);

  return {
    formId: data.formId,
    title: data.info?.title?.trim() || 'Formulaire sans titre',
    description: data.info?.description?.trim() ?? '',
    responderUri: data.responderUri?.trim() ?? '',
    items: data.items ?? [],
  };
}

export async function fetchFormResponsesTable(
  accessToken: string,
  form: FormDetails,
): Promise<FormResponsesTable> {
  const safeFormId = encodeURIComponent(form.formId.trim());
  const data = await wsFetch<{ responses?: RawFormResponse[] }>(
    `https://forms.googleapis.com/v1/forms/${safeFormId}/responses?pageSize=50`,
    accessToken,
  );
  return buildFormResponsesTable(form.items, data.responses);
}

export async function createLeadForm(
  accessToken: string,
  title: string,
): Promise<FormDetails> {
  const cleanTitle = title.trim() || 'Lessy — Formulaire clients & commandes';
  const created = await wsFetch<{ formId: string; responderUri?: string }>(
    'https://forms.googleapis.com/v1/forms',
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        info: {
          title: cleanTitle,
        },
      }),
    },
  );

  const safeFormId = encodeURIComponent(created.formId.trim());
  await wsFetch(`https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`, accessToken, {
    method: 'POST',
    body: JSON.stringify({
      requests: [
        {
          updateFormInfo: {
            info: {
              description: 'Formulaire créé avec Lessy pour recevoir vos demandes et commandes en ligne.',
            },
            updateMask: 'description',
          },
        },
        {
          createItem: {
            item: {
              title: 'Votre nom complet',
              questionItem: {
                question: {
                  required: true,
                  textQuestion: { paragraph: false },
                },
              },
            },
            location: { index: 0 },
          },
        },
        {
          createItem: {
            item: {
              title: 'Votre e-mail ou numéro WhatsApp',
              questionItem: {
                question: {
                  required: true,
                  textQuestion: { paragraph: false },
                },
              },
            },
            location: { index: 1 },
          },
        },
        {
          createItem: {
            item: {
              title: 'Quel produit ou service vous intéresse ?',
              questionItem: {
                question: {
                  required: false,
                  textQuestion: { paragraph: true },
                },
              },
            },
            location: { index: 2 },
          },
        },
      ],
    }),
  });

  return fetchFormDetails(accessToken, created.formId);
}

/* ==================== GOOGLE CONTACTS ==================== */

export async function listUserContacts(
  accessToken: string,
  pageSize = 50,
): Promise<ContactSummary[]> {
  const params = new URLSearchParams({
    personFields: 'names,emailAddresses,phoneNumbers,organizations',
    pageSize: String(Math.min(Math.max(pageSize, 1), 100)),
    sortOrder: 'FIRST_NAME_ASCENDING',
  });
  const data = await wsFetch<{ connections?: RawPerson[] }>(
    `https://people.googleapis.com/v1/people/me/connections?${params.toString()}`,
    accessToken,
  );
  return (data.connections ?? []).map(normalizeContact);
}

export async function createUserContact(
  accessToken: string,
  params: { givenName: string; familyName?: string; email?: string; phone?: string },
): Promise<ContactSummary> {
  const givenName = params.givenName.trim();
  if (!givenName) {
    throw new WorkspaceApiError('Veuillez saisir au moins un prénom.', 400);
  }
  const payload: Record<string, unknown> = {
    names: [
      {
        givenName,
        ...(params.familyName?.trim() ? { familyName: params.familyName.trim() } : {}),
      },
    ],
  };
  if (params.email?.trim()) {
    payload.emailAddresses = [{ value: params.email.trim() }];
  }
  if (params.phone?.trim()) {
    payload.phoneNumbers = [{ value: params.phone.trim() }];
  }

  const created = await wsFetch<RawPerson>(
    'https://people.googleapis.com/v1/people:createContact',
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    },
  );
  return normalizeContact(created);
}

/* ==================== GOOGLE MEET ==================== */

export interface MeetSpaceInfo {
  name: string;
  meetingUri: string;
  meetingCode: string;
  createdAt: string;
}

export async function createMeetSpace(accessToken: string): Promise<MeetSpaceInfo> {
  const data = await wsFetch<{
    name?: string;
    meetingUri?: string;
    meetingCode?: string;
  }>('https://meet.googleapis.com/v2/spaces', accessToken, {
    method: 'POST',
    body: JSON.stringify({}),
  });

  return {
    name: data.name ?? '',
    meetingUri: data.meetingUri ?? '',
    meetingCode: data.meetingCode ?? '',
    createdAt: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
  };
}
