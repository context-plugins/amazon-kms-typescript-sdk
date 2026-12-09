import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableKey = {
  TrentServiceDisableKey: "TrentService.DisableKey",
} as const;
export type XAmzTargetDisableKey =
  | (typeof XAmzTargetDisableKey)[keyof typeof XAmzTargetDisableKey]
  | (string & {});

export const xAmzTargetDisableKeySchema: EnumSchema<XAmzTargetDisableKey> =
  s.enumOf<XAmzTargetDisableKey>(XAmzTargetDisableKey);
