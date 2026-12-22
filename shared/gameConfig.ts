
import type {
  GameModeConfig,
  GameModeId
} from "./types";

export const GAME_SETTINGS = {
  ROUND_COUNT: 5,

  DURATION: {
    MIN: 20,
    DEFAULT: 30,
    MAX: 60,
    STEP: 5
  },

  RUSH_MULTIPLIER: 0.5,

  TRANSITION_SECONDS: 3,

  DRAGON: {
    QUESTION_INTERVAL_MS: 3000
  },

  DAILY_CHALLENGE: {
    ROUND_COUNT: 5,
    DEFAULT_DURATION: 30,
    ATTEMPTS_PER_DAY: 1
  }
} as const;

export const GAME_MODES: Record<
  GameModeId,
  GameModeConfig
> = {
  normal: {
    id: "normal",
    name: "Normal",
    enhancementsPerRound: 1,
    subscription: "free"
  },

  interesting: {
    id: "interesting",
    name: "Interesting",
    enhancementsPerRound: 2,
    subscription: "free",
    trialSessions: 3
  },

  intensive: {
    id: "intensive",
    name: "Intensive",
    enhancementsPerRound: 3,
    subscription: "premium"
  },

  impossible: {
    id: "impossible",
    name: "Is This Even Playable?",
    enhancementsPerRound: 4,
    subscription: "premium"
  }
};

export const SUBSCRIPTION_PRICES = {
  monthly: {
    amount: 4.99,
    currency: "USD",
    interval: "month"
  },

  yearly: {
    amount: 39.99,
    currency: "USD",
    interval: "year"
  }
} as const;

export function isValidRoundDuration(
  seconds: number
): boolean {
  const { MIN, MAX, STEP } = GAME_SETTINGS.DURATION;

  return (
    Number.isInteger(seconds) &&
    seconds >= MIN &&
    seconds <= MAX &&
    (seconds - MIN) % STEP === 0
  );
}

export function getEffectiveRoundDuration(
  defaultDuration: number,
  hasRush: boolean
): number {
  if (!isValidRoundDuration(defaultDuration)) {
    throw new Error("Invalid round duration");
  }

  return hasRush
    ? defaultDuration * GAME_SETTINGS.RUSH_MULTIPLIER
    : defaultDuration;
}

export function validateEnhancementCount(
  mode: GameModeId,
  count: number
): boolean {
  return (
    GAME_MODES[mode].enhancementsPerRound === count
  );
}
