import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGenerateDataKeyPair = {
  TrentServiceGenerateDataKeyPair: "TrentService.GenerateDataKeyPair",
} as const;
export type XAmzTargetGenerateDataKeyPair =
  | (typeof XAmzTargetGenerateDataKeyPair)[keyof typeof XAmzTargetGenerateDataKeyPair]
  | (string & {});

export const xAmzTargetGenerateDataKeyPairSchema: EnumSchema<XAmzTargetGenerateDataKeyPair> =
  s.enumOf<XAmzTargetGenerateDataKeyPair>(XAmzTargetGenerateDataKeyPair);
