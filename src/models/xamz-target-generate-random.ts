import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGenerateRandom = {
  TrentServiceGenerateRandom: "TrentService.GenerateRandom",
} as const;
export type XAmzTargetGenerateRandom =
  | (typeof XAmzTargetGenerateRandom)[keyof typeof XAmzTargetGenerateRandom]
  | (string & {});

export const xAmzTargetGenerateRandomSchema: EnumSchema<XAmzTargetGenerateRandom> =
  s.enumOf<XAmzTargetGenerateRandom>(XAmzTargetGenerateRandom);
