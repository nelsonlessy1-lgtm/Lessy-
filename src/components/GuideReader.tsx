import { ArrowLeft, ArrowRight, Bookmark, Check, Copy, Heart, Lock, Play } from 'lucide-react';
import { useState } from 'react';
import { DOMAIN_MAP } from '../data/domains';
import { GUIDE_MAP } from '../data/guides';
import { getPrimaryVideoForDomain, type VideoLesson } from '../data/videos';
import type { Guide } from '../types';
import { SmartImage } from './SmartImage';

interface GuideReaderProps {
  guide: Guide;
  isBookmarked: boolean;
  isRead: boolean;
  isLocked: boolean;
  premiumPriceLabel: string;
  checkedItems: Record<string, boolean>;
  onBack: () => void;
  onToggleBookmark: (guideId: string) => void;
  onToggleRead: (guideId: string) => void;
  onToggleCheck: (key: string) => void;
  onOpenGuide: (guideId: string) => void;
  onOpenSupport: () => void;
  onSelectVideo: (lesson: VideoLesson) => void;
}

export function GuideReader({
  guide,
  isBookmarked,
  isRead,
  isLocked,
  premiumPriceLabel,
  checkedItems,
  onBack,
  onToggleBookmark,
  onToggleRead,
  onToggleCheck,
  onOpenGuide,
  onOpenSupport,
  onSelectVideo,
}: GuideReaderProps) {
  const domain = DOMAIN_MAP[guide.domain];
  const domainVideo = getPrimaryVideoForDomain(guide.domain);
  const [copiedCode, setCopiedCode] = useState(false);

  const relatedGuides = guide.relatedIds
    .map((id) => GUIDE_MAP[id])
    .filter(Boolean);

  const checklistDoneCount = guide.checklist.filter(
    (_, idx) => checkedItems[`${guide.id}:${idx}`]
  ).length;

  const handleCopyCode = async (snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <article className="max-w-7xl mx-auto px-5 sm:px-8 py-10 lg:py-14">
      {/* Breadcrumb back action */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-hairline mb-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Retour aux fiches
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleRead(guide.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
              isRead
                ? 'bg-lapis-soft text-lapis border-lapis/25'
                : 'bg-surface text-ink border-hairline-strong hover:border-ink'
            }`}
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {isRead ? 'Fiche lue' : 'Marquer comme lue'}
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(guide.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              isBookmarked
                ? 'bg-lapis text-white hover:bg-lapis-hover'
                : 'bg-ink text-white hover:bg-lapis'
            }`}
          >
            <Bookmark
              className="w-3.5 h-3.5"
              fill={isBookmarked ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            {isBookmarked ? 'Enregistrée' : 'Enregistrer'}
          </button>
        </div>
      </div>

      {/* Asymmetric 70/30 reading layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Main Essay Column */}
        <div className="lg:col-span-8 max-w-[68ch]">
          <header className="space-y-4 pb-8 border-b border-hairline mb-10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
              <span className="font-mono tabular-nums">{guide.code}</span>
              <span aria-hidden="true">·</span>
              <span>{domain.name}</span>
              <span aria-hidden="true">·</span>
              <span>{guide.level === 'Fondamental' ? 'Débutant' : guide.level}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{guide.readMinutes} min de lecture</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
              {guide.title}
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed">
              {guide.subtitle}
            </p>
          </header>

          {/* Editorial cover image */}
          <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-hairline mb-8">
            <SmartImage
              src={domain.image}
              alt={domain.imageAlt}
              className="w-full h-full object-cover"
              fallbackTitle={domain.name}
              fallbackSubtitle={guide.title}
            />
          </div>

          {/* Easy-to-scan summary box */}
          <div className="bg-surface border border-hairline rounded-md p-6 mb-10 space-y-3">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-lapis">
              En bref — ce qu’il faut retenir
            </p>
            <ul className="space-y-2 text-sm sm:text-[0.95rem] leading-relaxed text-ink">
              {guide.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="font-mono text-xs text-lapis mt-1 shrink-0 tabular-nums">
                    {idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {domainVideo && (
              <div className="pt-3 border-t border-hairline">
                <button
                  type="button"
                  onClick={() => onSelectVideo(domainVideo)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-lapis hover:text-lapis-hover transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span>
                    Regarder la vidéo d’explication : « {domainVideo.title} » ({domainVideo.durationLabel})
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Opening prose with editorial drop cap */}
          <p className="editorial-dropcap text-[1.0625rem] leading-[1.78] text-ink mb-10">
            {guide.lead}
          </p>

          {isLocked ? (
            <section
              aria-labelledby="locked-guide-heading"
              className="bg-surface border border-hairline rounded-md p-7 sm:p-9 space-y-5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lapis">
                <Lock className="w-4 h-4" aria-hidden="true" />
                Guide Lessy+
              </div>
              <h2
                id="locked-guide-heading"
                className="font-serif text-2xl sm:text-3xl font-medium text-ink"
              >
                Débloquez l’intégralité de cette fiche approfondie
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                L’introduction et les points clés ci-contre restent en libre accès. Lessy+
                donne accès aux 5 guides complets (exemples, tableaux comparatifs et listes
                d’actions) pour <strong className="text-ink font-medium">{premiumPriceLabel}</strong>.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenSupport}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors cursor-pointer"
                >
                  <span>Accéder à Lessy+</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenSupport}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-hairline-strong text-ink hover:border-ink transition-colors cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-lapis" aria-hidden="true" />
                  <span>Soutenir le projet</span>
                </button>
              </div>
            </section>
          ) : (
          /* Structured Sections */
          <div className="space-y-12">
            {guide.sections.map((section, idx) => (
              <section key={section.heading} className="space-y-5">
                <h2 className="font-serif text-2xl font-medium text-ink tracking-tight">
                  <span className="text-ink-subtle font-sans text-sm font-medium tabular-nums mr-2.5">
                    0{idx + 1}.
                  </span>
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-[1rem] leading-[1.75] text-ink-muted">
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pl-5 list-disc marker:text-ink-subtle text-[0.975rem] leading-[1.7] text-ink-muted">
                    {section.bullets.map((item, bIdx) => (
                      <li key={bIdx} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.formula && (
                  <div className="bg-surface border border-hairline rounded-md p-6 space-y-2.5">
                    <p className="text-xs font-medium tracking-[0.1em] uppercase text-ink-subtle">
                      {section.formula.label}
                    </p>
                    <p className="font-mono text-sm sm:text-[0.9375rem] text-ink leading-relaxed break-words">
                      {section.formula.expression}
                    </p>
                    <p className="text-sm text-ink-muted leading-relaxed pt-2 border-t border-hairline">
                      {section.formula.explanation}
                    </p>
                  </div>
                )}

                {section.code && (
                  <div className="bg-[#161615] text-[#F1F0EC] rounded-md overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
                      <span className="font-mono text-xs text-white/70">
                        {section.code.language}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(section.code!.snippet)}
                        className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white transition-colors cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        {copiedCode ? 'Copié' : 'Copier'}
                      </button>
                    </div>
                    <pre className="p-5 overflow-x-auto font-mono text-xs sm:text-[0.8125rem] leading-relaxed">
                      <code>{section.code.snippet}</code>
                    </pre>
                  </div>
                )}

                {section.table && (
                  <div className="overflow-x-auto border border-hairline rounded-md bg-surface">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-hairline bg-paper/70">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              className="py-3 px-4 text-xs font-semibold text-ink whitespace-nowrap"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hairline">
                        {section.table.rows.map((row) => (
                          <tr key={row.label} className="align-top">
                            <td className="py-3.5 px-4 font-medium text-ink whitespace-nowrap">
                              {row.label}
                            </td>
                            <td className="py-3.5 px-4 text-ink-muted tabular-nums">
                              {row.value}
                            </td>
                            <td className="py-3.5 px-4 text-ink-subtle">
                              {row.note}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {/* Mistakes vs Best Practices */}
            <section className="pt-8 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h2 className="font-serif text-xl font-medium text-ink">
                  Erreurs fréquentes
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-ink-muted">
                  {guide.mistakes.map((mistake, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="text-ink-subtle font-mono shrink-0" aria-hidden="true">–</span>
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h2 className="font-serif text-xl font-medium text-ink">
                  Bonnes pratiques
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-ink-muted">
                  {guide.bestPractices.map((practice, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="text-lapis font-mono shrink-0" aria-hidden="true">+</span>
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Interactive Action Checklist */}
            <section className="bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-xl font-medium text-ink">
                  Liste d’actions
                </h2>
                <span className="text-xs text-ink-subtle tabular-nums">
                  {checklistDoneCount} / {guide.checklist.length} validée{checklistDoneCount > 1 ? 's' : ''}
                </span>
              </div>

              <div className="divide-y divide-hairline">
                {guide.checklist.map((item, idx) => {
                  const key = `${guide.id}:${idx}`;
                  const checked = Boolean(checkedItems[key]);
                  return (
                    <label
                      key={key}
                      className="flex items-start gap-3 py-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleCheck(key)}
                        className="mt-1 h-4 w-4 rounded border-hairline-strong accent-lapis cursor-pointer shrink-0"
                      />
                      <span
                        className={`text-sm leading-relaxed transition-colors ${
                          checked
                            ? 'text-ink-subtle line-through'
                            : 'text-ink group-hover:text-lapis'
                        }`}
                      >
                        {item}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>
          )}
        </div>

        {/* Sticky Margin Notes Column */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
          <div className="space-y-4 pb-8 border-b border-hairline">
            <h2 className="text-xs font-semibold tracking-[0.12em] uppercase text-ink-subtle">
              À retenir en priorité
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-ink">
              {guide.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="font-mono text-xs text-ink-subtle tabular-nums mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {relatedGuides.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xs font-semibold tracking-[0.12em] uppercase text-ink-subtle">
                Fiches complémentaires
              </h2>
              <div className="divide-y divide-hairline border-t border-b border-hairline">
                {relatedGuides.map((rel) => {
                  const relDomain = DOMAIN_MAP[rel.domain];
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onOpenGuide(rel.id)}
                      className="w-full py-4 text-left flex items-start justify-between gap-3 group cursor-pointer"
                    >
                      <div className="space-y-1 min-w-0">
                        <p className="text-xs text-ink-subtle">
                          {relDomain.name} · {rel.readMinutes} min
                        </p>
                        <p className="font-serif text-base font-medium text-ink group-hover:text-lapis transition-colors">
                          {rel.title}
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-ink-subtle group-hover:text-lapis shrink-0 mt-1 transition-colors"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
