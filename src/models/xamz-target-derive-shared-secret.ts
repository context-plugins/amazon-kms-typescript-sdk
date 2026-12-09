import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeriveSharedSecret = {
  TrentServiceDeriveSharedSecret: "TrentService.DeriveSharedSecret",
} as const;
export type XAmzTargetDeriveSharedSecret =
  | (typeof XAmzTargetDeriveSharedSecret)[keyof typeof XAmzTargetDeriveSharedSecret]
  | (string & {});

export const xAmzTargetDeriveSharedSecretSchema: EnumSchema<XAmzTargetDeriveSharedSecret> =
  s.enumOf<XAmzTargetDeriveSharedSecret>(XAmzTargetDeriveSharedSecret);
