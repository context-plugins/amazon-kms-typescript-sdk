import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKeyManagementServiceGrantApi = {
  TrentServiceCreateGrant: "TrentService.CreateGrant",
} as const;
export type XAmzTargetAwsKeyManagementServiceGrantApi =
  | (typeof XAmzTargetAwsKeyManagementServiceGrantApi)[keyof typeof XAmzTargetAwsKeyManagementServiceGrantApi]
  | (string & {});

export const xAmzTargetAwsKeyManagementServiceGrantApiSchema: EnumSchema<XAmzTargetAwsKeyManagementServiceGrantApi> =
  s.enumOf<XAmzTargetAwsKeyManagementServiceGrantApi>(XAmzTargetAwsKeyManagementServiceGrantApi);
