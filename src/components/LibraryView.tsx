import { ArrowRight, Bookmark, Check, Lock, Play, Search, X } from 'lucide-react';
import { useMemo } from 'react';
import { DOMAINS, DOMAIN_MAP } from '../data/domains';
import { ALL_GUIDES } from '../data/guides';
import { getVideosByDomain, type VideoLesson } from '../data/videos';
import type { DomainId, GuideLevel } from '../types';
import { isPremiumGuide } from '../utils/monetization';
import { SmartImage } from './SmartImage';

function simpleLevelLabel(level: GuideLevel): string {
  if (level === 'Fondamental') return 'Débutant';
  return level;
}

interface LibraryViewProps {
  selectedDomain: DomainId | 'all';
  selectedLevel: GuideLevel | 'all';
  searchQuery: string;
  bookmarks: string[];
  readGuides: string[];
  isPremiumUnlocked: boolean;
  onDomainChange: (domain: DomainId | 'all') => void;
  onLevelChange: (level: GuideLevel | 'all') => void;
  onSearchChange: (query: string) => void;
  onOpenGuide: (guideId: string) => void;
  onToggleBookmark: (guideId: string) => void;
  onSelectVideo: (lesson: VideoLesson) => void;
}

const LEVELS: (GuideLevel | 'all')[] = ['all', 'Fondamental', 'Intermédiaire', 'Avancé'];

export function LibraryView({
  selectedDomain,
  selectedLevel,
  searchQuery,
  bookmarks,
  readGuides,
  isPremiumUnlocked,
  onDomainChange,
  onLevelChange,
  onSearchChange,
  onOpenGuide,
  onToggleBookmark,
  onSelectVideo,
}: LibraryViewProps) {
  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_GUIDES.filter((guide) => {
      if (selectedDomain !== 'all' && guide.domain !== selectedDomain) return false;
      if (selectedLevel !== 'all' && guide.level !== selectedLevel) return false;
      if (!q) return true;
      const haystack = [
        guide.title,
        guide.subtitle,
        guide.summary,
        guide.lead,
        guide.code,
        DOMAIN_MAP[guide.domain].name,
        ...guide.keyTakeaways,
        ...guide.sections.map((s) => `${s.heading} ${s.paragraphs.join(' ')}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedDomain, selectedLevel, searchQuery]);

  const activeDomainInfo = selectedDomain === 'all' ? null : DOMAIN_MAP[selectedDomain];
  const domainVideos = useMemo(
    () => (selectedDomain === 'all' ? [] : getVideosByDomain(selectedDomain)),
    [selectedDomain],
  );

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
      {/* Header */}
      <div className="max-w-2xl space-y-3 mb-10">
        <p className="text-xs tracking-[0.14em] uppercase text-ink-subtle">
          Guides illustrés
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
          {activeDomainInfo ? activeDomainInfo.name : 'Tous les guides faciles à lire'}
        </h1>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          {activeDomainInfo
            ? activeDomainInfo.longDesc
            : 'Choisissez un sujet ci-dessous pour trouver des conseils simples, concrets et tout de suite utiles.'}
        </p>
      </div>

      {/* Filters toolbar */}
      <div className="space-y-4 pb-6 border-b border-hairline mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Interactive domain segmented tabs */}
          <div
            role="tablist"
            aria-label="Filtrer par discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-hairline/60 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDomain === 'all'}
              onClick={() => onDomainChange('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedDomain === 'all'
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Tout
            </button>
            {DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={selectedDomain === domain.id}
                onClick={() => onDomainChange(domain.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedDomain === domain.id
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {domain.name}
              </button>
            ))}
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filtrer par mot-clé…"
              aria-label="Filtrer les fiches par mot-clé"
              className="w-full h-10 pl-10 pr-9 text-sm bg-surface border border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Effacer la recherche"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Secondary filter row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-ink-subtle mr-1">Niveau :</span>
            {LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onLevelChange(level)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedLevel === level
                    ? 'bg-lapis-soft text-lapis'
                    : 'text-ink-muted hover:text-ink hover:bg-hairline/50'
                }`}
              >
                {level === 'all' ? 'Tous' : simpleLevelLabel(level)}
              </button>
            ))}
          </div>

          <p className="text-xs text-ink-subtle tabular-nums">
            {filteredGuides.length} fiche{filteredGuides.length > 1 ? 's' : ''} affichée{filteredGuides.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Domain explanatory videos banner */}
      {activeDomainInfo && domainVideos.length > 0 && (
        <section className="mb-10 space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink">
              Vidéo{domainVideos.length > 1 ? 's' : ''} d’explication — {activeDomainInfo.name}
            </h2>
            <span className="text-xs text-ink-subtle tabular-nums">
              {domainVideos.length} vidéo{domainVideos.length > 1 ? 's' : ''}
            </span>
          </div>
          <div className={`grid grid-cols-1 ${domainVideos.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : 'max-w-xl'} gap-5`}>
            {domainVideos.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectVideo(lesson)}
                className="group bg-surface border border-hairline rounded-md overflow-hidden hover:border-lapis transition-colors flex flex-col sm:flex-row text-left cursor-pointer"
              >
                <div className="relative aspect-[16/9] sm:aspect-auto sm:w-40 shrink-0 bg-hairline overflow-hidden">
                  <SmartImage
                    src={lesson.thumbnail}
                    alt={lesson.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    fallbackTitle={activeDomainInfo.name}
                    fallbackSubtitle={lesson.durationLabel}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/25 flex items-center justify-center"
                  >
                    <span className="w-9 h-9 rounded-full bg-white/95 text-ink flex items-center justify-center shadow">
                      <Play className="w-4 h-4 ml-0.5 fill-current" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <div className="p-4 flex flex-col justify-center gap-1 min-w-0">
                  <span className="text-[11px] font-medium text-lapis tabular-nums">
                    Vidéo · {lesson.durationLabel}
                  </span>
                  <h3 className="font-serif text-base font-medium text-ink group-hover:text-lapis transition-colors leading-snug">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-ink-muted line-clamp-2">{lesson.description}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Results grid */}
      {filteredGuides.length === 0 ? (
        <div className="py-20 text-center border border-hairline rounded-md bg-surface">
          <p className="font-serif text-xl text-ink">Aucune fiche ne correspond à cette recherche</p>
          <p className="text-sm text-ink-muted mt-2">
            Essayez un terme plus court ou réinitialisez les filtres actifs.
          </p>
          <button
            type="button"
            onClick={() => {
              onDomainChange('all');
              onLevelChange('all');
              onSearchChange('');
            }}
            className="mt-6 px-4 py-2 text-xs font-semibold bg-ink text-white rounded-md hover:bg-lapis transition-colors cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => {
            const domain = DOMAIN_MAP[guide.domain];
            const isBookmarked = bookmarks.includes(guide.id);
            const isRead = readGuides.includes(guide.id);
            const isPremium = isPremiumGuide(guide.id);
            const isLocked = isPremium && !isPremiumUnlocked;

            return (
              <article
                key={guide.id}
                className="flex flex-col bg-surface border border-hairline rounded-md overflow-hidden hover:border-hairline-strong transition-colors group"
              >
                <button
                  type="button"
                  onClick={() => onOpenGuide(guide.id)}
                  className="aspect-[16/9] w-full bg-hairline overflow-hidden cursor-pointer block"
                >
                  <SmartImage
                    src={domain.image}
                    alt={guide.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={domain.name}
                    fallbackSubtitle={guide.title}
                  />
                </button>

                <div className="flex flex-col justify-between flex-1 p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2 text-xs text-ink-subtle min-w-0">
                        <span className="truncate">{domain.name}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums whitespace-nowrap">{guide.readMinutes} min</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(guide.id)}
                        aria-label={
                          isBookmarked
                            ? `Retirer "${guide.title}" des favoris`
                            : `Ajouter "${guide.title}" aux favoris`
                        }
                        className={`p-1.5 rounded-md transition-colors shrink-0 cursor-pointer ${
                          isBookmarked
                            ? 'text-lapis bg-lapis-soft'
                            : 'text-ink-subtle hover:text-ink hover:bg-paper'
                        }`}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={isBookmarked ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenGuide(guide.id)}
                      className="text-left w-full cursor-pointer"
                    >
                      <h2 className="font-serif text-xl font-medium text-ink leading-snug group-hover:text-lapis transition-colors">
                        {guide.title}
                      </h2>
                      <p className="text-sm text-ink-muted leading-relaxed mt-2">
                        {guide.summary}
                      </p>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-hairline">
                    <div className="flex items-center gap-2 text-xs text-ink-subtle">
                      <span>{simpleLevelLabel(guide.level)}</span>
                      {isPremium && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`inline-flex items-center gap-1 font-medium ${
                              isLocked ? 'text-ink' : 'text-lapis'
                            }`}
                          >
                            {isLocked && <Lock className="w-3 h-3" aria-hidden="true" />}
                            Lessy+
                          </span>
                        </>
                      )}
                      {isRead && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-lapis font-medium">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Lu
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenGuide(guide.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-lapis transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {isLocked ? 'Aperçu' : 'Lire'}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
