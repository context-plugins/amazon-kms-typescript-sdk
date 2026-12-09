import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKeyManagementServiceKeysApi = {
  TrentServiceCreateKey: "TrentService.CreateKey",
} as const;
export type XAmzTargetAwsKeyManagementServiceKeysApi =
  | (typeof XAmzTargetAwsKeyManagementServiceKeysApi)[keyof typeof XAmzTargetAwsKeyManagementServiceKeysApi]
  | (string & {});

export const xAmzTargetAwsKeyManagementServiceKeysApiSchema: EnumSchema<XAmzTargetAwsKeyManagementServiceKeysApi> =
  s.enumOf<XAmzTargetAwsKeyManagementServiceKeysApi>(XAmzTargetAwsKeyManagementServiceKeysApi);
