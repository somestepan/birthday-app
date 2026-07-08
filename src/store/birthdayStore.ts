import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type BirthdayState = {
  /** Highest journey step the user has reached (index into JOURNEY_STEPS). */
  currentStep: number;
  /** Ids of memory cards the user has opened in the gallery. */
  openedMemories: string[];
  /** Number of correct quiz answers. */
  quizScore: number;
  /** Whether the blow-the-candles mini-game is finished. */
  gameCompleted: boolean;
  /** User preference: disable non-essential animations. */
  reduceMotion: boolean;
  /** User preference: background music / sound effects on. Off by default
   *  so nothing autoplays without an explicit opt-in. */
  soundEnabled: boolean;
};

export type BirthdayActions = {
  reachStep: (step: number) => void;
  openMemory: (id: string) => void;
  setQuizScore: (score: number) => void;
  completeGame: () => void;
  toggleReduceMotion: () => void;
  toggleSound: () => void;
  reset: () => void;
};

const initialState: BirthdayState = {
  currentStep: 0,
  openedMemories: [],
  quizScore: 0,
  gameCompleted: false,
  reduceMotion: false,
  soundEnabled: false,
};

export const useBirthdayStore = create<BirthdayState & BirthdayActions>()(
  persist(
    (set) => ({
      ...initialState,

      reachStep: (step) =>
        set((state) => ({ currentStep: Math.max(state.currentStep, step) })),

      openMemory: (id) =>
        set((state) =>
          state.openedMemories.includes(id)
            ? state
            : { openedMemories: [...state.openedMemories, id] },
        ),

      setQuizScore: (score) => set({ quizScore: score }),

      completeGame: () => set({ gameCompleted: true }),

      toggleReduceMotion: () =>
        set((state) => ({ reduceMotion: !state.reduceMotion })),

      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

      reset: () => set(initialState),
    }),
    {
      name: 'birthday-journey',
      // Persist progress + preferences, nothing transient/derived.
      partialize: (state) => ({
        currentStep: state.currentStep,
        openedMemories: state.openedMemories,
        quizScore: state.quizScore,
        gameCompleted: state.gameCompleted,
        reduceMotion: state.reduceMotion,
        soundEnabled: state.soundEnabled,
      }),
    },
  ),
);
