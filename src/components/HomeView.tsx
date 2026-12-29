import { ArrowRight, Heart, Lock, Play, Search } from 'lucide-react';
import { DOMAINS, DOMAIN_MAP, HERO_IMAGE } from '../data/domains';
import { ALL_GUIDES, FEATURED_GUIDE_IDS, GUIDE_MAP, getGuidesByDomain } from '../data/guides';
import { VIDEO_LESSONS, getVideosByDomain, type VideoLesson } from '../data/videos';
import { QUIZ_QUESTIONS } from '../data/quiz';
import type { AppView, DomainId } from '../types';
import { SmartImage } from './SmartImage';

interface HomeViewProps {
  readGuides: string[];
  onOpenDomain: (domain: DomainId) => void;
  onOpenGuide: (guideId: string) => void;
  onSelectVideo: (lesson: VideoLesson) => void;
  onNavigate: (view: AppView) => void;
  onQuickSearch: (query: string) => void;
}

const SIMPLE_STEPS = [
  {
    num: '01',
    title: 'Choisissez votre objectif',
    desc: 'Vendre sur les réseaux, créer un produit digital, trouver des clients en freelance ou gérer votre budget : commencez par ce qui vous rapporte aujourd’hui.',
  },
  {
    num: '02',
    title: 'Regardez ou lisez l’essentiel',
    desc: 'Des vidéos courtes avec sous-titres et des fiches illustrées écrites en français simple, faciles à comprendre même si vous débutez.',
  },
  {
    num: '03',
    title: 'Passez à l’action en ligne',
    desc: 'Simulez vos revenus en FCFA ou en €, préparez votre offre et suivez les listes étape par étape pour faire vos premières ventes.',
  },
];

export function HomeView({
  readGuides,
  onOpenDomain,
  onOpenGuide,
  onSelectVideo,
  onNavigate,
  onQuickSearch,
}: HomeViewProps) {
  const featuredGuides = FEATURED_GUIDE_IDS.slice(0, 6)
    .map((id) => GUIDE_MAP[id])
    .filter(Boolean);
  const spotlightVideos = VIDEO_LESSONS.slice(0, 3);

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = String(formData.get('q') ?? '').trim();
    onQuickSearch(query);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      {/* Tier 1: Warm, inviting editorial Hero */}
      <section className="pt-8 pb-12 lg:pt-12 lg:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-lapis">
              Marketing digital &amp; revenus en ligne
            </p>
            <h1 className="font-serif text-[clamp(2.4rem,4.4vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.02em] text-ink [text-wrap:balance]">
              Apprenez à vendre et gagner votre vie en ligne.
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-[52ch]">
              TikTok, Instagram, WhatsApp Business, produits digitaux, freelance, affiliation et pub
              en ligne : tout est expliqué simplement en vidéos courtes, images et guides clairs —
              avec aussi le budget, l’IA et les bases pour avancer.
            </p>
          </div>

          <div className="space-y-5">
            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-xl">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  name="q"
                  placeholder="Chercher un sujet (TikTok, WhatsApp, produit digital, pub, IA…)"
                  className="w-full h-11 pl-10 pr-4 text-sm bg-surface border border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="h-11 px-5 text-sm font-semibold bg-ink text-white rounded-md hover:bg-lapis transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Chercher
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenDomain('marketing')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-lapis text-white rounded-md hover:bg-lapis-hover transition-colors whitespace-nowrap cursor-pointer"
              >
                Découvrir le marketing digital
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectVideo(VIDEO_LESSONS[0])}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink hover:text-lapis transition-colors whitespace-nowrap cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-lapis" aria-hidden="true" />
                Regarder une vidéo (1 min)
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[260px] sm:min-h-[380px] lg:min-h-[450px] rounded-lg overflow-hidden bg-hairline">
            <SmartImage
              src={HERO_IMAGE}
              alt="Table en bois clair baignée de soleil matinal avec un carnet ouvert, une tasse de café et un rameau d’olivier"
              className="w-full h-full object-cover"
              fallbackTitle="Lessy"
              fallbackSubtitle="Marketing digital, vidéos courtes et guides pratiques"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
              <p className="text-sm font-medium leading-snug max-w-sm">
                {ALL_GUIDES.length} guides simples · {VIDEO_LESSONS.length} vidéos courtes · 7 outils pratiques
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tier 2: Short Video Lessons Spotlight */}
      <section className="py-14 border-t border-hairline">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-subtle">
              Vidéos courtes — Marketing digital
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink tracking-tight">
              Apprendre à vendre en ligne en moins de deux minutes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('videos')}
            className="text-sm font-medium text-lapis hover:text-lapis-hover inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            Voir toutes les vidéos
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {spotlightVideos.map((lesson) => {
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
                    <span className="w-12 h-12 rounded-full bg-white/95 text-ink flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                      <Play className="w-5 h-5 ml-0.5 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="absolute bottom-3 left-3.5 text-xs font-semibold text-white tabular-nums">
                    {lesson.durationLabel}
                  </span>
                </button>
                <p className="text-xs text-ink-subtle mb-1">{domain.name}</p>
                <button
                  type="button"
                  onClick={() => onSelectVideo(lesson)}
                  className="text-left cursor-pointer"
                >
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-ink group-hover:text-lapis transition-colors leading-snug">
                    {lesson.title}
                  </h3>
                </button>
                <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                  {lesson.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Tier 3: How Lessy works in 3 effortless steps */}
      <section className="py-12 border-t border-hairline">
        <div className="mb-8 space-y-1.5">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-subtle">
            Par où commencer ?
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink tracking-tight">
            Simple dès la première minute
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SIMPLE_STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-surface border border-hairline rounded-md p-6 space-y-2.5"
            >
              <span className="font-mono text-xs text-lapis font-semibold tabular-nums">
                {step.num}
              </span>
              <h3 className="font-serif text-xl font-medium text-ink">{step.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tier 4: The Nine Disciplines Visual Gallery */}
      <section className="py-14 lg:py-18 border-t border-hairline">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink tracking-tight">
              Marketing digital en priorité, et 8 autres sujets utiles
            </h2>
            <p className="text-sm sm:text-base text-ink-muted max-w-2xl">
              Commencez par le marketing digital et la vente en ligne, puis explorez l’argent, l’IA, le travail, la santé, le style et la beauté.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="text-sm font-medium text-ink-muted hover:text-lapis inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            Tout voir
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {DOMAINS.map((domain) => {
            const count = getGuidesByDomain(domain.id).length;
            const videoCount = getVideosByDomain(domain.id).length;
            const readCount = getGuidesByDomain(domain.id).filter((g) =>
              readGuides.includes(g.id)
            ).length;

            return (
              <article key={domain.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onOpenDomain(domain.id)}
                  className="text-left flex flex-col h-full cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full rounded-md overflow-hidden bg-hairline mb-4">
                    <SmartImage
                      src={domain.image}
                      alt={domain.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={domain.name}
                      fallbackSubtitle={domain.shortDesc}
                    />
                  </div>

                  <div className="flex items-center flex-wrap gap-2 text-xs text-ink-subtle tabular-nums mb-1">
                    <span>{count} guides</span>
                    {videoCount > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>
                          {videoCount} vidéo{videoCount > 1 ? 's' : ''}
                        </span>
                      </>
                    )}
                    {readCount > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-lapis font-medium">
                          {readCount} lu{readCount > 1 ? 's' : ''}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-ink group-hover:text-lapis transition-colors">
                    {domain.name}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed mt-1.5 flex-1">
                    {domain.shortDesc}
                  </p>
                  <p className="text-xs text-ink-subtle mt-3.5 pt-3 border-t border-hairline">
                    {domain.pillars.join(' · ')}
                  </p>
                </button>
              </article>
            );
          })}
        </div>

        {/* Full-width band: Tools & Quiz */}
        <article className="mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-surface border border-hairline rounded-md p-7 sm:p-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs text-ink-subtle tracking-[0.12em] uppercase">
              Outils gratuits
            </p>
            <h3 className="font-serif text-2xl font-medium text-ink leading-snug">
              Calculez vos revenus en ligne et passez à l’action
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Simulez combien gagner avec un produit digital, un service freelance ou une boutique WhatsApp en FCFA ou en €, gérez votre budget, classez vos priorités et testez-vous avec {QUIZ_QUESTIONS.length} questions expliquées.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('tools')}
              className="px-4 py-2.5 text-xs font-semibold bg-ink text-white rounded-md hover:bg-lapis transition-colors whitespace-nowrap cursor-pointer"
            >
              Ouvrir les outils
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="px-4 py-2.5 text-xs font-semibold text-ink border border-hairline-strong rounded-md hover:border-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              Faire le quiz
            </button>
          </div>
        </article>
      </section>

      {/* Tier 5: Recommended visual reading picks */}
      <section className="py-14 border-t border-hairline space-y-8">
        <div className="space-y-2">
          <p className="text-xs tracking-[0.14em] uppercase text-ink-subtle">
            Pour gagner en ligne dès aujourd’hui
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink tracking-tight">
            Les guides essentiels du marketing digital
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGuides.map((guide) => {
            const domain = DOMAIN_MAP[guide.domain];
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => onOpenGuide(guide.id)}
                className="group text-left bg-surface border border-hairline rounded-md overflow-hidden hover:border-hairline-strong transition-colors flex flex-col cursor-pointer"
              >
                <div className="aspect-[16/9] w-full bg-hairline overflow-hidden">
                  <SmartImage
                    src={domain.image}
                    alt={guide.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={domain.name}
                    fallbackSubtitle={guide.title}
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col">
                  <p className="text-xs text-ink-subtle">
                    {domain.name} · {guide.readMinutes} min
                  </p>
                  <h3 className="font-serif text-lg font-medium text-ink group-hover:text-lapis transition-colors leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-ink-muted line-clamp-2 flex-1">
                    {guide.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tier 6: Support & Lessy+ */}
      <section className="py-12 border-t border-hairline grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface border border-hairline rounded-md p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-lapis flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Lessy+
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink">
              Accéder aux 5 guides complets approfondis
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Débloquez nos fiches les plus complètes avec tableaux pratiques et listes d’actions.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors cursor-pointer"
            >
              Découvrir Lessy+
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-surface border border-hairline rounded-md p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-lapis" aria-hidden="true" />
              Soutenir Lessy
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink">
              Aider le projet à grandir
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Votre soutien libre permet d’ajouter plus de vidéos, d’images et de guides gratuits.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md border border-hairline-strong text-ink hover:border-ink transition-colors cursor-pointer"
            >
              Soutenir
              <Heart className="w-3.5 h-3.5 text-lapis" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
