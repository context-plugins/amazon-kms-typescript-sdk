import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetReEncrypt = {
  TrentServiceReEncrypt: "TrentService.ReEncrypt",
} as const;
export type XAmzTargetReEncrypt =
  | (typeof XAmzTargetReEncrypt)[keyof typeof XAmzTargetReEncrypt]
  | (string & {});

export const xAmzTargetReEncryptSchema: EnumSchema<XAmzTargetReEncrypt> =
  s.enumOf<XAmzTargetReEncrypt>(XAmzTargetReEncrypt);
