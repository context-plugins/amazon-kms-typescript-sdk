import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DryRunModifier = {
  IgnoreCiphertext: "IGNORE_CIPHERTEXT",
} as const;
export type DryRunModifier = (typeof DryRunModifier)[keyof typeof DryRunModifier] | (string & {});

export const dryRunModifierSchema: EnumSchema<DryRunModifier> = s.enumOf<DryRunModifier>(DryRunModifier);
