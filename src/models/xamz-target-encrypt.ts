import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEncrypt = {
  TrentServiceEncrypt: "TrentService.Encrypt",
} as const;
export type XAmzTargetEncrypt = (typeof XAmzTargetEncrypt)[keyof typeof XAmzTargetEncrypt] | (string & {});

export const xAmzTargetEncryptSchema: EnumSchema<XAmzTargetEncrypt> =
  s.enumOf<XAmzTargetEncrypt>(XAmzTargetEncrypt);
