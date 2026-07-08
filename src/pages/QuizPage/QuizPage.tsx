import { useCallback, useState } from 'react';
import { BirthdayQuiz } from '@/features/birthday-quiz';
import { Button, Screen } from '@/shared/ui';
import { useJourney } from '@/shared/hooks/useJourney';
import { useBirthdayStore } from '@/store/birthdayStore';

type Result = { score: number; total: number };

export function QuizPage() {
  const { goNext } = useJourney();
  const setQuizScore = useBirthdayStore((s) => s.setQuizScore);
  const [result, setResult] = useState<Result | null>(null);

  const handleComplete = useCallback(
    (score: number, total: number) => {
      setQuizScore(score);
      setResult({ score, total });
    },
    [setQuizScore],
  );

  return (
    <Screen>
      <header className="pb-4">
        <h1 className="font-display text-3xl text-gold-300">A quick quiz</h1>
        <p className="text-sm text-white/70">How well do we know us?</p>
      </header>

      {result ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-5xl">🏆</p>
          <p className="mt-4 font-display text-2xl text-white">
            {result.score} / {result.total}
          </p>
          <p className="mt-2 max-w-xs text-white/75">
            {result.score === result.total
              ? 'A perfect score — of course. You know us by heart.'
              : 'Every answer is a reason I adore you. On we go!'}
          </p>
          <Button className="mt-8" fullWidth onClick={goNext}>
            Continue
          </Button>
        </div>
      ) : (
        <BirthdayQuiz onComplete={handleComplete} />
      )}
    </Screen>
  );
}
