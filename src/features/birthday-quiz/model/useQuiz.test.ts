import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Question } from '@/entities/question';
import { useQuiz } from './useQuiz';

const questions: Question[] = [
  { id: 'q1', prompt: 'A?', options: ['x', 'y'], correctIndex: 1 },
  { id: 'q2', prompt: 'B?', options: ['x', 'y'], correctIndex: 0 },
];

describe('useQuiz', () => {
  it('scores correct answers and reveals feedback', () => {
    const { result } = renderHook(() => useQuiz(questions));

    expect(result.current.phase).toBe('answering');

    act(() => result.current.answer(1));
    expect(result.current.phase).toBe('revealed');
    expect(result.current.isCorrect).toBe(true);
    expect(result.current.score).toBe(1);
  });

  it('ignores a second answer for the same question', () => {
    const { result } = renderHook(() => useQuiz(questions));

    act(() => result.current.answer(1)); // correct
    act(() => result.current.answer(0)); // should be ignored

    expect(result.current.score).toBe(1);
    expect(result.current.chosenIndex).toBe(1);
  });

  it('advances through all questions and finishes', () => {
    const { result } = renderHook(() => useQuiz(questions));

    act(() => result.current.answer(0)); // wrong on q1
    act(() => result.current.next());
    expect(result.current.index).toBe(1);

    act(() => result.current.answer(0)); // correct on q2
    act(() => result.current.next());

    expect(result.current.phase).toBe('done');
    expect(result.current.score).toBe(1);
  });
});
