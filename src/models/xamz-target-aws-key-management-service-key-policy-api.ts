import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKeyManagementServiceKeyPolicyApi = {
  TrentServiceGetKeyPolicy: "TrentService.GetKeyPolicy",
} as const;
export type XAmzTargetAwsKeyManagementServiceKeyPolicyApi =
  | (typeof XAmzTargetAwsKeyManagementServiceKeyPolicyApi)[keyof typeof XAmzTargetAwsKeyManagementServiceKeyPolicyApi]
  | (string & {});

export const xAmzTargetAwsKeyManagementServiceKeyPolicyApiSchema: EnumSchema<XAmzTargetAwsKeyManagementServiceKeyPolicyApi> =
  s.enumOf<XAmzTargetAwsKeyManagementServiceKeyPolicyApi>(XAmzTargetAwsKeyManagementServiceKeyPolicyApi);
