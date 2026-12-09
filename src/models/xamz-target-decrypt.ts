import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDecrypt = {
  TrentServiceDecrypt: "TrentService.Decrypt",
} as const;
export type XAmzTargetDecrypt = (typeof XAmzTargetDecrypt)[keyof typeof XAmzTargetDecrypt] | (string & {});

export const xAmzTargetDecryptSchema: EnumSchema<XAmzTargetDecrypt> =
  s.enumOf<XAmzTargetDecrypt>(XAmzTargetDecrypt);
