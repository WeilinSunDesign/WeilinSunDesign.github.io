// ─────────────────────────────────────────────────────────────────────────────
// CASE STUDY REGISTRY
//
// Add one entry per "generic" case study page.
// Key = slug (must match the slug in portfolio.config.ts)
// Value = imported content object
//
// Custom .tsx case studies (swiftfood, healthtech, etc.) do NOT go here —
// they have their own route in main.tsx.
// ─────────────────────────────────────────────────────────────────────────────

import type { CaseStudyContent } from "./types";
import foldableRobot from "./foldable-robot";
import cultureMemeMaster from "./culture-meme-master";
import fengShui from "./feng-shui";
import { family, familyZh } from "./family";

export const registryZh: Record<string, CaseStudyContent> = { family: familyZh };

export const registry: Record<string, CaseStudyContent> = {
  family,
  "foldable-robot": foldableRobot,
  cardgame: cultureMemeMaster,
  "feng-shui": fengShui,
};
