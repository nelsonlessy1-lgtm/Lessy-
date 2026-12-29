import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Smartphone,
  AlertCircle,
  Globe,
  ShieldCheck,
  FileCode2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  buildAssetLinksJson,
  buildPrivacyPolicyText,
  calculateChecklistProgress,
  isValidAndroidPackageName,
  parseFingerprintList,
} from '../utils/playStore';
import { PWAInstallButton } from './PWAInstallButton';

const CHECKLIST_STORAGE_KEY = 'latlas_playstore_checklist_v1';

interface ChecklistStep {
  id: string;
  title: string;
  detail: string;
  hint: string;
  link?: { label: string; url: string };
}

const PLAYSTORE_STEPS: ChecklistStep[] = [
  {
    id: 'pwa-ready',
    title: '1. Transformer le site en PWA installable',
    detail:
      'Le manifeste web, les icônes Android/iOS (192×192, 512×512 et maskable) et la mise à jour en ligne sont déjà configurés dans cette application.',
    hint: 'Vérifiez l’état en direct dans l’encadré juste au-dessus.',
  },
  {
    id: 'https-host',
    title: '2. Publier l’application sur une URL HTTPS publique',
    detail:
      'Google Play exige un lien HTTPS accessible publiquement (sans écran de connexion) pour charger votre application Android.',
    hint: 'Options gratuites adaptées : Firebase Hosting, Netlify, Vercel ou Cloudflare Pages.',
  },
  {
    id: 'pwabuilder-aab',
    title: '3. Générer le paquet Android (.aab)',
    detail:
      'Collez l’URL publique de votre site dans PWABuilder pour créer automatiquement le paquet Android App Bundle (.aab) prêt pour Google Play.',
    hint: 'Choisissez « Android » → « Google Play » → « Generate Package ». Notez votre identifiant de paquet (ex. com.votre-nom.lessy).',
    link: { label: 'Ouvrir PWABuilder', url: 'https://www.pwabuilder.com/' },
  },
  {
    id: 'play-console',
    title: '4. Ouvrir un compte Google Play Developer',
    detail:
      'Inscrivez-vous sur la Google Play Console (frais uniques de 25 USD) et complétez la vérification d’identité demandée par Google.',
    hint: 'Pour les comptes personnels récents, Google demande un test fermé (12 testeurs pendant 14 jours) avant la mise en production.',
    link: { label: 'Ouvrir Google Play Console', url: 'https://play.google.com/console/' },
  },
  {
    id: 'assetlinks',
    title: '5. Relier le domaine avec assetlinks.json',
    detail:
      'Ajoutez le fichier assetlinks.json dans /.well-known/assetlinks.json sur votre site afin que l’application s’ouvre en plein écran, sans barre d’adresse Chrome.',
    hint: 'Récupérez l’empreinte SHA-256 dans Google Play Console (Intégrité de l’application → Signature d’application Play) puis générez le fichier ci-dessous.',
  },
  {
    id: 'store-listing',
    title: '6. Compléter la fiche et soumettre',
    detail:
      'Ajoutez le lien vers votre politique de confidentialité, l’icône 512×512 (/pwa-512x512.png), la bannière 1024×500 et au moins 2 captures mobiles (ex. 1080×1920).',
    hint: 'Vous pouvez importer le fichier /confidentialite.html ou copier le modèle personnalisé plus bas.',
  },
];

interface DiagnosticItem {
  label: string;
  ok: boolean;
  detail: string;
}

function loadChecklist(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return { 'pwa-ready': true };
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return parsed && typeof parsed === 'object' ? parsed : { 'pwa-ready': true };
  } catch {
    return { 'pwa-ready': true };
  }
}

export function PlayStoreView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(loadChecklist);
  const [diagnostics, setDiagnostics] = useState<DiagnosticItem[]>([]);
  const [packageName, setPackageName] = useState('com.exemple.lessy');
  const [fingerprintsInput, setFingerprintsInput] = useState('');
  const [policyAppName, setPolicyAppName] = useState('Lessy');
  const [policyEmail, setPolicyEmail] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedSteps));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedSteps]);

  useEffect(() => {
    let active = true;

    async function inspectPwa() {
      const isSecure =
        window.location.protocol === 'https:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      const manifestLink = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
      const hasManifestLink = Boolean(manifestLink?.href);

      let swStatus = 'Non détecté dans ce navigateur';
      let swOk = false;
      if ('serviceWorker' in navigator) {
        try {
          const registrations = await navigator.serviceWorker.getRegistrations();
          if (registrations.length > 0) {
            swOk = true;
            swStatus = 'Actif (connexion Internet requise)';
          } else {
            swStatus = 'Prise en charge disponible, en attente d’activation';
          }
        } catch {
          swStatus = 'Vérification indisponible dans cet aperçu';
        }
      }

      const appleIcon = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]');
      const hasIcons = Boolean(appleIcon?.href);

      if (!active) return;
      setDiagnostics([
        {
          label: 'Contexte sécurisé (HTTPS)',
          ok: isSecure,
          detail: isSecure ? window.location.origin : 'Un domaine HTTPS est requis pour Android',
        },
        {
          label: 'Manifeste Web App',
          ok: hasManifestLink,
          detail: hasManifestLink
            ? 'Déclaré (nom court, thème, affichage autonome)'
            : 'Balise <link rel="manifest"> absente',
        },
        {
          label: 'Service worker (PWA)',
          ok: swOk,
          detail: swStatus,
        },
        {
          label: 'Icônes mobiles (Android & iOS)',
          ok: hasIcons,
          detail: '192×192, 512×512, maskable 512×512 et Apple 180×180',
        },
      ]);
    }

    inspectPwa();
    return () => {
      active = false;
    };
  }, []);

  const progress = useMemo(
    () =>
      calculateChecklistProgress(
        checkedSteps,
        PLAYSTORE_STEPS.map((step) => step.id),
      ),
    [checkedSteps],
  );

  const packageValid = useMemo(() => isValidAndroidPackageName(packageName), [packageName]);
  const parsedFingerprints = useMemo(
    () => parseFingerprintList(fingerprintsInput),
    [fingerprintsInput],
  );
  const assetLinksJson = useMemo(
    () => buildAssetLinksJson(packageName, parsedFingerprints.valid),
    [packageName, parsedFingerprints.valid],
  );

  const privacyPolicyText = useMemo(
    () =>
      buildPrivacyPolicyText(
        policyAppName,
        policyEmail,
        new Date().toLocaleDateString('fr-FR'),
      ),
    [policyAppName, policyEmail],
  );

  const toggleStep = (id: string) => {
    setCheckedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = async (key: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleDownload = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-12">
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs tracking-[0.14em] uppercase text-ink-subtle flex items-center gap-2">
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            Mobile &amp; Google Play Store
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
            Publier Lessy sur Android
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            L’application est prête en version installable (PWA). Suivez ces étapes pour obtenir
            le fichier Android (.aab) et la mettre en ligne sur le Google Play Store.
          </p>
        </div>
        <div className="shrink-0">
          <PWAInstallButton variant="inline" />
        </div>
      </div>

      {/* Live readiness diagnostics */}
      <section aria-labelledby="pwa-status-heading" className="space-y-4">
        <h2 id="pwa-status-heading" className="font-serif text-2xl font-medium text-ink">
          État technique actuel
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {diagnostics.map((item) => (
            <div
              key={item.label}
              className="bg-surface border border-hairline rounded-md p-4 flex items-start gap-3"
            >
              {item.ok ? (
                <CheckCircle2
                  className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="w-5 h-5 text-[#92400E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{item.label}</p>
                <p className="text-xs text-ink-muted mt-0.5 break-words">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Preview of generated icons */}
        <div className="bg-surface border border-hairline rounded-md p-5 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-ink">Icônes prêtes pour la boutique</p>
            <p className="text-xs text-ink-muted">
              Format standard, format adaptatif Android (zone de sécurité intégrée) et icône iOS.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <figure className="flex flex-col items-center gap-1.5">
              <img
                src="/pwa-192x192.png"
                alt="Icône standard 192 par 192 pixels"
                className="w-12 h-12 rounded-lg border border-hairline"
              />
              <figcaption className="font-mono text-[11px] text-ink-subtle">192 px</figcaption>
            </figure>
            <figure className="flex flex-col items-center gap-1.5">
              <img
                src="/pwa-maskable-512x512.png"
                alt="Icône adaptative Android 512 par 512 pixels"
                className="w-12 h-12 rounded-full border border-hairline object-cover"
              />
              <figcaption className="font-mono text-[11px] text-ink-subtle">Maskable</figcaption>
            </figure>
            <figure className="flex flex-col items-center gap-1.5">
              <img
                src="/apple-touch-icon.png"
                alt="Icône Apple Touch 180 par 180 pixels"
                className="w-12 h-12 rounded-xl border border-hairline"
              />
              <figcaption className="font-mono text-[11px] text-ink-subtle">iOS 180</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Step-by-step Play Store checklist */}
      <section aria-labelledby="checklist-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="checklist-heading" className="font-serif text-2xl font-medium text-ink">
            Plan de publication étape par étape
          </h2>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {progress.completed} / {progress.total} étapes ({progress.percent} %)
          </p>
        </div>

        <div className="h-2 w-full bg-hairline rounded-full overflow-hidden">
          <div
            className="h-full bg-lapis transition-all duration-300"
            style={{ width: `${progress.percent}%` }}
          />
        </div>

        <div className="divide-y divide-hairline bg-surface border border-hairline rounded-md">
          {PLAYSTORE_STEPS.map((step) => {
            const done = Boolean(checkedSteps[step.id]);
            return (
              <div key={step.id} className="p-5 flex items-start gap-4">
                <input
                  id={`step-${step.id}`}
                  type="checkbox"
                  checked={done}
                  onChange={() => toggleStep(step.id)}
                  className="mt-1 h-4 w-4 accent-lapis cursor-pointer shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <label
                    htmlFor={`step-${step.id}`}
                    className={`block text-sm font-semibold cursor-pointer ${
                      done ? 'text-ink-subtle line-through' : 'text-ink'
                    }`}
                  >
                    {step.title}
                  </label>
                  <p className="text-sm text-ink-muted leading-relaxed">{step.detail}</p>
                  <p className="text-xs text-ink-subtle leading-relaxed">{step.hint}</p>
                  {step.link && (
                    <a
                      href={step.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-lapis hover:text-lapis-hover transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{step.link.label}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AssetLinks generator */}
      <section
        aria-labelledby="assetlinks-heading"
        className="bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-6"
      >
        <div className="space-y-2">
          <h2
            id="assetlinks-heading"
            className="font-serif text-2xl font-medium text-ink flex items-center gap-2.5"
          >
            <FileCode2 className="w-5 h-5 text-lapis shrink-0" aria-hidden="true" />
            Générateur assetlinks.json (plein écran Android)
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Placez ce fichier à l’adresse <span className="font-mono text-xs text-ink">/.well-known/assetlinks.json</span>{' '}
            pour prouver à Android que le site vous appartient et masquer la barre d’adresse.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label className="block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Nom du paquet Android
            </span>
            <input
              type="text"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              placeholder="com.monnom.lessy"
              className="w-full h-11 px-3.5 font-mono text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
            />
            {!packageValid && (
              <span className="block text-xs text-[#991B1B]">
                Format attendu : au moins deux segments séparés par un point (ex. com.exemple.lessy).
              </span>
            )}
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Empreinte SHA-256 (Google Play Console)
            </span>
            <textarea
              rows={2}
              value={fingerprintsInput}
              onChange={(e) => setFingerprintsInput(e.target.value)}
              placeholder="AA:BB:CC:... (64 caractères hexadécimaux)"
              className="w-full px-3.5 py-2.5 font-mono text-xs bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
            />
            {parsedFingerprints.invalid.length > 0 && (
              <span className="block text-xs text-[#991B1B]">
                Empreinte invalide : {parsedFingerprints.invalid[0]} (64 caractères hexadécimaux requis).
              </span>
            )}
          </label>
        </div>

        {assetLinksJson ? (
          <div className="space-y-3">
            <pre className="bg-paper border border-hairline rounded-md p-4 overflow-x-auto font-mono text-xs text-ink leading-relaxed">
              {assetLinksJson}
            </pre>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleCopy('assetlinks', assetLinksJson)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md border border-hairline-strong bg-surface text-ink hover:border-ink transition-colors cursor-pointer"
              >
                {copiedKey === 'assetlinks' ? (
                  <Check className="w-3.5 h-3.5 text-[#14532D]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === 'assetlinks' ? 'Copié' : 'Copier le JSON'}
              </button>
              <button
                type="button"
                onClick={() =>
                  handleDownload('assetlinks.json', assetLinksJson, 'application/json')
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Télécharger assetlinks.json
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs text-ink-subtle bg-paper border border-hairline rounded-md p-4">
            Saisissez un nom de paquet valide et votre empreinte SHA-256 pour générer et télécharger le fichier.
          </p>
        )}
      </section>

      {/* Privacy policy template */}
      <section
        aria-labelledby="privacy-heading"
        className="bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-6"
      >
        <div className="space-y-2">
          <h2
            id="privacy-heading"
            className="font-serif text-2xl font-medium text-ink flex items-center gap-2.5"
          >
            <ShieldCheck className="w-5 h-5 text-lapis shrink-0" aria-hidden="true" />
            Politique de confidentialité (obligatoire sur Play Store)
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Une page prête à l’emploi existe déjà sur{' '}
            <a
              href="/confidentialite.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-lapis underline underline-offset-2"
            >
              /confidentialite.html
            </a>
            . Vous pouvez aussi personnaliser le texte ci-dessous avec votre adresse e-mail de contact.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Nom affiché sur le Play Store
            </span>
            <input
              type="text"
              value={policyAppName}
              onChange={(e) => setPolicyAppName(e.target.value)}
              className="w-full h-11 px-3.5 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              E-mail de contact
            </span>
            <input
              type="email"
              value={policyEmail}
              onChange={(e) => setPolicyEmail(e.target.value)}
              placeholder="vous@domaine.fr"
              className="w-full h-11 px-3.5 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
            />
          </label>
        </div>

        <pre className="bg-paper border border-hairline rounded-md p-4 whitespace-pre-wrap font-sans text-xs text-ink-muted leading-relaxed max-h-64 overflow-y-auto">
          {privacyPolicyText}
        </pre>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => handleCopy('privacy', privacyPolicyText)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md border border-hairline-strong bg-surface text-ink hover:border-ink transition-colors cursor-pointer"
          >
            {copiedKey === 'privacy' ? (
              <Check className="w-3.5 h-3.5 text-[#14532D]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copiedKey === 'privacy' ? 'Copié' : 'Copier le texte'}
          </button>
          <button
            type="button"
            onClick={() =>
              handleDownload('politique-confidentialite.txt', privacyPolicyText, 'text/plain;charset=utf-8')
            }
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Télécharger (.txt)
          </button>
        </div>
      </section>
    </div>
  );
}
