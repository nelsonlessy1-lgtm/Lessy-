import { Download, Share, X } from 'lucide-react';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'inline';
  className?: string;
}

export function PWAInstallButton({ variant = 'header', className = '' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const baseHeaderClasses =
    'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-semibold rounded-md border border-hairline-strong bg-surface text-ink hover:border-lapis hover:text-lapis transition-colors whitespace-nowrap shrink-0 cursor-pointer';
  const baseInlineClasses =
    'inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer';
  const buttonClasses = `${variant === 'header' ? baseHeaderClasses : baseInlineClasses} ${className}`.trim();

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button type="button" onClick={() => void handleClick()} className={buttonClasses}>
        {isIOS && !isInstallable ? (
          <Share className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>{variant === 'header' ? 'Installer' : 'Installer Lessy'}</span>
      </button>

      {showGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-guide-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setShowGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-lg border border-hairline bg-surface p-6 shadow-xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 id="install-guide-title" className="font-serif text-xl font-medium text-ink">
                  {isIOS ? 'Installer sur iPhone / iPad' : 'Installer Lessy'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Fermer les instructions"
                  className="p-1 text-ink-muted hover:text-ink rounded-md cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {isIOS ? (
                <ol className="space-y-2.5 text-sm text-ink-muted list-decimal list-inside leading-relaxed">
                  <li>
                    Appuyez sur le bouton <strong className="text-ink">Partager</strong> dans la barre Safari.
                  </li>
                  <li>
                    Faites défiler et choisissez <strong className="text-ink">Sur l’écran d’accueil</strong>.
                  </li>
                  <li>
                    Validez avec <strong className="text-ink">Ajouter</strong> en haut à droite.
                  </li>
                </ol>
              ) : (
                <div className="space-y-3 text-sm text-ink-muted leading-relaxed">
                  <p className="font-medium text-ink">Sur Android (Chrome)</p>
                  <ol className="space-y-1.5 list-decimal list-inside">
                    <li>
                      Appuyez sur le menu <strong className="text-ink">⋮</strong> en haut à droite.
                    </li>
                    <li>
                      Choisissez <strong className="text-ink">Installer l’application</strong> ou{' '}
                      <strong className="text-ink">Ajouter à l’écran d’accueil</strong>.
                    </li>
                  </ol>
                  <p className="font-medium text-ink pt-2">Sur ordinateur (Chrome / Edge)</p>
                  <ol className="space-y-1.5 list-decimal list-inside">
                    <li>
                      Cliquez sur l’icône d’installation dans la barre d’adresse ou dans le menu du navigateur.
                    </li>
                    <li>
                      Confirmez <strong className="text-ink">Installer</strong> pour ouvrir Lessy comme une application.
                    </li>
                  </ol>
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full rounded-md bg-lapis py-2.5 text-sm font-semibold text-white hover:bg-lapis-hover transition-colors cursor-pointer"
              >
                Compris
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
