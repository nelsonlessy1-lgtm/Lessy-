import { RefreshCw, WifiOff } from 'lucide-react';
import { useState } from 'react';

interface OnlineRequiredScreenProps {
  onRetry: () => Promise<boolean>;
}

export function OnlineRequiredScreen({ onRetry }: OnlineRequiredScreenProps) {
  const [checking, setChecking] = useState(false);

  const handleRetry = async () => {
    setChecking(true);
    try {
      await onRetry();
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-surface border border-hairline rounded-lg p-8 text-center space-y-5 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-lapis-soft text-lapis flex items-center justify-center mx-auto">
          <WifiOff className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
            Connexion Internet requise
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Pour afficher les fiches, les images, les vidéos et sauvegarder votre progression,
            activez vos données mobiles ou le Wi-Fi puis réessayez.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleRetry()}
          disabled={checking}
          className="inline-flex items-center justify-center gap-2 w-full h-11 px-5 text-sm font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors disabled:opacity-60 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} aria-hidden="true" />
          {checking ? 'Vérification…' : 'Réessayer'}
        </button>
      </div>
    </div>
  );
}
