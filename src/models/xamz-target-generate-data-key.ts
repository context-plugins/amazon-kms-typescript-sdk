import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGenerateDataKey = {
  TrentServiceGenerateDataKey: "TrentService.GenerateDataKey",
} as const;
export type XAmzTargetGenerateDataKey =
  | (typeof XAmzTargetGenerateDataKey)[keyof typeof XAmzTargetGenerateDataKey]
  | (string & {});

export const xAmzTargetGenerateDataKeySchema: EnumSchema<XAmzTargetGenerateDataKey> =
  s.enumOf<XAmzTargetGenerateDataKey>(XAmzTargetGenerateDataKey);
