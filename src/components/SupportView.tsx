import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Heart,
  KeyRound,
  Lock,
  MessageCircle,
  Settings2,
  Smartphone,
  Unlock,
} from 'lucide-react';
import { useState } from 'react';
import { DOMAIN_MAP } from '../data/domains';
import { GUIDE_MAP } from '../data/guides';
import {
  DEFAULT_MOBILE_MONEY,
  DONATION_PRESETS,
  PREMIUM_GUIDE_IDS,
  getExternalPaymentUrl,
  isSafeHttpsUrl,
  matchesAccessCode,
  type MonetizationConfig,
} from '../utils/monetization';

interface SupportViewProps {
  config: MonetizationConfig;
  localOverrides: Partial<MonetizationConfig>;
  isPremiumUnlocked: boolean;
  onUnlockPremium: () => void;
  onLockPremium: () => void;
  onSaveLocalOverrides: (overrides: Partial<MonetizationConfig>) => void;
  onOpenGuide: (guideId: string) => void;
}

export function SupportView({
  config,
  localOverrides,
  isPremiumUnlocked,
  onUnlockPremium,
  onLockPremium,
  onSaveLocalOverrides,
  onOpenGuide,
}: SupportViewProps) {
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(1);
  const [enteredCode, setEnteredCode] = useState('');
  const [codeFeedback, setCodeFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [showOwnerSettings, setShowOwnerSettings] = useState(false);
  const [copiedPhoneKey, setCopiedPhoneKey] = useState<'premium' | 'donation' | null>(null);

  // Owner settings form state
  const [priceDraft, setPriceDraft] = useState(localOverrides.premiumPriceLabel ?? '');
  const [paymentUrlDraft, setPaymentUrlDraft] = useState(localOverrides.premiumPaymentUrl ?? '');
  const [donationUrlDraft, setDonationUrlDraft] = useState(localOverrides.donationUrl ?? '');
  const [unlockCodeDraft, setUnlockCodeDraft] = useState(localOverrides.unlockCode ?? '');
  const [settingsFeedback, setSettingsFeedback] = useState<string | null>(null);

  const premiumGuides = PREMIUM_GUIDE_IDS.map((id) => GUIDE_MAP[id]).filter(Boolean);
  const paymentHref = getExternalPaymentUrl(config.premiumPaymentUrl);
  const donationHref = getExternalPaymentUrl(config.donationUrl);
  const selectedPreset = DONATION_PRESETS[selectedPresetIdx];

  const handleCopyMobileNumber = async (target: 'premium' | 'donation') => {
    try {
      await navigator.clipboard.writeText(DEFAULT_MOBILE_MONEY.phoneRaw);
      setCopiedPhoneKey(target);
      window.setTimeout(() => {
        setCopiedPhoneKey((curr) => (curr === target ? null : curr));
      }, 2200);
    } catch {
      setCopiedPhoneKey(null);
    }
  };

  const handleCodeSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!config.unlockCode) {
      setCodeFeedback({
        ok: false,
        message:
          'Aucun code d’accès n’est encore configuré. Le propriétaire peut le définir dans la section « Réglages propriétaire » ci-dessous.',
      });
      return;
    }
    if (matchesAccessCode(enteredCode, config.unlockCode)) {
      onUnlockPremium();
      setEnteredCode('');
      setCodeFeedback({
        ok: true,
        message: 'Accès Lessy+ débloqué sur cet appareil. Bonne lecture !',
      });
    } else {
      setCodeFeedback({
        ok: false,
        message: 'Code d’accès invalide. Vérifiez l’orthographe puis réessayez.',
      });
    }
  };

  const handleSaveSettings = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (paymentUrlDraft.trim() && !isSafeHttpsUrl(paymentUrlDraft)) {
      setSettingsFeedback('Le lien de paiement doit commencer par https://');
      return;
    }
    if (donationUrlDraft.trim() && !isSafeHttpsUrl(donationUrlDraft)) {
      setSettingsFeedback('Le lien de don doit commencer par https://');
      return;
    }

    onSaveLocalOverrides({
      premiumPriceLabel: priceDraft.trim(),
      premiumPaymentUrl: paymentUrlDraft.trim(),
      donationUrl: donationUrlDraft.trim(),
      unlockCode: unlockCodeDraft.trim(),
    });
    setSettingsFeedback('Réglages enregistrés sur cet appareil.');
    window.setTimeout(() => setSettingsFeedback(null), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-12">
      {/* Intro */}
      <div className="max-w-2xl space-y-3 border-b border-hairline pb-8">
        <p className="text-xs tracking-[0.14em] uppercase text-ink-subtle">
          Accès &amp; soutien
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
          Lessy+ et soutien volontaire
        </h1>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          La grande majorité de l’encyclopédie reste libre d’accès. Vous pouvez débloquer les
          guides avancés avec Lessy+ ou soutenir directement le projet.
        </p>
      </div>

      {/* Main 2-column grid: Option 1 (Premium) + Option 5 (Donation) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Card 1: Premium Access */}
        <section
          aria-labelledby="atlas-plus-heading"
          className="lg:col-span-7 bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-lapis flex items-center gap-1.5">
                {isPremiumUnlocked ? (
                  <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                {isPremiumUnlocked ? 'Accès actif' : 'Accès Premium'}
              </p>
              <h2 id="atlas-plus-heading" className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                Lessy+
              </h2>
            </div>
            <p className="font-mono text-base font-medium text-ink tabular-nums">
              {config.premiumPriceLabel}
            </p>
          </div>

          <ul className="space-y-2.5 text-sm text-ink-muted">
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-lapis shrink-0 mt-0.5" aria-hidden="true" />
              <span>Débloque les <strong className="text-ink font-medium">{premiumGuides.length} guides approfondis</strong> (1 par discipline) en intégralité.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-lapis shrink-0 mt-0.5" aria-hidden="true" />
              <span>Inclut les tableaux de référence, exemples détaillés et listes d’actions.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-lapis shrink-0 mt-0.5" aria-hidden="true" />
              <span>Accessible en ligne sur téléphone et ordinateur, avec votre progression synchronisée.</span>
            </li>
          </ul>

          {/* List of included Premium guides */}
          <div className="pt-4 border-t border-hairline space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Fiches incluses dans Lessy+
            </p>
            <div className="divide-y divide-hairline">
              {premiumGuides.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => onOpenGuide(guide.id)}
                  className="w-full py-2.5 flex items-center justify-between gap-3 text-left group cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="text-xs text-ink-subtle">
                      {guide.code} · {DOMAIN_MAP[guide.domain].name}
                    </span>
                    <p className="text-sm font-medium text-ink group-hover:text-lapis transition-colors truncate">
                      {guide.title}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-ink-subtle group-hover:text-lapis shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>

          {isPremiumUnlocked ? (
            <div className="rounded-md border border-[#14532D]/20 bg-[#14532D]/5 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-[#14532D]">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Toutes les fiches Lessy+ sont débloquées.</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCodeFeedback(null);
                  onLockPremium();
                }}
                className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-2 cursor-pointer"
              >
                Reverrouiller (aperçu)
              </button>
            </div>
          ) : (
            <div className="space-y-5 pt-4 border-t border-hairline">
              {paymentHref && (
                <a
                  href={paymentHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors"
                >
                  <span>Débloquer Lessy+ — {config.premiumPriceLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}

              <div className="rounded-md border border-hairline bg-paper p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink flex items-center gap-1.5 whitespace-nowrap">
                    <Smartphone className="w-3.5 h-3.5 text-lapis shrink-0" aria-hidden="true" />
                    {DEFAULT_MOBILE_MONEY.providers.join(' & ')}
                  </span>
                  <span className="font-mono text-sm font-medium text-ink tabular-nums whitespace-nowrap">
                    {DEFAULT_MOBILE_MONEY.phoneDisplay}
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Envoyez le règlement ({config.premiumPriceLabel}) par Wave ou Orange Money à ce
                  numéro, puis confirmez sur WhatsApp pour recevoir votre code d’accès.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyMobileNumber('premium')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-hairline-strong bg-surface text-ink hover:border-ink transition-colors cursor-pointer"
                  >
                    {copiedPhoneKey === 'premium' ? (
                      <Check className="w-3.5 h-3.5 text-[#14532D]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedPhoneKey === 'premium' ? 'Numéro copié' : 'Copier le numéro'}
                  </button>
                  <a
                    href={`${DEFAULT_MOBILE_MONEY.whatsappUrl}?text=${encodeURIComponent(
                      "Bonjour, j'ai envoyé mon paiement Wave / Orange Money pour débloquer Lessy+.",
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    Confirmer sur WhatsApp
                  </a>
                </div>
              </div>

              <form onSubmit={handleCodeSubmit} className="space-y-2.5">
                <label
                  htmlFor="premium-code-input"
                  className="text-xs font-semibold text-ink-subtle flex items-center gap-1.5"
                >
                  <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                  Déjà acheté ? Entrer votre code d’accès
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="premium-code-input"
                    type="text"
                    value={enteredCode}
                    onChange={(e) => setEnteredCode(e.target.value)}
                    placeholder="Ex. ATLAS-2026"
                    className="flex-1 h-10 px-3 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 text-xs font-semibold rounded-md bg-ink text-white hover:bg-lapis transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Débloquer
                  </button>
                </div>
                {codeFeedback && (
                  <p
                    className={`text-xs ${
                      codeFeedback.ok ? 'text-[#14532D] font-medium' : 'text-[#991B1B]'
                    }`}
                  >
                    {codeFeedback.message}
                  </p>
                )}
              </form>
            </div>
          )}
        </section>

        {/* Card 2: Voluntary Donation */}
        <section
          aria-labelledby="donation-heading"
          className="lg:col-span-5 bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2 border-b border-hairline pb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-lapis" aria-hidden="true" />
              Soutien volontaire
            </p>
            <h2 id="donation-heading" className="font-serif text-2xl font-medium text-ink">
              Soutenir Lessy
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Si les fiches et outils vous sont utiles, un don libre permet d’enrichir le contenu
              et de maintenir l’application accessible à tous.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Montant indicatif
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {DONATION_PRESETS.map((preset, idx) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSelectedPresetIdx(idx)}
                  className={`p-3 text-left rounded-md border transition-colors cursor-pointer ${
                    selectedPresetIdx === idx
                      ? 'bg-lapis-soft border-lapis text-ink'
                      : 'bg-paper border-hairline text-ink-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  <span className="block font-mono text-sm font-medium text-ink">
                    {preset.label}
                  </span>
                  <span className="block text-[11px] text-ink-subtle mt-0.5">{preset.note}</span>
                </button>
              ))}
            </div>
          </div>

          {donationHref && (
            <a
              href={donationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-ink text-white hover:bg-lapis transition-colors"
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              <span>Soutenir ({selectedPreset.label})</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}

          <div className="rounded-md border border-hairline bg-paper p-4 space-y-3">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink flex items-center gap-1.5 whitespace-nowrap">
                <Smartphone className="w-3.5 h-3.5 text-lapis shrink-0" aria-hidden="true" />
                {DEFAULT_MOBILE_MONEY.providers.join(' & ')}
              </span>
              <span className="font-mono text-base font-medium text-ink tabular-nums whitespace-nowrap">
                {DEFAULT_MOBILE_MONEY.phoneDisplay}
              </span>
            </div>
            <p className="text-xs text-ink-muted leading-relaxed">
              Vous pouvez envoyer votre don ({selectedPreset.label}) directement via Wave ou Orange
              Money à ce numéro.
            </p>
            <button
              type="button"
              onClick={() => handleCopyMobileNumber('donation')}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-hairline-strong bg-surface text-ink hover:border-ink transition-colors cursor-pointer"
            >
              {copiedPhoneKey === 'donation' ? (
                <Check className="w-3.5 h-3.5 text-[#14532D]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedPhoneKey === 'donation' ? 'Numéro copié' : 'Copier le numéro'}
            </button>
          </div>

          <p className="text-xs text-ink-subtle leading-relaxed">
            Aucun compte bancaire ni donnée de carte n’est traité dans l’application : le paiement
            se fait directement sur votre plateforme sécurisée externe.
          </p>
        </section>
      </div>

      {/* Collapsible Owner Settings */}
      <section className="border border-hairline rounded-md bg-surface overflow-hidden">
        <button
          type="button"
          onClick={() => setShowOwnerSettings((prev) => !prev)}
          aria-expanded={showOwnerSettings}
          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-paper/60 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2.5 text-sm font-semibold text-ink">
            <Settings2 className="w-4 h-4 text-ink-subtle" aria-hidden="true" />
            Réglages propriétaire (configurer vos liens de paiement et de don)
          </span>
          {showOwnerSettings ? (
            <ChevronUp className="w-4 h-4 text-ink-subtle shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-ink-subtle shrink-0" />
          )}
        </button>

        {showOwnerSettings && (
          <form
            onSubmit={handleSaveSettings}
            className="px-6 pb-6 pt-4 border-t border-hairline space-y-5"
          >
            <p className="text-xs text-ink-muted leading-relaxed">
              Ces réglages sont enregistrés localement sur cet appareil pour tester vos liens. Pour
              tous vos visiteurs après publication, définissez ces mêmes valeurs dans les variables
              d’environnement (<span className="font-mono">VITE_PREMIUM_PAYMENT_URL</span>,{' '}
              <span className="font-mono">VITE_DONATION_URL</span>,{' '}
              <span className="font-mono">VITE_PREMIUM_PRICE_LABEL</span>,{' '}
              <span className="font-mono">VITE_PREMIUM_UNLOCK_CODE</span>).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Prix affiché
                </span>
                <input
                  type="text"
                  value={priceDraft}
                  onChange={(e) => setPriceDraft(e.target.value)}
                  placeholder="Ex. 5 € (paiement unique)"
                  className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Code d’accès simple (après achat)
                </span>
                <input
                  type="text"
                  value={unlockCodeDraft}
                  onChange={(e) => setUnlockCodeDraft(e.target.value)}
                  placeholder="Ex. ATLAS-VIP-2026"
                  className="w-full h-10 px-3 font-mono text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Lien de paiement Lessy+ (HTTPS)
                </span>
                <input
                  type="url"
                  value={paymentUrlDraft}
                  onChange={(e) => setPaymentUrlDraft(e.target.value)}
                  placeholder="https://buy.stripe.com/... ou https://paypal.me/..."
                  className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Lien de don / soutien (HTTPS)
                </span>
                <input
                  type="url"
                  value={donationUrlDraft}
                  onChange={(e) => setDonationUrlDraft(e.target.value)}
                  placeholder="https://ko-fi.com/... ou https://paypal.me/..."
                  className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors cursor-pointer"
              >
                Enregistrer les réglages
              </button>
              {settingsFeedback && (
                <span className="text-xs font-medium text-ink-muted">{settingsFeedback}</span>
              )}
            </div>

            <p className="text-[11px] text-ink-subtle leading-relaxed">
              Note importante : le déblocage par code côté navigateur convient pour démarrer
              simplement sans serveur. Lorsque vos ventes augmentent, il est recommandé de vérifier
              chaque paiement côté serveur (ex. webhook Stripe + base de données).
            </p>
          </form>
        )}
      </section>
    </div>
  );
}
