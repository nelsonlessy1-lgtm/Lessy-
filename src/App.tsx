import { useEffect, useState } from 'react';
import { BookmarksView } from './components/BookmarksView';
import { GlossaryView } from './components/GlossaryView';
import { GuideReader } from './components/GuideReader';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LibraryView } from './components/LibraryView';
import { OnlineRequiredScreen } from './components/OnlineRequiredScreen';
import { PlayStoreView } from './components/PlayStoreView';
import { QuizView } from './components/QuizView';
import { SheetsView } from './components/SheetsView';
import { SupportView } from './components/SupportView';
import { ToolsView } from './components/ToolsView';
import { VideoLessonsView } from './components/VideoLessonsView';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { WorkspaceView } from './components/WorkspaceView';
import { GUIDE_MAP } from './data/guides';
import type { VideoLesson } from './data/videos';
import { useCloudSync } from './hooks/useCloudSync';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import type { AppView, DomainId, GuideLevel, UserProgress } from './types';
import {
  isPremiumGuide,
  resolveMonetizationConfig,
  type MonetizationConfig,
} from './utils/monetization';

const STORAGE_KEY = 'latlas_progress_v1';
const PREMIUM_UNLOCK_KEY = 'latlas_premium_unlocked_v1';
const MONETIZATION_OVERRIDES_KEY = 'latlas_monetization_overrides_v1';

const ENV_MONETIZATION: Partial<MonetizationConfig> = {
  premiumPriceLabel: import.meta.env.VITE_PREMIUM_PRICE_LABEL as string | undefined,
  premiumPaymentUrl: import.meta.env.VITE_PREMIUM_PAYMENT_URL as string | undefined,
  donationUrl: import.meta.env.VITE_DONATION_URL as string | undefined,
  unlockCode: import.meta.env.VITE_PREMIUM_UNLOCK_CODE as string | undefined,
};

const EMPTY_PROGRESS: UserProgress = {
  bookmarks: [],
  readGuides: [],
  checkedItems: {},
  bestQuizScore: null,
};

function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      readGuides: Array.isArray(parsed.readGuides) ? parsed.readGuides : [],
      checkedItems:
        parsed.checkedItems && typeof parsed.checkedItems === 'object'
          ? parsed.checkedItems
          : {},
      bestQuizScore: parsed.bestQuizScore ?? null,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [selectedDomain, setSelectedDomain] = useState<DomainId | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<GuideLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);
  const [previousView, setPreviousView] = useState<AppView>('library');
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [isPremiumUnlocked, setIsPremiumUnlocked] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(PREMIUM_UNLOCK_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [monetizationOverrides, setMonetizationOverrides] = useState<Partial<MonetizationConfig>>(() => {
    try {
      const raw = window.localStorage.getItem(MONETIZATION_OVERRIDES_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw) as Partial<MonetizationConfig>;
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });

  const [activeVideo, setActiveVideo] = useState<VideoLesson | null>(null);
  const { isOnline, checkConnection } = useOnlineStatus();
  const sync = useCloudSync(progress, setProgress);
  const monetizationConfig = resolveMonetizationConfig(ENV_MONETIZATION, monetizationOverrides);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PREMIUM_UNLOCK_KEY, isPremiumUnlocked ? 'true' : 'false');
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [isPremiumUnlocked]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        MONETIZATION_OVERRIDES_KEY,
        JSON.stringify(monetizationOverrides),
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [monetizationOverrides]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    if (view !== 'reader') {
      setActiveGuideId(null);
    }
    scrollTop();
  };

  const handleOpenDomain = (domain: DomainId) => {
    setSelectedDomain(domain);
    setSelectedLevel('all');
    setSearchQuery('');
    setActiveView('library');
    scrollTop();
  };

  const handleQuickSearch = (query: string) => {
    setSelectedDomain('all');
    setSelectedLevel('all');
    setSearchQuery(query);
    setActiveView('library');
    scrollTop();
  };

  const handleOpenGuide = (guideId: string) => {
    if (!GUIDE_MAP[guideId]) return;
    if (activeView !== 'reader') {
      setPreviousView(activeView);
    }
    setActiveGuideId(guideId);
    setActiveView('reader');
    scrollTop();
  };

  const handleToggleBookmark = (guideId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(guideId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== guideId)
          : [guideId, ...prev.bookmarks],
      };
    });
  };

  const handleToggleRead = (guideId: string) => {
    setProgress((prev) => {
      const exists = prev.readGuides.includes(guideId);
      return {
        ...prev,
        readGuides: exists
          ? prev.readGuides.filter((id) => id !== guideId)
          : [...prev.readGuides, guideId],
      };
    });
  };

  const handleToggleCheck = (key: string) => {
    setProgress((prev) => ({
      ...prev,
      checkedItems: {
        ...prev.checkedItems,
        [key]: !prev.checkedItems[key],
      },
    }));
  };

  const handleSaveQuizScore = (score: number, total: number) => {
    setProgress((prev) => {
      if (prev.bestQuizScore && prev.bestQuizScore.score >= score && prev.bestQuizScore.total === total) {
        return prev;
      }
      return {
        ...prev,
        bestQuizScore: {
          score,
          total,
          date: new Date().toLocaleDateString('fr-FR'),
        },
      };
    });
  };

  const handleResetProgress = () => {
    setProgress(EMPTY_PROGRESS);
    sync.pushProgress(EMPTY_PROGRESS);
  };

  const activeGuide = activeGuideId ? GUIDE_MAP[activeGuideId] : null;

  if (!isOnline) {
    return <OnlineRequiredScreen onRetry={checkConnection} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Header
        activeView={activeView}
        bookmarkCount={progress.bookmarks.length}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            readGuides={progress.readGuides}
            onOpenDomain={handleOpenDomain}
            onOpenGuide={handleOpenGuide}
            onSelectVideo={setActiveVideo}
            onNavigate={handleNavigate}
            onQuickSearch={handleQuickSearch}
          />
        )}

        {activeView === 'videos' && (
          <VideoLessonsView
            onSelectVideo={setActiveVideo}
            onOpenGuide={handleOpenGuide}
          />
        )}

        {activeView === 'library' && (
          <LibraryView
            selectedDomain={selectedDomain}
            selectedLevel={selectedLevel}
            searchQuery={searchQuery}
            bookmarks={progress.bookmarks}
            readGuides={progress.readGuides}
            isPremiumUnlocked={isPremiumUnlocked}
            onDomainChange={setSelectedDomain}
            onLevelChange={setSelectedLevel}
            onSearchChange={setSearchQuery}
            onOpenGuide={handleOpenGuide}
            onToggleBookmark={handleToggleBookmark}
            onSelectVideo={setActiveVideo}
          />
        )}

        {activeView === 'reader' && activeGuide && (
          <GuideReader
            guide={activeGuide}
            isBookmarked={progress.bookmarks.includes(activeGuide.id)}
            isRead={progress.readGuides.includes(activeGuide.id)}
            isLocked={isPremiumGuide(activeGuide.id) && !isPremiumUnlocked}
            premiumPriceLabel={monetizationConfig.premiumPriceLabel}
            checkedItems={progress.checkedItems}
            onBack={() => handleNavigate(previousView === 'reader' ? 'library' : previousView)}
            onToggleBookmark={handleToggleBookmark}
            onToggleRead={handleToggleRead}
            onToggleCheck={handleToggleCheck}
            onOpenGuide={handleOpenGuide}
            onOpenSupport={() => handleNavigate('support')}
            onSelectVideo={setActiveVideo}
          />
        )}

        {activeView === 'tools' && (
          <ToolsView
            onOpenSheets={() => handleNavigate('sheets')}
            onOpenWorkspace={() => handleNavigate('workspace')}
          />
        )}

        {activeView === 'sheets' && (
          <SheetsView
            workspaceToken={sync.workspaceToken}
            isAuthBusy={sync.isBusy}
            authError={sync.errorMessage}
            progress={progress}
            onReconnect={sync.connectWorkspace}
            onTokenExpired={sync.clearWorkspaceToken}
          />
        )}

        {activeView === 'workspace' && (
          <WorkspaceView
            workspaceToken={sync.workspaceToken}
            isAuthBusy={sync.isBusy}
            authError={sync.errorMessage}
            onReconnect={sync.connectWorkspace}
            onTokenExpired={sync.clearWorkspaceToken}
            onOpenSheets={() => handleNavigate('sheets')}
          />
        )}

        {activeView === 'glossary' && <GlossaryView />}

        {activeView === 'quiz' && (
          <QuizView
            bestScore={progress.bestQuizScore}
            onSaveScore={handleSaveQuizScore}
          />
        )}

        {activeView === 'bookmarks' && (
          <BookmarksView
            progress={progress}
            sync={sync}
            onOpenGuide={handleOpenGuide}
            onToggleBookmark={handleToggleBookmark}
            onBrowseLibrary={() => handleNavigate('library')}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeView === 'playstore' && <PlayStoreView />}

        {activeView === 'support' && (
          <SupportView
            config={monetizationConfig}
            localOverrides={monetizationOverrides}
            isPremiumUnlocked={isPremiumUnlocked}
            onUnlockPremium={() => setIsPremiumUnlocked(true)}
            onLockPremium={() => setIsPremiumUnlocked(false)}
            onSaveLocalOverrides={setMonetizationOverrides}
            onOpenGuide={handleOpenGuide}
          />
        )}
      </main>

      <footer className="border-t border-hairline mt-16 bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-subtle">
          <p>
            <span className="font-serif text-sm font-semibold text-ink mr-2">Lessy</span>
            <span aria-hidden="true" className="mr-2">·</span>
            Marketing digital &amp; Revenus en ligne · Argent &amp; Budget · Organisation &amp; IA · Travail · Santé · Croissance · Tech · Mode · Beauté
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('videos')}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Vidéos
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('library')}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Fiches
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('tools')}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Outils
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('sheets')}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Suivi des ventes &amp; Sheets
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('workspace')}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Google Workspace
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('glossary')}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Dictionnaire
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('quiz')}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Quiz
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('support')}
              className="text-lapis font-medium hover:text-lapis-hover transition-colors cursor-pointer"
            >
              Soutenir &amp; Lessy+
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('playstore')}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Mobile &amp; Play Store
            </button>
          </div>
        </div>
      </footer>

      {activeVideo && (
        <VideoPlayerModal
          lesson={activeVideo}
          onClose={() => setActiveVideo(null)}
          onOpenGuide={(guideId) => {
            setActiveVideo(null);
            handleOpenGuide(guideId);
          }}
        />
      )}
    </div>
  );
}
