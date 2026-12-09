import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi = {
  TrentServiceConnectCustomKeyStore: "TrentService.ConnectCustomKeyStore",
} as const;
export type XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi =
  | (typeof XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi)[keyof typeof XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi]
  | (string & {});

export const xAmzTargetAwsKeyManagementServiceCustomKeyStoreApiSchema: EnumSchema<XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi> =
  s.enumOf<XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi>(
    XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi,
  );
