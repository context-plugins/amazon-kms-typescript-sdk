import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKeyManagementServiceKeyRotationApi = {
  TrentServiceDisableKeyRotation: "TrentService.DisableKeyRotation",
} as const;
export type XAmzTargetAwsKeyManagementServiceKeyRotationApi =
  | (typeof XAmzTargetAwsKeyManagementServiceKeyRotationApi)[keyof typeof XAmzTargetAwsKeyManagementServiceKeyRotationApi]
  | (string & {});

export const xAmzTargetAwsKeyManagementServiceKeyRotationApiSchema: EnumSchema<XAmzTargetAwsKeyManagementServiceKeyRotationApi> =
  s.enumOf<XAmzTargetAwsKeyManagementServiceKeyRotationApi>(XAmzTargetAwsKeyManagementServiceKeyRotationApi);
