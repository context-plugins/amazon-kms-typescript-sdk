import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi = {
  TrentServiceDecapsulate: "TrentService.Decapsulate",
} as const;
export type XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi =
  | (typeof XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi)[keyof typeof XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi]
  | (string & {});

export const xAmzTargetAwsKeyManagementServiceCryptographicOperationsApiSchema: EnumSchema<XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi> =
  s.enumOf<XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi>(
    XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi,
  );
