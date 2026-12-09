import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetKeyLastUsage = {
  TrentServiceGetKeyLastUsage: "TrentService.GetKeyLastUsage",
} as const;
export type XAmzTargetGetKeyLastUsage =
  | (typeof XAmzTargetGetKeyLastUsage)[keyof typeof XAmzTargetGetKeyLastUsage]
  | (string & {});

export const xAmzTargetGetKeyLastUsageSchema: EnumSchema<XAmzTargetGetKeyLastUsage> =
  s.enumOf<XAmzTargetGetKeyLastUsage>(XAmzTargetGetKeyLastUsage);
