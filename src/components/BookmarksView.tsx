import { ArrowRight, Bookmark, Check, LogIn, LogOut, Trash2 } from 'lucide-react';
import { DOMAINS, DOMAIN_MAP } from '../data/domains';
import { ALL_GUIDES, GUIDE_MAP, getGuidesByDomain } from '../data/guides';
import type { SyncAuthState } from '../hooks/useCloudSync';
import type { UserProgress } from '../types';

interface BookmarksViewProps {
  progress: UserProgress;
  sync: SyncAuthState;
  onOpenGuide: (guideId: string) => void;
  onToggleBookmark: (guideId: string) => void;
  onBrowseLibrary: () => void;
  onResetProgress: () => void;
}

export function BookmarksView({
  progress,
  sync,
  onOpenGuide,
  onToggleBookmark,
  onBrowseLibrary,
  onResetProgress,
}: BookmarksViewProps) {
  const bookmarkedGuides = progress.bookmarks
    .map((id) => GUIDE_MAP[id])
    .filter(Boolean);

  const readPct = Math.round((progress.readGuides.length / ALL_GUIDES.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-hairline pb-8">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs tracking-[0.14em] uppercase text-ink-subtle">
            Espace personnel
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
            Favoris et progression
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {sync.user
              ? 'Vos fiches enregistrées, checklists cochées et lectures terminées sont synchronisées avec votre compte.'
              : 'Vos fiches enregistrées, checklists cochées et lectures terminées sont conservées sur cet appareil.'}
          </p>
        </div>

        {(progress.bookmarks.length > 0 || progress.readGuides.length > 0) && (
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-subtle hover:text-[#991B1B] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            Réinitialiser ma progression
          </button>
        )}
      </div>

      {/* Account sync */}
      <section className="bg-surface border border-hairline rounded-md p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-xl">
          <h2 className="font-serif text-xl font-medium text-ink">
            {sync.user
              ? sync.user.displayName || sync.user.email || 'Compte connecté'
              : 'Retrouver votre progression partout'}
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            {sync.user
              ? sync.user.email
                ? `Connecté en tant que ${sync.user.email}.`
                : 'Votre progression est enregistrée sur votre compte.'
              : 'Connectez votre compte Google pour sauvegarder vos favoris, vos lectures et vos meilleurs scores sur tous vos appareils.'}
          </p>
          {sync.errorMessage && (
            <p role="alert" className="text-xs text-[#991B1B] pt-1">
              {sync.errorMessage}
            </p>
          )}
        </div>

        <div className="shrink-0">
          {sync.user ? (
            <button
              type="button"
              onClick={() => void sync.signOutUser()}
              disabled={sync.isBusy}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-ink border border-hairline rounded-md hover:border-ink transition-colors whitespace-nowrap disabled:opacity-60 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Déconnexion
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void sync.signIn()}
              disabled={sync.isBusy || !sync.authReady}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-lapis text-white rounded-md hover:bg-lapis-hover transition-colors whitespace-nowrap disabled:opacity-60 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              Se connecter avec Google
            </button>
          )}
        </div>
      </section>

      {/* Progress by discipline */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-2xl font-medium text-ink">
            Avancement global
          </h2>
          <span className="font-mono text-sm text-ink tabular-nums">
            {progress.readGuides.length} / {ALL_GUIDES.length} ({readPct} %)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DOMAINS.map((domain) => {
            const guides = getGuidesByDomain(domain.id);
            const done = guides.filter((g) => progress.readGuides.includes(g.id)).length;
            const pct = guides.length > 0 ? Math.round((done / guides.length) * 100) : 0;

            return (
              <div
                key={domain.id}
                className="bg-surface border border-hairline rounded-md p-4 space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{domain.name}</p>
                  <span className="font-mono text-xs text-ink-subtle tabular-nums">
                    {done}/{guides.length}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-hairline rounded-full overflow-hidden">
                  <div
                    className="h-full bg-lapis transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Saved Bookmarks List */}
      <section className="space-y-5">
        <h2 className="font-serif text-2xl font-medium text-ink">
          Fiches enregistrées ({bookmarkedGuides.length})
        </h2>

        {bookmarkedGuides.length === 0 ? (
          <div className="bg-surface border border-hairline rounded-md py-16 px-6 text-center space-y-4">
            <Bookmark className="w-6 h-6 text-ink-subtle mx-auto stroke-[1.5]" aria-hidden="true" />
            <p className="font-serif text-xl text-ink">Aucun favori pour le moment</p>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              Enregistrez n’importe quelle fiche depuis la bibliothèque pour la retrouver immédiatement ici.
            </p>
            <button
              type="button"
              onClick={onBrowseLibrary}
              className="mt-2 px-4 py-2 text-xs font-semibold bg-ink text-white rounded-md hover:bg-lapis transition-colors cursor-pointer"
            >
              Explorer les fiches
            </button>
          </div>
        ) : (
          <div className="divide-y divide-hairline border-t border-b border-hairline bg-surface rounded-md px-5 sm:px-6 border">
            {bookmarkedGuides.map((guide) => {
              const isRead = progress.readGuides.includes(guide.id);
              return (
                <div
                  key={guide.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <button
                    type="button"
                    onClick={() => onOpenGuide(guide.id)}
                    className="text-left space-y-1 min-w-0 group cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-xs text-ink-subtle">
                      <span className="font-mono tabular-nums">{guide.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{DOMAIN_MAP[guide.domain].name}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{guide.readMinutes} min</span>
                      {isRead && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-lapis font-medium">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Lue
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-medium text-ink group-hover:text-lapis transition-colors">
                      {guide.title}
                    </h3>
                  </button>

                  <div className="flex items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(guide.id)}
                      className="text-xs font-medium text-ink-subtle hover:text-ink cursor-pointer"
                    >
                      Retirer
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenGuide(guide.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-lapis hover:text-lapis-hover cursor-pointer"
                    >
                      Ouvrir
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
