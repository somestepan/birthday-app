import { beforeEach, describe, expect, it } from 'vitest';
import { useBirthdayStore } from './birthdayStore';

const reset = () => useBirthdayStore.getState().reset();

describe('birthdayStore', () => {
  beforeEach(reset);

  it('only advances currentStep forward, never backward', () => {
    const { reachStep } = useBirthdayStore.getState();

    reachStep(3);
    expect(useBirthdayStore.getState().currentStep).toBe(3);

    reachStep(1);
    expect(useBirthdayStore.getState().currentStep).toBe(3);
  });

  it('records opened memories without duplicates', () => {
    const { openMemory } = useBirthdayStore.getState();

    openMemory('a');
    openMemory('a');
    openMemory('b');

    expect(useBirthdayStore.getState().openedMemories).toEqual(['a', 'b']);
  });

  it('keeps sound off by default and toggles it', () => {
    expect(useBirthdayStore.getState().soundEnabled).toBe(false);

    useBirthdayStore.getState().toggleSound();
    expect(useBirthdayStore.getState().soundEnabled).toBe(true);
  });

  it('reset restores the initial state', () => {
    const { setQuizScore, completeGame, reset: resetStore } =
      useBirthdayStore.getState();

    setQuizScore(5);
    completeGame();
    resetStore();

    const state = useBirthdayStore.getState();
    expect(state.quizScore).toBe(0);
    expect(state.gameCompleted).toBe(false);
  });
});
