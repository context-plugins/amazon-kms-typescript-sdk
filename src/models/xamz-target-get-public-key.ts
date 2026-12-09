import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPublicKey = {
  TrentServiceGetPublicKey: "TrentService.GetPublicKey",
} as const;
export type XAmzTargetGetPublicKey =
  | (typeof XAmzTargetGetPublicKey)[keyof typeof XAmzTargetGetPublicKey]
  | (string & {});

export const xAmzTargetGetPublicKeySchema: EnumSchema<XAmzTargetGetPublicKey> =
  s.enumOf<XAmzTargetGetPublicKey>(XAmzTargetGetPublicKey);
