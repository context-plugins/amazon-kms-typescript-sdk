import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGenerateDataKeyPairWithoutPlaintext = {
  TrentServiceGenerateDataKeyPairWithoutPlaintext: "TrentService.GenerateDataKeyPairWithoutPlaintext",
} as const;
export type XAmzTargetGenerateDataKeyPairWithoutPlaintext =
  | (typeof XAmzTargetGenerateDataKeyPairWithoutPlaintext)[keyof typeof XAmzTargetGenerateDataKeyPairWithoutPlaintext]
  | (string & {});

export const xAmzTargetGenerateDataKeyPairWithoutPlaintextSchema: EnumSchema<XAmzTargetGenerateDataKeyPairWithoutPlaintext> =
  s.enumOf<XAmzTargetGenerateDataKeyPairWithoutPlaintext>(XAmzTargetGenerateDataKeyPairWithoutPlaintext);
