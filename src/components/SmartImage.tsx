import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#ECEBE6] text-ink-muted p-6 text-center ${className}`}
      >
        <BookOpen className="w-7 h-7 mb-3 text-ink-subtle stroke-[1.5]" aria-hidden="true" />
        {fallbackTitle && (
          <p className="font-serif text-lg text-ink font-medium">{fallbackTitle}</p>
        )}
        {fallbackSubtitle && (
          <p className="text-xs text-ink-muted mt-1 max-w-[22ch]">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
