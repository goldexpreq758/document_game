
import type { EnhancementId } from "./types";

export interface EnhancementDefinition {
  id: EnhancementId;
  name: string;
  description: string;
  difficultyWeight: number;
  affectsTime: boolean;
  affectsDocument: boolean;
  affectsInteraction: boolean;
}

export const ENHANCEMENTS: Record<
  EnhancementId,
  EnhancementDefinition
> = {
  babel_tower: {
    id: "babel_tower",
    name: "Babel Tower",
    description: "The document suddenly switches to another language.",
    difficultyWeight: 3,
    affectsTime: false,
    affectsDocument: true,
    affectsInteraction: false
  },

  shakespeare: {
    id: "shakespeare",
    name: "Shakespeare",
    description: "The document uses metaphors, archaic expressions and literary language.",
    difficultyWeight: 4,
    affectsTime: false,
    affectsDocument: true,
    affectsInteraction: false
  },

  rush: {
    id: "rush",
    name: "Rush",
    description: "Available round time is reduced by 50%.",
    difficultyWeight: 4,
    affectsTime: true,
    affectsDocument: false,
    affectsInteraction: false
  },

  prism: {
    id: "prism",
    name: "Prism",
    description: "Different fields require specific ink colors.",
    difficultyWeight: 2,
    affectsTime: false,
    affectsDocument: true,
    affectsInteraction: true
  },

  where_is_it: {
    id: "where_is_it",
    name: "Where Is It?",
    description: "A potentially important section of the document is missing.",
    difficultyWeight: 5,
    affectsTime: false,
    affectsDocument: true,
    affectsInteraction: false
  },

  prank: {
    id: "prank",
    name: "Prank",
    description: "The paper can move away when the player attempts to interact with it.",
    difficultyWeight: 3,
    affectsTime: false,
    affectsDocument: false,
    affectsInteraction: true
  },

  garland: {
    id: "garland",
    name: "Garland",
    description: "Part of the document has been shredded, but its hidden conditions remain relevant.",
    difficultyWeight: 5,
    affectsTime: false,
    affectsDocument: true,
    affectsInteraction: false
  },

  hard_to_read: {
    id: "hard_to_read",
    name: "This Hurts to Read",
    description: "The document contains extensive spelling and grammatical errors.",
    difficultyWeight: 4,
    affectsTime: false,
    affectsDocument: true,
    affectsInteraction: false
  },

  verbal_ziggurat: {
    id: "verbal_ziggurat",
    name: "Verbal Ziggurat",
    description: "Extremely long sentences, complex clauses and excessive bureaucratic language.",
    difficultyWeight: 3,
    affectsTime: false,
    affectsDocument: true,
    affectsInteraction: false
  },

  guesswork: {
    id: "guesswork",
    name: "Guesswork",
    description: "Important conditions are communicated through indirect verbal hints.",
    difficultyWeight: 5,
    affectsTime: false,
    affectsDocument: true,
    affectsInteraction: false
  },

  dragon: {
    id: "dragon",
    name: "Dragon",
    description: "The player must solve arithmetic problems to prevent the threat meter from filling. If it fills completely, the player breathes fire and burns the document.",
    difficultyWeight: 4,
    affectsTime: false,
    affectsDocument: false,
    affectsInteraction: true
  }
};

export const ENHANCEMENT_IDS = Object.keys(
  ENHANCEMENTS
) as EnhancementId[];

export function getEnhancement(
  id: EnhancementId
): EnhancementDefinition {
  return ENHANCEMENTS[id];
}
