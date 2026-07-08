import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  QUESTIONS,
  answerSchema,
  type AnswerForm,
} from '@/entities/question';
import { Button } from '@/shared/ui';
import { cn } from '@/shared/lib/cn';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion';
import { useQuiz } from '../model/useQuiz';

export type BirthdayQuizProps = {
  onComplete: (score: number, total: number) => void;
};

export function BirthdayQuiz({ onComplete }: Readonly<BirthdayQuizProps>) {
  const quiz = useQuiz(QUESTIONS);
  const reduceMotion = usePrefersReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AnswerForm>({
    resolver: zodResolver(answerSchema(quiz.current)),
  });

  // Surface completion once the quiz reaches the "done" phase.
  useEffect(() => {
    if (quiz.phase === 'done') onComplete(quiz.score, quiz.total);
  }, [quiz.phase, quiz.score, quiz.total, onComplete]);

  const onSubmit = handleSubmit((data) => quiz.answer(data.choice));

  const handleNext = () => {
    reset({ choice: undefined });
    quiz.next();
  };

  const revealed = quiz.phase === 'revealed';

  // Prefer a note tied to the option the user actually picked; otherwise fall
  // back to the question's generic fun fact.
  const chosenNote =
    quiz.chosenIndex !== null
      ? quiz.current.optionNotes?.[quiz.chosenIndex]
      : undefined;
  const feedback = chosenNote ?? quiz.current.funFact;

  return (
    <div className="flex flex-1 flex-col">
      <p className="mb-2 text-sm font-medium text-blush-300">
        Question {quiz.index + 1} of {quiz.total}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={quiz.current.id}
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
          className="flex flex-1 flex-col"
        >
          <h2 className="mb-5 font-display text-2xl leading-tight text-white">
            {quiz.current.prompt}
          </h2>

          <form onSubmit={onSubmit} className="flex flex-1 flex-col">
            <fieldset
              className="flex flex-col gap-3"
              disabled={revealed}
              aria-describedby={errors.choice ? 'quiz-error' : undefined}
            >
              <legend className="sr-only">{quiz.current.prompt}</legend>
              {quiz.current.options.map((option, i) => {
                const isAnswer = i === quiz.current.correctIndex;
                const isChosen = i === quiz.chosenIndex;
                return (
                  <label
                    key={option}
                    className={cn(
                      'flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-left ring-1 transition-colors',
                      'ring-white/15 hover:bg-white/5',
                      'has-[:checked]:bg-blush-500/15 has-[:checked]:ring-blush-400',
                      revealed && isAnswer && 'bg-emerald-500/20 ring-emerald-400',
                      revealed &&
                        isChosen &&
                        !isAnswer &&
                        'bg-rose-500/20 ring-rose-400',
                    )}
                  >
                    <input
                      type="radio"
                      value={i}
                      {...register('choice')}
                      className="h-5 w-5 accent-blush-500"
                    />
                    <span className="text-white/90">{option}</span>
                  </label>
                );
              })}
            </fieldset>

            {errors.choice && (
              <p id="quiz-error" role="alert" className="mt-3 text-sm text-rose-300">
                {errors.choice.message}
              </p>
            )}

            <div className="mt-auto pt-6">
              {revealed ? (
                <>
                  <p
                    className={cn(
                      'mb-4 rounded-2xl px-4 py-3 text-sm',
                      quiz.isCorrect
                        ? 'bg-emerald-500/15 text-emerald-200'
                        : 'bg-rose-500/15 text-rose-200',
                    )}
                    role="status"
                  >
                    <span className="font-semibold">
                      {quiz.isCorrect ? 'Correct! ' : 'Aww, close! '}
                    </span>
                    {feedback}
                  </p>
                  <Button type="button" fullWidth onClick={handleNext}>
                    {quiz.index + 1 >= quiz.total ? 'See my score' : 'Next question'}
                  </Button>
                </>
              ) : (
                <Button type="submit" fullWidth>
                  Check answer
                </Button>
              )}
            </div>
          </form>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
