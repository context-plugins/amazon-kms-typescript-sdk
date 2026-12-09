import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSign = {
  TrentServiceSign: "TrentService.Sign",
} as const;
export type XAmzTargetSign = (typeof XAmzTargetSign)[keyof typeof XAmzTargetSign] | (string & {});

export const xAmzTargetSignSchema: EnumSchema<XAmzTargetSign> = s.enumOf<XAmzTargetSign>(XAmzTargetSign);
