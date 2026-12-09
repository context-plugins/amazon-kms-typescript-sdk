import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableKeyRotation = {
  TrentServiceEnableKeyRotation: "TrentService.EnableKeyRotation",
} as const;
export type XAmzTargetEnableKeyRotation =
  | (typeof XAmzTargetEnableKeyRotation)[keyof typeof XAmzTargetEnableKeyRotation]
  | (string & {});

export const xAmzTargetEnableKeyRotationSchema: EnumSchema<XAmzTargetEnableKeyRotation> =
  s.enumOf<XAmzTargetEnableKeyRotation>(XAmzTargetEnableKeyRotation);
