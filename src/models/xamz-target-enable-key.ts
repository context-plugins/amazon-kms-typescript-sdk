import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableKey = {
  TrentServiceEnableKey: "TrentService.EnableKey",
} as const;
export type XAmzTargetEnableKey =
  | (typeof XAmzTargetEnableKey)[keyof typeof XAmzTargetEnableKey]
  | (string & {});

export const xAmzTargetEnableKeySchema: EnumSchema<XAmzTargetEnableKey> =
  s.enumOf<XAmzTargetEnableKey>(XAmzTargetEnableKey);
