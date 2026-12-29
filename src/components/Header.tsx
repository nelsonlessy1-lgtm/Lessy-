import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { AppView } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  activeView: AppView;
  bookmarkCount: number;
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'home', label: 'Accueil' },
  { id: 'videos', label: 'Vidéos' },
  { id: 'library', label: 'Fiches' },
  { id: 'tools', label: 'Outils' },
  { id: 'quiz', label: 'Quiz' },
];

export function Header({ activeView, bookmarkCount, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  const isNavActive = (id: AppView) => {
    if (id === 'library' && activeView === 'reader') return true;
    return activeView === id;
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-serif text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer hover:text-lapis transition-colors"
        >
          Lessy
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-lapis"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Install prompt + 1 primary action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <PWAInstallButton variant="header" />
          <button
            type="button"
            onClick={() => handleNav('bookmarks')}
            className={`px-3 sm:px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'bookmarks'
                ? 'bg-lapis-hover text-white'
                : 'bg-lapis text-white hover:bg-lapis-hover'
            }`}
          >
            <span className="tabular-nums">
              {bookmarkCount > 0 ? `Favoris (${bookmarkCount})` : 'Favoris'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-ink hover:bg-hairline/60 rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <nav
          aria-label="Navigation mobile"
          className="md:hidden border-t border-hairline bg-surface px-5 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  active
                    ? 'bg-lapis-soft text-lapis'
                    : 'text-ink-muted hover:text-ink hover:bg-paper'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('glossary')}
            className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              activeView === 'glossary'
                ? 'bg-lapis-soft text-lapis'
                : 'text-ink-muted hover:text-ink hover:bg-paper'
            }`}
          >
            Dictionnaire (Glossaire)
          </button>
          <button
            type="button"
            onClick={() => handleNav('sheets')}
            className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              activeView === 'sheets'
                ? 'bg-lapis-soft text-lapis'
                : 'text-ink-muted hover:text-ink hover:bg-paper'
            }`}
          >
            Suivi des ventes &amp; Sheets
          </button>
          <button
            type="button"
            onClick={() => handleNav('workspace')}
            className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              activeView === 'workspace'
                ? 'bg-lapis-soft text-lapis'
                : 'text-ink-muted hover:text-ink hover:bg-paper'
            }`}
          >
            Gmail, Forms, Contacts &amp; Meet
          </button>
          <button
            type="button"
            onClick={() => handleNav('support')}
            className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              activeView === 'support'
                ? 'bg-lapis-soft text-lapis'
                : 'text-ink-muted hover:text-ink hover:bg-paper'
            }`}
          >
            Soutenir &amp; Lessy+
          </button>
          <button
            type="button"
            onClick={() => handleNav('playstore')}
            className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              activeView === 'playstore'
                ? 'bg-lapis-soft text-lapis'
                : 'text-ink-muted hover:text-ink hover:bg-paper'
            }`}
          >
            Mobile &amp; Play Store
          </button>
          <div className="pt-2 mt-1 border-t border-hairline px-1">
            <PWAInstallButton variant="inline" className="w-full justify-center" />
          </div>
        </nav>
      )}
    </header>
  );
}
