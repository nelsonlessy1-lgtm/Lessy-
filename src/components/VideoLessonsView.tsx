import { ArrowRight, Play } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DOMAINS, DOMAIN_MAP } from '../data/domains';
import { VIDEO_LESSONS, type VideoLesson } from '../data/videos';
import type { DomainId } from '../types';
import { SmartImage } from './SmartImage';

interface VideoLessonsViewProps {
  onSelectVideo: (lesson: VideoLesson) => void;
  onOpenGuide: (guideId: string) => void;
}

export function VideoLessonsView({ onSelectVideo, onOpenGuide }: VideoLessonsViewProps) {
  const [selectedDomain, setSelectedDomain] = useState<DomainId | 'all'>('all');

  const visibleLessons = useMemo(() => {
    if (selectedDomain === 'all') return VIDEO_LESSONS;
    return VIDEO_LESSONS.filter((lesson) => lesson.domain === selectedDomain);
  }, [selectedDomain]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-10">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-subtle">
          Comprendre en images · 9 domaines
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
          Vidéos courtes et faciles à suivre
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Chaque domaine a maintenant sa vidéo d’explication de moins de deux minutes, avec de belles
          images, des sous-titres simples et l’option d’écoute vocale.
        </p>
      </div>

      {/* Domain filter tabs */}
      <div
        role="tablist"
        aria-label="Filtrer les vidéos par domaine"
        className="flex flex-wrap items-center gap-1 p-1 bg-hairline/60 rounded-lg pb-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedDomain === 'all'}
          onClick={() => setSelectedDomain('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedDomain === 'all'
              ? 'bg-surface text-ink shadow-sm'
              : 'text-ink-muted hover:text-ink'
          }`}
        >
          Tout ({VIDEO_LESSONS.length})
        </button>
        {DOMAINS.map((domain) => {
          const count = VIDEO_LESSONS.filter((lesson) => lesson.domain === domain.id).length;
          return (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={selectedDomain === domain.id}
              onClick={() => setSelectedDomain(domain.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedDomain === domain.id
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {domain.name} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {visibleLessons.map((lesson) => {
          const domain = DOMAIN_MAP[lesson.domain];
          return (
            <article key={lesson.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectVideo(lesson)}
                className="relative aspect-[16/9] w-full rounded-md overflow-hidden bg-hairline mb-4 cursor-pointer text-left"
              >
                <SmartImage
                  src={lesson.thumbnail}
                  alt={lesson.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  fallbackTitle={lesson.title}
                  fallbackSubtitle={lesson.durationLabel}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-white/95 text-ink flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                  </span>
                </span>
                <span className="absolute bottom-3 left-3.5 text-xs font-semibold text-white tabular-nums">
                  {lesson.durationLabel}
                </span>
              </button>

              <p className="text-xs text-ink-subtle mb-1.5">
                {domain.name}
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{lesson.slides.length} étapes</span>
              </p>

              <button
                type="button"
                onClick={() => onSelectVideo(lesson)}
                className="text-left cursor-pointer"
              >
                <h2 className="font-serif text-xl font-medium text-ink group-hover:text-lapis transition-colors leading-snug">
                  {lesson.title}
                </h2>
              </button>

              <p className="text-sm text-ink-muted leading-relaxed mt-2 flex-1">
                {lesson.description}
              </p>

              <div className="flex items-center justify-between gap-4 mt-4 pt-3 border-t border-hairline">
                <button
                  type="button"
                  onClick={() => onSelectVideo(lesson)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-lapis hover:text-lapis-hover cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  Regarder
                </button>
                <button
                  type="button"
                  onClick={() => onOpenGuide(lesson.relatedGuideId)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
                >
                  Fiche liée
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
