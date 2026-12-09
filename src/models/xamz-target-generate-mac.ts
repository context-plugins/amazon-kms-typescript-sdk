import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGenerateMac = {
  TrentServiceGenerateMac: "TrentService.GenerateMac",
} as const;
export type XAmzTargetGenerateMac =
  | (typeof XAmzTargetGenerateMac)[keyof typeof XAmzTargetGenerateMac]
  | (string & {});

export const xAmzTargetGenerateMacSchema: EnumSchema<XAmzTargetGenerateMac> =
  s.enumOf<XAmzTargetGenerateMac>(XAmzTargetGenerateMac);
