import {
  Check,
  ClipboardList,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  Loader2,
  Mail,
  Plus,
  RefreshCw,
  Search,
  Send,
  Trash2,
  UserPlus,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  WorkspaceApiError,
  createLeadForm,
  createMeetSpace,
  createUserContact,
  fetchFormDetails,
  fetchFormResponsesTable,
  listGmailMessages,
  listUserContacts,
  listUserForms,
  sendGmailMessage,
  trashGmailMessage,
  type DriveFormItem,
  type FormDetails,
  type GmailMessageSummary,
  type MeetSpaceInfo,
} from '../lib/googleWorkspaceApi';
import {
  isValidEmail,
  isValidMeetUrl,
  type ContactSummary,
  type FormResponsesTable,
} from '../utils/workspace';

export type WorkspaceTab = 'gmail' | 'forms' | 'contacts' | 'meet';

interface WorkspaceViewProps {
  workspaceToken: string | null;
  isAuthBusy: boolean;
  authError: string | null;
  onReconnect: () => Promise<void>;
  onTokenExpired: () => void;
  onOpenSheets: () => void;
}

interface PendingAction {
  title: string;
  description: string;
  confirmLabel: string;
  destructive?: boolean;
  execute: () => Promise<void>;
}

const TABS: { id: WorkspaceTab; label: string; icon: typeof Mail }[] = [
  { id: 'gmail', label: 'Gmail', icon: Mail },
  { id: 'forms', label: 'Google Forms', icon: ClipboardList },
  { id: 'contacts', label: 'Contacts', icon: Users },
  { id: 'meet', label: 'Google Meet', icon: Video },
];

export function WorkspaceView({
  workspaceToken,
  isAuthBusy,
  authError,
  onReconnect,
  onTokenExpired,
  onOpenSheets,
}: WorkspaceViewProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('gmail');
  const [notice, setNotice] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [executing, setExecuting] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Gmail state
  const [messages, setMessages] = useState<GmailMessageSummary[]>([]);
  const [gmailQuery, setGmailQuery] = useState('');
  const [loadingGmail, setLoadingGmail] = useState(false);
  const [gmailError, setGmailError] = useState<string | null>(null);
  const [draftTo, setDraftTo] = useState('');
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');

  // Forms state
  const [formsList, setFormsList] = useState<DriveFormItem[]>([]);
  const [formsQuery, setFormsQuery] = useState('');
  const [loadingForms, setLoadingForms] = useState(false);
  const [formsError, setFormsError] = useState<string | null>(null);
  const [selectedForm, setSelectedForm] = useState<FormDetails | null>(null);
  const [formTable, setFormTable] = useState<FormResponsesTable | null>(null);
  const [loadingFormDetail, setLoadingFormDetail] = useState(false);
  const [newFormTitle, setNewFormTitle] = useState('Lessy — Formulaire clients & commandes');

  // Contacts state
  const [contacts, setContacts] = useState<ContactSummary[]>([]);
  const [contactSearch, setContactSearch] = useState('');
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [contactsError, setContactsError] = useState<string | null>(null);
  const [newGivenName, setNewGivenName] = useState('');
  const [newFamilyName, setNewFamilyName] = useState('');
  const [newContactEmail, setNewContactEmail] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');

  // Meet state
  const [meetSpaces, setMeetSpaces] = useState<MeetSpaceInfo[]>([]);
  const [meetError, setMeetError] = useState<string | null>(null);

  const handleApiError = useCallback(
    (err: unknown, setter: (msg: string) => void) => {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onTokenExpired();
        setter(
          'Votre session Google Workspace a expiré. Cliquez sur « Connecter Google Workspace » pour la renouveler.',
        );
        return;
      }
      if (err instanceof WorkspaceApiError) {
        setter(err.message);
        return;
      }
      if (err instanceof Error && err.message) {
        setter(err.message);
        return;
      }
      setter('Une erreur est survenue lors de la communication avec Google.');
    },
    [onTokenExpired],
  );

  const copyToClipboard = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedText(value);
      window.setTimeout(() => setCopiedText(null), 1800);
    } catch {
      // Clipboard API may be blocked silently
    }
  };

  /* -------------------- Loaders -------------------- */

  const loadGmail = useCallback(
    async (query = '') => {
      if (!workspaceToken) return;
      setLoadingGmail(true);
      setGmailError(null);
      try {
        const result = await listGmailMessages(workspaceToken, query, 15);
        setMessages(result);
      } catch (err) {
        handleApiError(err, setGmailError);
      } finally {
        setLoadingGmail(false);
      }
    },
    [workspaceToken, handleApiError],
  );

  const loadForms = useCallback(
    async (query = '') => {
      if (!workspaceToken) return;
      setLoadingForms(true);
      setFormsError(null);
      try {
        const result = await listUserForms(workspaceToken, query);
        setFormsList(result);
      } catch (err) {
        handleApiError(err, setFormsError);
      } finally {
        setLoadingForms(false);
      }
    },
    [workspaceToken, handleApiError],
  );

  const loadContacts = useCallback(async () => {
    if (!workspaceToken) return;
    setLoadingContacts(true);
    setContactsError(null);
    try {
      const result = await listUserContacts(workspaceToken, 60);
      setContacts(result);
    } catch (err) {
      handleApiError(err, setContactsError);
    } finally {
      setLoadingContacts(false);
    }
  }, [workspaceToken, handleApiError]);

  const openForm = useCallback(
    async (formId: string) => {
      if (!workspaceToken) return;
      setLoadingFormDetail(true);
      setFormsError(null);
      try {
        const details = await fetchFormDetails(workspaceToken, formId);
        setSelectedForm(details);
        const table = await fetchFormResponsesTable(workspaceToken, details);
        setFormTable(table);
      } catch (err) {
        handleApiError(err, setFormsError);
      } finally {
        setLoadingFormDetail(false);
      }
    },
    [workspaceToken, handleApiError],
  );

  // Reset cached lists whenever token disappears
  useEffect(() => {
    if (!workspaceToken) {
      setMessages([]);
      setFormsList([]);
      setSelectedForm(null);
      setFormTable(null);
      setContacts([]);
      setMeetSpaces([]);
      return;
    }
    if (activeTab === 'gmail') {
      void loadGmail('');
    } else if (activeTab === 'forms') {
      void loadForms('');
    } else if (activeTab === 'contacts') {
      void loadContacts();
    }
  }, [workspaceToken, activeTab, loadGmail, loadForms, loadContacts]);

  const filteredContacts = useMemo(() => {
    const q = contactSearch.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter(
      (c) =>
        c.displayName.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.organization.toLowerCase().includes(q),
    );
  }, [contacts, contactSearch]);

  /* -------------------- Confirmed mutations -------------------- */

  const runConfirmed = async () => {
    if (!pendingAction) return;
    setExecuting(true);
    setNotice(null);
    setActionError(null);
    try {
      await pendingAction.execute();
      setPendingAction(null);
    } catch (err) {
      handleApiError(err, setActionError);
      setPendingAction(null);
    } finally {
      setExecuting(false);
    }
  };

  const requestSendEmail = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!workspaceToken) return;
    setActionError(null);
    if (!isValidEmail(draftTo)) {
      setActionError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (!draftSubject.trim() || !draftBody.trim()) {
      setActionError('Ajoutez un objet et un message avant d’envoyer.');
      return;
    }

    const to = draftTo.trim();
    const subject = draftSubject.trim();
    const body = draftBody.trim();

    setPendingAction({
      title: 'Envoyer cet e-mail via Gmail ?',
      description: `Votre message « ${subject} » sera envoyé à ${to} depuis votre compte Google.`,
      confirmLabel: 'Envoyer maintenant',
      execute: async () => {
        await sendGmailMessage(workspaceToken, { to, subject, body });
        setDraftTo('');
        setDraftSubject('');
        setDraftBody('');
        setNotice(`E-mail envoyé à ${to}.`);
      },
    });
  };

  const requestTrashMessage = (msg: GmailMessageSummary) => {
    if (!workspaceToken) return;
    setPendingAction({
      title: 'Mettre cet e-mail à la corbeille ?',
      description: `Le message « ${msg.subject} » de ${msg.from} sera déplacé dans votre corbeille Gmail.`,
      confirmLabel: 'Mettre à la corbeille',
      destructive: true,
      execute: async () => {
        await trashGmailMessage(workspaceToken, msg.id);
        setMessages((prev) => prev.filter((item) => item.id !== msg.id));
        setNotice('E-mail déplacé dans la corbeille.');
      },
    });
  };

  const requestCreateForm = () => {
    if (!workspaceToken) return;
    const title = newFormTitle.trim() || 'Lessy — Formulaire clients & commandes';
    setPendingAction({
      title: 'Créer un nouveau Google Form ?',
      description: `Le formulaire « ${title} » sera créé dans votre Google Drive avec 3 questions prêtes à recevoir des demandes (nom, contact, besoin).`,
      confirmLabel: 'Créer le formulaire',
      execute: async () => {
        const created = await createLeadForm(workspaceToken, title);
        setSelectedForm(created);
        setFormTable({ headers: ['Date', 'Votre nom complet', 'Votre e-mail ou numéro WhatsApp', 'Quel produit ou service vous intéresse ?'], rows: [] });
        setFormsList((prev) => [
          {
            id: created.formId,
            name: created.title,
            webViewLink: `https://docs.google.com/forms/d/${created.formId}/edit`,
          },
          ...prev.filter((f) => f.id !== created.formId),
        ]);
        setNotice(`Formulaire « ${created.title} » créé et prêt à partager.`);
      },
    });
  };

  const requestCreateContact = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!workspaceToken) return;
    setActionError(null);
    if (!newGivenName.trim()) {
      setActionError('Veuillez saisir au moins un prénom.');
      return;
    }
    if (newContactEmail.trim() && !isValidEmail(newContactEmail)) {
      setActionError('L’adresse e-mail saisie semble invalide.');
      return;
    }

    const givenName = newGivenName.trim();
    const familyName = newFamilyName.trim();
    const email = newContactEmail.trim();
    const phone = newContactPhone.trim();
    const fullName = [givenName, familyName].filter(Boolean).join(' ');

    setPendingAction({
      title: 'Ajouter ce contact Google ?',
      description: `${fullName}${email ? ` (${email})` : ''}${phone ? ` · ${phone}` : ''} sera enregistré dans vos Google Contacts.`,
      confirmLabel: 'Enregistrer le contact',
      execute: async () => {
        const created = await createUserContact(workspaceToken, {
          givenName,
          familyName,
          email,
          phone,
        });
        setContacts((prev) => [created, ...prev]);
        setNewGivenName('');
        setNewFamilyName('');
        setNewContactEmail('');
        setNewContactPhone('');
        setNotice(`Contact « ${created.displayName} » enregistré.`);
      },
    });
  };

  const requestCreateMeet = () => {
    if (!workspaceToken) return;
    setMeetError(null);
    setPendingAction({
      title: 'Créer un espace Google Meet ?',
      description:
        'Un nouveau lien de visioconférence Google Meet sera créé sur votre compte afin d’échanger avec vos clients ou élèves.',
      confirmLabel: 'Créer la réunion',
      execute: async () => {
        try {
          const space = await createMeetSpace(workspaceToken);
          setMeetSpaces((prev) => [space, ...prev]);
          setNotice('Votre lien Google Meet est prêt à être partagé.');
        } catch (err) {
          handleApiError(err, setMeetError);
          throw err;
        }
      },
    });
  };

  const prefillGmail = (to: string, subject: string, body: string) => {
    setDraftTo(to);
    setDraftSubject(subject);
    setDraftBody(body);
    setNotice(null);
    setActionError(null);
    setActiveTab('gmail');
  };

  /* -------------------- Signed-out / token missing state -------------------- */

  if (!workspaceToken) {
    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="bg-surface border border-hairline rounded-lg p-7 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-lapis-soft text-lapis flex items-center justify-center">
              <Mail className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="w-11 h-11 rounded-full bg-paper border border-hairline text-ink-muted flex items-center justify-center">
              <ClipboardList className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="w-11 h-11 rounded-full bg-paper border border-hairline text-ink-muted flex items-center justify-center">
              <Users className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="w-11 h-11 rounded-full bg-paper border border-hairline text-ink-muted flex items-center justify-center">
              <Video className="w-5 h-5" aria-hidden="true" />
            </span>
          </div>

          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-subtle">
              Google Workspace
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
              Connecter Gmail, Forms, Contacts et Meet
            </h1>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Avec votre permission, vous pourrez lire et envoyer des e-mails depuis{' '}
              <strong className="font-medium text-ink">Gmail</strong>, créer des formulaires et lire
              les réponses avec <strong className="font-medium text-ink">Google Forms</strong>,
              gérer vos clients dans <strong className="font-medium text-ink">Contacts</strong> et
              lancer des appels vidéo avec <strong className="font-medium text-ink">Google Meet</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void onReconnect()}
              disabled={isAuthBusy}
              className="h-11 px-5 rounded-md bg-white text-[#1f1f1f] border border-[#dadce0] hover:bg-[#f8f9fa] transition-colors text-sm font-semibold inline-flex items-center justify-center gap-2.5 disabled:opacity-60 cursor-pointer shadow-xs"
            >
              {isAuthBusy ? (
                <Loader2 className="w-4 h-4 animate-spin text-lapis" aria-hidden="true" />
              ) : (
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                </svg>
              )}
              {isAuthBusy ? 'Connexion en cours…' : 'Connecter Google Workspace'}
            </button>

            <button
              type="button"
              onClick={onOpenSheets}
              className="h-11 px-4 rounded-md border border-hairline-strong bg-paper text-ink hover:border-ink transition-colors text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-lapis" aria-hidden="true" />
              Aller vers Google Sheets
            </button>
          </div>

          <p className="text-xs text-ink-subtle leading-relaxed">
            Par sécurité, votre autorisation reste uniquement en mémoire pendant votre session.
            Chaque envoi d’e-mail, création ou suppression vous demande une confirmation claire.
          </p>

          {(authError || actionError) && (
            <p role="alert" className="text-xs text-[#991B1B]">
              {authError || actionError}
            </p>
          )}
        </div>
      </div>
    );
  }

  /* -------------------- Authenticated Workspace Hub -------------------- */

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-7">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-subtle">
            Espace connecté · Google Workspace
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
            Vos outils clients et communication
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Gérez vos e-mails, vos formulaires de commandes, vos contacts et vos réunions vidéo
            directement depuis Lessy.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSheets}
          className="inline-flex items-center gap-2 h-10 px-4 text-xs font-semibold rounded-md border border-hairline-strong bg-surface text-ink hover:border-lapis hover:text-lapis transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-lapis" aria-hidden="true" />
          Mes tableaux Google Sheets
        </button>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Services Google Workspace"
        className="flex flex-wrap items-center gap-1 p-1 bg-hairline/60 rounded-lg w-fit max-w-full"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab.id);
                setNotice(null);
                setActionError(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${active ? 'text-lapis' : ''}`} aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {notice && (
        <p className="text-xs sm:text-sm font-medium text-[#14532D] bg-[#14532D]/5 border border-[#14532D]/20 rounded-md px-4 py-3">
          {notice}
        </p>
      )}

      {actionError && (
        <p
          role="alert"
          className="text-xs sm:text-sm text-[#991B1B] bg-[#991B1B]/5 border border-[#991B1B]/20 rounded-md px-4 py-3"
        >
          {actionError}
        </p>
      )}

      {/* ==================== GMAIL TAB ==================== */}
      {activeTab === 'gmail' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Compose */}
          <form
            onSubmit={requestSendEmail}
            className="lg:col-span-5 bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="font-serif text-xl font-medium text-ink">Écrire un e-mail</h2>
              <p className="text-xs text-ink-subtle">
                Confirmation demandée avant chaque envoi.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setDraftSubject('Merci pour votre commande');
                  setDraftBody(
                    'Bonjour,\n\nMerci pour votre confiance ! Votre commande est bien prise en compte.\nN’hésitez pas à me répondre si vous avez une question.\n\nÀ très bientôt.',
                  );
                }}
                className="px-2.5 py-1 text-[11px] font-medium rounded border border-hairline bg-paper text-ink-muted hover:text-lapis hover:border-lapis transition-colors cursor-pointer"
              >
                Modèle : Merci commande
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftSubject('Petit suivi de notre échange');
                  setDraftBody(
                    'Bonjour,\n\nJe reviens vers vous comme prévu. Souhaitez-vous que l’on planifie un court appel cette semaine ?\n\nBelle journée.',
                  );
                }}
                className="px-2.5 py-1 text-[11px] font-medium rounded border border-hairline bg-paper text-ink-muted hover:text-lapis hover:border-lapis transition-colors cursor-pointer"
              >
                Modèle : Relance client
              </button>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">Destinataire</span>
              <input
                type="email"
                value={draftTo}
                onChange={(e) => setDraftTo(e.target.value)}
                placeholder="client@exemple.com"
                className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">Objet</span>
              <input
                type="text"
                value={draftSubject}
                onChange={(e) => setDraftSubject(e.target.value)}
                placeholder="Ex : Votre guide ou proposition"
                className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">Message</span>
              <textarea
                rows={6}
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                placeholder="Écrivez votre message en français simple…"
                className="w-full p-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none resize-y"
              />
            </label>

            <button
              type="submit"
              className="w-full h-10 px-4 rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              Vérifier et envoyer
            </button>
          </form>

          {/* Inbox */}
          <section className="lg:col-span-7 bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-medium text-ink">Boîte de réception</h2>
              <button
                type="button"
                onClick={() => void loadGmail(gmailQuery)}
                disabled={loadingGmail}
                className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-semibold rounded-md border border-hairline-strong bg-paper text-ink hover:border-ink transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loadingGmail ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                Actualiser
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void loadGmail(gmailQuery);
              }}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={gmailQuery}
                  onChange={(e) => setGmailQuery(e.target.value)}
                  placeholder="Rechercher un message (ex : commande, facture)…"
                  className="w-full h-9 pl-9 pr-3 text-sm bg-paper border border-hairline rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-9 px-3.5 text-xs font-semibold bg-ink text-white rounded-md hover:bg-lapis transition-colors cursor-pointer"
              >
                OK
              </button>
            </form>

            {gmailError && (
              <p role="alert" className="text-xs text-[#991B1B] leading-relaxed">
                {gmailError}
              </p>
            )}

            {loadingGmail ? (
              <div className="py-10 flex items-center justify-center gap-2 text-xs text-ink-muted">
                <Loader2 className="w-4 h-4 animate-spin text-lapis" aria-hidden="true" />
                <span>Chargement de vos messages Gmail…</span>
              </div>
            ) : messages.length === 0 ? (
              <p className="py-10 text-sm text-ink-muted text-center">
                Aucun e-mail trouvé dans votre boîte de réception pour cette recherche.
              </p>
            ) : (
              <ul className="divide-y divide-hairline">
                {messages.map((msg) => (
                  <li key={msg.id} className="py-3.5 flex items-start justify-between gap-4">
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-semibold text-ink truncate">{msg.subject}</p>
                      <p className="text-xs text-ink-subtle truncate">
                        {msg.from}
                        {msg.date ? ` · ${msg.date}` : ''}
                      </p>
                      {msg.snippet && (
                        <p className="text-xs text-ink-muted line-clamp-2 pt-0.5">{msg.snippet}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => requestTrashMessage(msg)}
                      aria-label={`Mettre « ${msg.subject} » à la corbeille`}
                      className="text-ink-subtle hover:text-[#991B1B] transition-colors p-1.5 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}

      {/* ==================== GOOGLE FORMS TAB ==================== */}
      {activeTab === 'forms' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 space-y-6">
            <section className="bg-surface border border-hairline rounded-md p-5 space-y-4">
              <h2 className="font-serif text-lg font-medium text-ink">
                Créer un formulaire clients
              </h2>
              <p className="text-xs text-ink-muted leading-relaxed">
                Prêt à recevoir les commandes et demandes depuis WhatsApp, Instagram ou TikTok.
              </p>
              <input
                type="text"
                value={newFormTitle}
                onChange={(e) => setNewFormTitle(e.target.value)}
                aria-label="Nom du formulaire Google Forms"
                className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
              <button
                type="button"
                onClick={requestCreateForm}
                className="w-full h-10 px-4 rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Créer le formulaire
              </button>
            </section>

            <section className="bg-surface border border-hairline rounded-md p-5 space-y-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void loadForms(formsQuery);
                }}
                className="flex gap-2"
              >
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={formsQuery}
                    onChange={(e) => setFormsQuery(e.target.value)}
                    placeholder="Rechercher un formulaire…"
                    className="w-full h-9 pl-9 pr-3 text-sm bg-paper border border-hairline rounded-md text-ink focus:border-lapis focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-9 px-3 text-xs font-semibold bg-ink text-white rounded-md hover:bg-lapis transition-colors cursor-pointer"
                >
                  OK
                </button>
              </form>

              {formsError && (
                <p role="alert" className="text-xs text-[#991B1B] leading-relaxed">
                  {formsError}
                </p>
              )}

              {loadingForms ? (
                <div className="py-8 flex items-center justify-center gap-2 text-xs text-ink-muted">
                  <Loader2 className="w-4 h-4 animate-spin text-lapis" aria-hidden="true" />
                  <span>Chargement de vos formulaires…</span>
                </div>
              ) : formsList.length === 0 ? (
                <p className="py-6 text-xs text-ink-muted text-center leading-relaxed">
                  Aucun Google Form trouvé. Créez votre premier formulaire juste au-dessus.
                </p>
              ) : (
                <ul className="divide-y divide-hairline max-h-96 overflow-y-auto">
                  {formsList.map((form) => {
                    const selected = selectedForm?.formId === form.id;
                    return (
                      <li key={form.id}>
                        <button
                          type="button"
                          onClick={() => void openForm(form.id)}
                          className={`w-full py-3 px-2 text-left rounded transition-colors cursor-pointer flex items-start gap-2.5 ${
                            selected ? 'bg-lapis-soft text-ink' : 'hover:bg-paper'
                          }`}
                        >
                          <ClipboardList
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              selected ? 'text-lapis' : 'text-ink-subtle'
                            }`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-ink truncate">{form.name}</p>
                            {form.modifiedTime && (
                              <p className="text-[11px] text-ink-subtle mt-0.5">
                                Modifié le {new Date(form.modifiedTime).toLocaleDateString('fr-FR')}
                              </p>
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </aside>

          <section className="lg:col-span-8">
            {!selectedForm ? (
              <div className="bg-surface border border-hairline rounded-md p-10 text-center space-y-3">
                <ClipboardList className="w-8 h-8 text-ink-subtle mx-auto" aria-hidden="true" />
                <h2 className="font-serif text-xl font-medium text-ink">
                  Choisissez un formulaire Google Forms
                </h2>
                <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                  Sélectionnez un formulaire à gauche pour copier son lien de partage et lire les
                  réponses de vos clients.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 space-y-1">
                      <h2 className="font-serif text-2xl font-medium text-ink">
                        {selectedForm.title}
                      </h2>
                      {selectedForm.description && (
                        <p className="text-xs sm:text-sm text-ink-muted">
                          {selectedForm.description}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedForm.responderUri && (
                        <button
                          type="button"
                          onClick={() => void copyToClipboard(selectedForm.responderUri)}
                          className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold rounded-md bg-ink text-white hover:bg-lapis transition-colors cursor-pointer"
                        >
                          {copiedText === selectedForm.responderUri ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          {copiedText === selectedForm.responderUri ? 'Lien copié' : 'Copier le lien'}
                        </button>
                      )}
                      <a
                        href={`https://docs.google.com/forms/d/${encodeURIComponent(selectedForm.formId)}/edit`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold rounded-md border border-hairline-strong text-ink hover:border-ink transition-colors"
                      >
                        Modifier
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-surface border border-hairline rounded-md overflow-hidden">
                  {loadingFormDetail ? (
                    <div className="py-12 flex items-center justify-center gap-2 text-sm text-ink-muted">
                      <Loader2 className="w-4 h-4 animate-spin text-lapis" aria-hidden="true" />
                      <span>Lecture des réponses…</span>
                    </div>
                  ) : !formTable || formTable.rows.length === 0 ? (
                    <div className="p-8 text-center text-sm text-ink-muted">
                      Aucune réponse reçue pour le moment. Partagez le lien de ce formulaire à vos
                      prospects pour commencer à collecter des demandes.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-paper border-b border-hairline">
                            {formTable.headers.map((header, idx) => (
                              <th
                                key={idx}
                                className="py-3 px-4 text-xs font-semibold text-ink whitespace-nowrap"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-hairline">
                          {formTable.rows.map((row, rowIdx) => (
                            <tr key={rowIdx} className="hover:bg-paper/60">
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={cellIdx}
                                  className="py-2.5 px-4 text-xs sm:text-sm text-ink-muted whitespace-nowrap"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ==================== CONTACTS TAB ==================== */}
      {activeTab === 'contacts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={requestCreateContact}
            className="lg:col-span-4 bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="font-serif text-xl font-medium text-ink">Ajouter un contact</h2>
              <p className="text-xs text-ink-subtle">Enregistré dans vos Google Contacts.</p>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">Prénom *</span>
              <input
                type="text"
                value={newGivenName}
                onChange={(e) => setNewGivenName(e.target.value)}
                placeholder="Ex : Aminata"
                className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">Nom</span>
              <input
                type="text"
                value={newFamilyName}
                onChange={(e) => setNewFamilyName(e.target.value)}
                placeholder="Ex : Diallo"
                className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">E-mail</span>
              <input
                type="email"
                value={newContactEmail}
                onChange={(e) => setNewContactEmail(e.target.value)}
                placeholder="aminata@exemple.com"
                className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">Téléphone / WhatsApp</span>
              <input
                type="tel"
                value={newContactPhone}
                onChange={(e) => setNewContactPhone(e.target.value)}
                placeholder="+221 77 000 00 00"
                className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="w-full h-10 px-4 rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              Ajouter le contact
            </button>
          </form>

          <section className="lg:col-span-8 bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-medium text-ink">
                Vos contacts ({contacts.length})
              </h2>
              <button
                type="button"
                onClick={() => void loadContacts()}
                disabled={loadingContacts}
                className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-semibold rounded-md border border-hairline-strong bg-paper text-ink hover:border-ink transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loadingContacts ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                Actualiser
              </button>
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                placeholder="Filtrer par nom, e-mail ou téléphone…"
                className="w-full h-9 pl-9 pr-3 text-sm bg-paper border border-hairline rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </div>

            {contactsError && (
              <p role="alert" className="text-xs text-[#991B1B] leading-relaxed">
                {contactsError}
              </p>
            )}

            {loadingContacts ? (
              <div className="py-10 flex items-center justify-center gap-2 text-xs text-ink-muted">
                <Loader2 className="w-4 h-4 animate-spin text-lapis" aria-hidden="true" />
                <span>Chargement de vos contacts…</span>
              </div>
            ) : filteredContacts.length === 0 ? (
              <p className="py-10 text-sm text-ink-muted text-center">
                {contacts.length === 0
                  ? 'Aucun contact enregistré dans ce compte Google pour le moment.'
                  : 'Aucun contact ne correspond à votre recherche.'}
              </p>
            ) : (
              <ul className="divide-y divide-hairline">
                {filteredContacts.map((contact, idx) => (
                  <li
                    key={contact.resourceName || `${contact.displayName}-${idx}`}
                    className="py-3 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-semibold text-ink truncate">
                        {contact.displayName}
                      </p>
                      <p className="text-xs text-ink-muted truncate">
                        {[contact.email, contact.phone, contact.organization]
                          .filter(Boolean)
                          .join(' · ') || 'Aucune coordonnée'}
                      </p>
                    </div>
                    {contact.email && (
                      <button
                        type="button"
                        onClick={() => prefillGmail(contact.email, '', '')}
                        className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium rounded-md border border-hairline-strong text-ink hover:border-lapis hover:text-lapis transition-colors shrink-0 cursor-pointer"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        Écrire
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}

      {/* ==================== GOOGLE MEET TAB ==================== */}
      {activeTab === 'meet' && (
        <div className="max-w-3xl space-y-6">
          <section className="bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-full bg-lapis-soft text-lapis flex items-center justify-center shrink-0">
                <Video className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="space-y-1.5">
                <h2 className="font-serif text-2xl font-medium text-ink">
                  Lancer une visioconférence Google Meet
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Créez instantanément un lien sécurisé pour vos rendez-vous clients, sessions de
                  vente ou formations en ligne.
                </p>
              </div>
            </div>

            {meetError && (
              <p role="alert" className="text-xs text-[#991B1B] leading-relaxed">
                {meetError}
              </p>
            )}

            <button
              type="button"
              onClick={requestCreateMeet}
              className="h-11 px-5 rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Créer une réunion Google Meet
            </button>
          </section>

          {meetSpaces.length > 0 && (
            <section className="bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4">
              <h3 className="font-serif text-lg font-medium text-ink">
                Réunions créées durant cette session
              </h3>
              <ul className="divide-y divide-hairline">
                {meetSpaces.map((space, idx) => (
                  <li key={space.name || idx} className="py-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-ink font-mono">
                          {space.meetingCode || 'Salle Google Meet'}
                        </p>
                        <p className="text-xs text-ink-subtle">Créée à {space.createdAt}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {space.meetingUri && isValidMeetUrl(space.meetingUri) && (
                          <>
                            <button
                              type="button"
                              onClick={() => void copyToClipboard(space.meetingUri)}
                              className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-semibold rounded-md border border-hairline-strong text-ink hover:border-ink transition-colors cursor-pointer"
                            >
                              {copiedText === space.meetingUri ? (
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              {copiedText === space.meetingUri ? 'Copié' : 'Copier'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                prefillGmail(
                                  '',
                                  'Invitation à notre appel Google Meet',
                                  `Bonjour,\n\nVoici le lien pour rejoindre notre réunion Google Meet :\n${space.meetingUri}\n\nÀ tout de suite !`,
                                )
                              }
                              className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-semibold rounded-md border border-hairline-strong text-ink hover:border-lapis hover:text-lapis transition-colors cursor-pointer"
                            >
                              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                              Envoyer par Gmail
                            </button>
                            <a
                              href={space.meetingUri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-semibold rounded-md bg-ink text-white hover:bg-lapis transition-colors"
                            >
                              Rejoindre
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* Mandatory custom confirmation modal for any Workspace mutation */}
      {pendingAction &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ws-confirm-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
            onClick={() => !executing && setPendingAction(null)}
          >
            <div
              className="w-full max-w-md bg-surface border border-hairline rounded-lg p-6 space-y-5 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h2 id="ws-confirm-title" className="font-serif text-xl font-medium text-ink">
                  {pendingAction.title}
                </h2>
                <button
                  type="button"
                  onClick={() => !executing && setPendingAction(null)}
                  aria-label="Fermer"
                  className="text-ink-subtle hover:text-ink cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{pendingAction.description}</p>
              <div className="flex flex-wrap justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={executing}
                  onClick={() => setPendingAction(null)}
                  className="h-10 px-4 text-xs font-semibold rounded-md border border-hairline-strong text-ink hover:border-ink transition-colors cursor-pointer disabled:opacity-60"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  disabled={executing}
                  onClick={() => void runConfirmed()}
                  className={`h-10 px-4 text-xs font-semibold rounded-md text-white transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 ${
                    pendingAction.destructive
                      ? 'bg-[#991B1B] hover:bg-[#7F1D1D]'
                      : 'bg-lapis hover:bg-lapis-hover'
                  }`}
                >
                  {executing && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
                  {pendingAction.confirmLabel}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
