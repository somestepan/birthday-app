import type { Question } from "@/entities/question";
import { useCallback, useMemo, useState } from "react";

export type QuizPhase = "answering" | "revealed" | "done";

export type UseQuiz = {
  current: Question;
  index: number;
  total: number;
  score: number;
  phase: QuizPhase;
  /** The option the user picked for the current question (once revealed). */
  chosenIndex: number | null;
  isCorrect: boolean;
  /** Record the answer and reveal feedback. No-op if already revealed. */
  answer: (choice: number) => void;
  /** Advance to the next question, or finish. */
  next: () => void;
};

/**
 * Pure quiz progression + scoring. Kept UI-agnostic so it is trivial to test
 * and so the presentation layer stays focused on rendering.
 */
export function useQuiz(questions: readonly Question[]): UseQuiz {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chosenIndex, setChosenIndex] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const current = questions[index];
  const total = questions.length;

  const phase: QuizPhase = done
    ? "done"
    : chosenIndex === null
      ? "answering"
      : "revealed";

  const isCorrect =
    chosenIndex !== null && chosenIndex === current.correctIndex;

  const answer = useCallback(
    (choice: number) => {
      setChosenIndex((prev) => {
        if (prev !== null) return prev;
        if (choice === current.correctIndex) setScore((s) => s + 1);
        return choice;
      });
    },
    [current.correctIndex],
  );

  const next = useCallback(() => {
    setChosenIndex(null);
    setIndex((i) => {
      if (i + 1 >= total) {
        setDone(true);
        return i;
      }
      return i + 1;
    });
  }, [total]);

  return useMemo(
    () => ({
      current,
      index,
      total,
      score,
      phase,
      chosenIndex,
      isCorrect,
      answer,
      next,
    }),
    [current, index, total, score, phase, chosenIndex, isCorrect, answer, next],
  );
}
