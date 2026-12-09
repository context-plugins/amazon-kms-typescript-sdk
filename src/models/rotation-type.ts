import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies whether the key material rotation was a scheduled automatic rotation or an on-demand
 * rotation. This field is not present for the first key material or an imported key material in
 * PENDING_ROTATION state.
 */
export const RotationType = {
  Automatic: "AUTOMATIC",
  OnDemand: "ON_DEMAND",
} as const;
export type RotationType = (typeof RotationType)[keyof typeof RotationType] | (string & {});

export const rotationTypeSchema: EnumSchema<RotationType> = s.enumOf<RotationType>(RotationType);
