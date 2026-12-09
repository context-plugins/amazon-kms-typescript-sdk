import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MacAlgorithmAwsKeyManagementServiceKeysApi = {
  HmacSha224: "HMAC_SHA_224",
  HmacSha256: "HMAC_SHA_256",
  HmacSha384: "HMAC_SHA_384",
  HmacSha512: "HMAC_SHA_512",
} as const;
export type MacAlgorithmAwsKeyManagementServiceKeysApi =
  | (typeof MacAlgorithmAwsKeyManagementServiceKeysApi)[keyof typeof MacAlgorithmAwsKeyManagementServiceKeysApi]
  | (string & {});

export const macAlgorithmAwsKeyManagementServiceKeysApiSchema: EnumSchema<MacAlgorithmAwsKeyManagementServiceKeysApi> =
  s.enumOf<MacAlgorithmAwsKeyManagementServiceKeysApi>(MacAlgorithmAwsKeyManagementServiceKeysApi);
