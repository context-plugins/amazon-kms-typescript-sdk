import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The MAC algorithm used in the operation. The algorithm must be compatible with the HMAC KMS key
 * that you specify. To find the MAC algorithms that your HMAC KMS key supports, use the DescribeKey
 * operation and see the MacAlgorithms field in the DescribeKey response.
 */
export const MacAlgorithmAwsKeyManagementServiceOperationsApi = {
  HmacSha224: "HMAC_SHA_224",
  HmacSha256: "HMAC_SHA_256",
  HmacSha384: "HMAC_SHA_384",
  HmacSha512: "HMAC_SHA_512",
} as const;
export type MacAlgorithmAwsKeyManagementServiceOperationsApi =
  | (typeof MacAlgorithmAwsKeyManagementServiceOperationsApi)[keyof typeof MacAlgorithmAwsKeyManagementServiceOperationsApi]
  | (string & {});

export const macAlgorithmAwsKeyManagementServiceOperationsApiSchema: EnumSchema<MacAlgorithmAwsKeyManagementServiceOperationsApi> =
  s.enumOf<MacAlgorithmAwsKeyManagementServiceOperationsApi>(
    MacAlgorithmAwsKeyManagementServiceOperationsApi,
  );
