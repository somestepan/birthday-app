/**
 * Single source of truth for the celebration flow order.
 * Pages and the progress bar both derive from this list, so the journey
 * stays consistent if steps are reordered or renamed.
 */
export const ROUTES = {
  welcome: '/',
  quiz: '/quiz',
  memories: '/memories',
  game: '/game',
  wish: '/wish',
  gift: '/gift',
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

/** Ordered journey steps. The first one (welcome) is the intro, not counted. */
export const JOURNEY_STEPS: readonly RoutePath[] = [
  ROUTES.welcome,
  ROUTES.quiz,
  ROUTES.memories,
  ROUTES.game,
  ROUTES.wish,
  ROUTES.gift,
];

export const TOTAL_STEPS = JOURNEY_STEPS.length;
