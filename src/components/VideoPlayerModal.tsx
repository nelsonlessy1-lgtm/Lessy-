import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { DOMAIN_MAP } from '../data/domains';
import type { VideoLesson } from '../data/videos';

interface VideoPlayerModalProps {
  lesson: VideoLesson;
  onClose: () => void;
  onOpenGuide: (guideId: string) => void;
}

export function VideoPlayerModal({
  lesson,
  onClose,
  onOpenGuide,
}: VideoPlayerModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const lastTickRef = useRef<number | null>(null);
  const domain = DOMAIN_MAP[lesson.domain];
  const slide = lesson.slides[slideIndex];
  const slideDurationMs = slide.durationSec * 1000;

  const totalDurationMs = useMemo(
    () => lesson.slides.reduce((sum, s) => sum + s.durationSec * 1000, 0),
    [lesson.slides],
  );

  const completedBeforeMs = useMemo(
    () =>
      lesson.slides
        .slice(0, slideIndex)
        .reduce((sum, s) => sum + s.durationSec * 1000, 0),
    [lesson.slides, slideIndex],
  );

  const overallPct = Math.min(100, ((completedBeforeMs + elapsedMs) / totalDurationMs) * 100);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Optional French narration via Web Speech API
  useEffect(() => {
    if (!voiceEnabled || !isPlaying) {
      stopSpeech();
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(`${slide.title}. ${slide.caption}`);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.96;
    window.speechSynthesis.speak(utterance);
    return () => {
      stopSpeech();
    };
  }, [voiceEnabled, isPlaying, slide.title, slide.caption, stopSpeech]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) {
      lastTickRef.current = null;
      return;
    }

    lastTickRef.current = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = lastTickRef.current !== null ? now - lastTickRef.current : 0;
      lastTickRef.current = now;

      setElapsedMs((prev) => {
        const next = prev + delta;
        if (next >= slideDurationMs) {
          if (slideIndex < lesson.slides.length - 1) {
            setSlideIndex((i) => i + 1);
            return 0;
          }
          setIsPlaying(false);
          return slideDurationMs;
        }
        return next;
      });
    }, 100);

    return () => {
      window.clearInterval(timer);
    };
  }, [isPlaying, slideDurationMs, slideIndex, lesson.slides.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === ' ') {
        event.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      stopSpeech();
    };
  }, [onClose, stopSpeech]);

  const handleSelectSlide = (idx: number) => {
    setSlideIndex(idx);
    setElapsedMs(0);
    setIsPlaying(true);
  };

  const handleRestart = () => {
    setSlideIndex(0);
    setElapsedMs(0);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (!isPlaying && slideIndex === lesson.slides.length - 1 && elapsedMs >= slideDurationMs) {
      handleRestart();
      return;
    }
    setIsPlaying((p) => !p);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-surface rounded-lg overflow-hidden shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-hairline">
          <div className="min-w-0">
            <p className="text-xs text-ink-subtle truncate">
              {domain.name} · {lesson.durationLabel}
            </p>
            <h2
              id="video-modal-title"
              className="font-serif text-lg sm:text-xl font-medium text-ink truncate"
            >
              {lesson.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la vidéo"
            className="p-2 text-ink-muted hover:text-ink rounded-md hover:bg-paper transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual animated stage */}
        <div className="relative aspect-[16/9] w-full bg-[#141413] overflow-hidden select-none">
          <img
            key={`${lesson.id}-${slideIndex}`}
            src={slide.image}
            alt={slide.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
              isPlaying ? 'scale-105' : 'scale-100'
            }`}
          />

          {/* Contrast scrim for legible subtitles */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10"
          />

          {/* Big clickable center play/pause when paused */}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Mettre en pause' : 'Lire la vidéo'}
            className="absolute inset-0 flex items-center justify-center cursor-pointer group"
          >
            {!isPlaying && (
              <span className="w-16 h-16 rounded-full bg-white/95 text-ink flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                <Play className="w-7 h-7 ml-0.5 fill-current" />
              </span>
            )}
          </button>

          {/* Readable French subtitle block */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 pointer-events-none">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-white/75 mb-1.5 tabular-nums">
              Étape {slideIndex + 1} sur {lesson.slides.length}
            </p>
            <h3 className="font-serif text-xl sm:text-3xl font-medium text-white leading-snug max-w-2xl">
              {slide.title}
            </h3>
            <p className="text-sm sm:text-lg text-white/95 leading-relaxed mt-2 max-w-2xl">
              {slide.caption}
            </p>
          </div>
        </div>

        {/* Timeline bar */}
        <div className="h-1.5 w-full bg-hairline">
          <div
            className="h-full bg-lapis transition-[width] duration-150 ease-linear"
            style={{ width: `${overallPct}%` }}
          />
        </div>

        {/* Controls & chapter buttons */}
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-ink text-white hover:bg-lapis transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : 'Lire'}
              </button>
              <button
                type="button"
                onClick={() => handleSelectSlide(Math.max(0, slideIndex - 1))}
                disabled={slideIndex === 0}
                aria-label="Étape précédente"
                className="p-2 rounded-md border border-hairline text-ink hover:border-ink disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSelectSlide(Math.min(lesson.slides.length - 1, slideIndex + 1))}
                disabled={slideIndex === lesson.slides.length - 1}
                aria-label="Étape suivante"
                className="p-2 rounded-md border border-hairline text-ink hover:border-ink disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleRestart}
                aria-label="Recommencer"
                className="p-2 rounded-md border border-hairline text-ink hover:border-ink cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setVoiceEnabled((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  voiceEnabled
                    ? 'bg-lapis-soft text-lapis border-lapis/30'
                    : 'bg-paper text-ink-muted border-hairline hover:text-ink'
                }`}
              >
                {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{voiceEnabled ? 'Voix activée' : 'Écouter'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                stopSpeech();
                onOpenGuide(lesson.relatedGuideId);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-lapis hover:text-lapis-hover cursor-pointer whitespace-nowrap"
            >
              Lire la fiche complète
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {lesson.slides.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => handleSelectSlide(idx)}
                className={`text-left px-3 py-2 rounded-md border text-xs transition-colors cursor-pointer ${
                  idx === slideIndex
                    ? 'bg-lapis-soft border-lapis/30 text-lapis font-semibold'
                    : 'bg-paper border-hairline text-ink-muted hover:text-ink'
                }`}
              >
                <span className="tabular-nums mr-1">{idx + 1}.</span>
                <span className="line-clamp-1 inline">{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
