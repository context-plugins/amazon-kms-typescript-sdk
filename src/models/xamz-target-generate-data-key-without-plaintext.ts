import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGenerateDataKeyWithoutPlaintext = {
  TrentServiceGenerateDataKeyWithoutPlaintext: "TrentService.GenerateDataKeyWithoutPlaintext",
} as const;
export type XAmzTargetGenerateDataKeyWithoutPlaintext =
  | (typeof XAmzTargetGenerateDataKeyWithoutPlaintext)[keyof typeof XAmzTargetGenerateDataKeyWithoutPlaintext]
  | (string & {});

export const xAmzTargetGenerateDataKeyWithoutPlaintextSchema: EnumSchema<XAmzTargetGenerateDataKeyWithoutPlaintext> =
  s.enumOf<XAmzTargetGenerateDataKeyWithoutPlaintext>(XAmzTargetGenerateDataKeyWithoutPlaintext);
