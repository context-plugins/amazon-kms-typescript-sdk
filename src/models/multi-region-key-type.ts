import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the KMS key is a PRIMARY or REPLICA key. */
export const MultiRegionKeyType = {
  Primary: "PRIMARY",
  Replica: "REPLICA",
} as const;
export type MultiRegionKeyType = (typeof MultiRegionKeyType)[keyof typeof MultiRegionKeyType] | (string & {});

export const multiRegionKeyTypeSchema: EnumSchema<MultiRegionKeyType> =
  s.enumOf<MultiRegionKeyType>(MultiRegionKeyType);
