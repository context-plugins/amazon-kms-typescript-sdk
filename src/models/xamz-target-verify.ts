import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetVerify = {
  TrentServiceVerify: "TrentService.Verify",
} as const;
export type XAmzTargetVerify = (typeof XAmzTargetVerify)[keyof typeof XAmzTargetVerify] | (string & {});

export const xAmzTargetVerifySchema: EnumSchema<XAmzTargetVerify> =
  s.enumOf<XAmzTargetVerify>(XAmzTargetVerify);
