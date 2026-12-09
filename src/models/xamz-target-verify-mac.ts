import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetVerifyMac = {
  TrentServiceVerifyMac: "TrentService.VerifyMac",
} as const;
export type XAmzTargetVerifyMac =
  | (typeof XAmzTargetVerifyMac)[keyof typeof XAmzTargetVerifyMac]
  | (string & {});

export const xAmzTargetVerifyMacSchema: EnumSchema<XAmzTargetVerifyMac> =
  s.enumOf<XAmzTargetVerifyMac>(XAmzTargetVerifyMac);
