import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetKeyRotationStatus = {
  TrentServiceGetKeyRotationStatus: "TrentService.GetKeyRotationStatus",
} as const;
export type XAmzTargetGetKeyRotationStatus =
  | (typeof XAmzTargetGetKeyRotationStatus)[keyof typeof XAmzTargetGetKeyRotationStatus]
  | (string & {});

export const xAmzTargetGetKeyRotationStatusSchema: EnumSchema<XAmzTargetGetKeyRotationStatus> =
  s.enumOf<XAmzTargetGetKeyRotationStatus>(XAmzTargetGetKeyRotationStatus);
