import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DOMAINS, DOMAIN_MAP } from '../data/domains';
import { QUIZ_QUESTIONS } from '../data/quiz';
import type { DomainId, UserProgress } from '../types';

interface QuizViewProps {
  bestScore: UserProgress['bestQuizScore'];
  onSaveScore: (score: number, total: number) => void;
}

export function QuizView({ bestScore, onSaveScore }: QuizViewProps) {
  const [scope, setScope] = useState<DomainId | 'all'>('all');
  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    return scope === 'all'
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.domain === scope);
  }, [scope]);

  const currentQuestion = questions[currentIdx];

  const startQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      const finalScore = score;
      if (scope === 'all') {
        onSaveScore(finalScore, questions.length);
      }
      setFinished(true);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleResetToSetup = () => {
    setStarted(false);
    setFinished(false);
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
  };

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <div className="space-y-3 mb-10">
        <p className="text-xs tracking-[0.14em] uppercase text-ink-subtle">
          Auto-évaluation
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
          Quiz de connaissances
        </h1>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          Vérifiez votre compréhension avec des explications détaillées après chaque réponse.
        </p>
      </div>

      {!started && !finished && (
        <div className="bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Choisissez un périmètre
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setScope('all')}
                className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                  scope === 'all'
                    ? 'bg-ink text-white border-ink'
                    : 'bg-paper text-ink-muted border-hairline hover:text-ink'
                }`}
              >
                Complet ({QUIZ_QUESTIONS.length} questions)
              </button>
              {DOMAINS.map((domain) => {
                const count = QUIZ_QUESTIONS.filter((q) => q.domain === domain.id).length;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setScope(domain.id)}
                    className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      scope === domain.id
                        ? 'bg-ink text-white border-ink'
                        : 'bg-paper text-ink-muted border-hairline hover:text-ink'
                    }`}
                  >
                    {domain.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {bestScore && (
            <p className="text-sm text-ink-muted pt-4 border-t border-hairline tabular-nums">
              Meilleur score complet enregistré :{' '}
              <strong className="font-semibold text-ink">
                {bestScore.score} / {bestScore.total}
              </strong>{' '}
              ({bestScore.date})
            </p>
          )}

          <button
            type="button"
            onClick={startQuiz}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-lapis text-white rounded-md hover:bg-lapis-hover transition-colors cursor-pointer"
          >
            Commencer la série
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {started && !finished && currentQuestion && (
        <div className="bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-6">
          {/* Progress header */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-ink-subtle tabular-nums">
              <span>
                Question {currentIdx + 1} sur {questions.length} ·{' '}
                {DOMAIN_MAP[currentQuestion.domain].name}
              </span>
              <span>Score : {score}</span>
            </div>
            <div className="h-1 w-full bg-hairline rounded-full overflow-hidden">
              <div
                className="h-full bg-lapis transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="space-y-2.5">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              const revealed = selectedOption !== null;

              let buttonClass =
                'bg-paper border-hairline text-ink hover:border-ink cursor-pointer';
              if (revealed) {
                if (isCorrect) {
                  buttonClass =
                    'bg-[#ECFDF3] border-[#14532D]/40 text-[#14532D] cursor-default';
                } else if (isSelected) {
                  buttonClass =
                    'bg-[#FEF2F2] border-[#991B1B]/40 text-[#991B1B] cursor-default';
                } else {
                  buttonClass =
                    'bg-paper/60 border-hairline text-ink-subtle cursor-default';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={revealed}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left px-4 py-3.5 text-sm rounded-md border flex items-center justify-between gap-3 transition-colors ${buttonClass}`}
                >
                  <span className="leading-relaxed">{option}</span>
                  {revealed && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  {revealed && isSelected && !isCorrect && (
                    <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="pt-5 border-t border-hairline space-y-4">
              <p className="text-sm text-ink-muted leading-relaxed">
                <strong className="font-semibold text-ink">
                  {selectedOption === currentQuestion.correctIndex
                    ? 'Exact. '
                    : 'Pas tout à fait. '}
                </strong>
                {currentQuestion.explanation}
              </p>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleResetToSetup}
                  className="text-xs font-medium text-ink-subtle hover:text-ink cursor-pointer"
                >
                  Quitter la série
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-ink text-white rounded-md hover:bg-lapis transition-colors cursor-pointer"
                >
                  {currentIdx + 1 >= questions.length ? 'Voir le bilan' : 'Question suivante'}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {finished && (
        <div className="bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-6">
          <p className="text-xs uppercase tracking-[0.12em] text-ink-subtle">
            Série terminée
          </p>
          <p className="font-serif text-4xl font-medium text-ink tabular-nums">
            {score} / {questions.length}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {score / questions.length >= 0.85
              ? 'Excellente maîtrise transversale. Vous maîtrisez les fondamentaux des disciplines testées.'
              : score / questions.length >= 0.6
              ? 'Bonne base solide. Parcourez les quelques fiches complémentaires pour consolider les points restants.'
              : 'Bon point de départ. Les fiches synthétiques vous permettront de progresser très rapidement sur ces notions.'}
          </p>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-hairline">
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold bg-lapis text-white rounded-md hover:bg-lapis-hover transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Recommencer
            </button>
            <button
              type="button"
              onClick={handleResetToSetup}
              className="px-4 py-2.5 text-xs font-semibold text-ink border border-hairline-strong rounded-md hover:border-ink transition-colors cursor-pointer"
            >
              Choisir un autre thème
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
