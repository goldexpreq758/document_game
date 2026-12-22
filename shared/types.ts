
export type GameModeId =
  | "normal"
  | "interesting"
  | "intensive"
  | "impossible";

export type EnhancementId =
  | "babel_tower"
  | "shakespeare"
  | "rush"
  | "prism"
  | "where_is_it"
  | "prank"
  | "garland"
  | "hard_to_read"
  | "verbal_ziggurat"
  | "guesswork"
  | "dragon";

export type LanguageCode =
  | "en" | "zh-CN" | "es" | "hi" | "ar"
  | "fr" | "bn" | "pt" | "ru" | "ur"
  | "id" | "de" | "ja" | "ha" | "pa"
  | "mr" | "te" | "tr" | "vi" | "gu"
  | "ko" | "it" | "th" | "nl" | "pl"
  | "uk" | "ro" | "el" | "cs" | "sv"
  | "hu" | "he" | "fa" | "ms" | "fil"
  | "sw" | "ta" | "yo" | "kn" | "si";

export type DifficultyLevel =
  | "very_easy"
  | "easy"
  | "normal"
  | "medium"
  | "hard"
  | "very_hard"
  | "extreme";

export type SubscriptionPlan = "free" | "premium";

export type InkColor =
  | "blue"
  | "black"
  | "red"
  | "green";

export type DocumentFieldType =
  | "text"
  | "number"
  | "date"
  | "signature"
  | "checkbox"
  | "choice";

export interface DocumentField {
  id: string;
  label: string;
  type: DocumentFieldType;
  required: boolean;
  placeholder?: string;
  allowedInkColors?: InkColor[];
  options?: string[];
}

export interface PublicGameDocument {
  documentId: string;
  title: string;
  category: string;
  language: LanguageCode;
  displayedText: string;
  fields: DocumentField[];
  difficulty: DifficultyLevel;
  visualStyle: "paper" | "illustrated" | "fantasy";
}

export interface GameModeConfig {
  id: GameModeId;
  name: string;
  enhancementsPerRound: number;
  subscription: SubscriptionPlan;
  trialSessions?: number;
}

export interface GameSessionConfig {
  mode: GameModeId;
  defaultRoundDuration: number;
  roundCount: number;
  selectedLanguage: LanguageCode;
}

export interface RoundConfig {
  roundNumber: number;
  durationSeconds: number;
  enhancements: EnhancementId[];
  difficulty: DifficultyLevel;
}

export interface PlayerAction {
  actionId: string;
  sessionId: string;
  roundNumber: number;
  type:
    | "document_opened"
    | "field_inspected"
    | "field_filled"
    | "ink_selected"
    | "signature_placed"
    | "paper_moved"
    | "document_submitted"
    | "arithmetic_solved";
  fieldId?: string;
  value?: string | number | boolean;
  inkColor?: InkColor;
  timestamp: number;
}

export interface Mistake {
  mistakeId: string;
  category:
    | "missing_field"
    | "incorrect_value"
    | "incorrect_ink"
    | "missing_signature"
    | "missed_condition"
    | "time_expired"
    | "document_destroyed"
    | "other";
  description: string;
  relatedFieldId?: string;
  explanation: string;
}

export interface RoundResult {
  roundNumber: number;
  completed: boolean;
  accuracy: number;
  mistakes: Mistake[];
  durationUsedSeconds: number;
  score: number;
}

export interface GameSessionResult {
  sessionId: string;
  mode: GameModeId;
  roundsCompleted: number;
  totalRounds: number;
  totalScore: number;
  overallAccuracy: number;
  totalMistakes: number;
  durationSeconds: number;
  roundResults: RoundResult[];
}

export interface PlayerProfile {
  playerId: string;
  preferredLanguage: LanguageCode;
  subscription: SubscriptionPlan;
  totalGamesPlayed: number;
  totalRoundsPlayed: number;
  averageAccuracy: number;
  averageCompletionTime: number;
  totalMistakes: number;
  languagePerformance: Partial<
    Record<LanguageCode, number>
  >;
  errorCategories: Record<string, number>;
}

export interface DailyChallenge {
  challengeId: string;
  date: string;
  seed: string;
  roundCount: number;
  defaultRoundDuration: number;
  enhancements: EnhancementId[][];
  difficulty: DifficultyLevel[];
}

export interface GameReplay {
  replayId: string;
  sessionId: string;
  actions: PlayerAction[];
  createdAt: number;
}
