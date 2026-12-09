import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the KMS key's key material expires. This value is present only when Origin is
 * EXTERNAL, otherwise this value is omitted.
 */
export const ExpirationModelAwsKeyManagementServiceKeysApi = {
  KeyMaterialExpires: "KEY_MATERIAL_EXPIRES",
  KeyMaterialDoesNotExpire: "KEY_MATERIAL_DOES_NOT_EXPIRE",
} as const;
export type ExpirationModelAwsKeyManagementServiceKeysApi =
  | (typeof ExpirationModelAwsKeyManagementServiceKeysApi)[keyof typeof ExpirationModelAwsKeyManagementServiceKeysApi]
  | (string & {});

export const expirationModelAwsKeyManagementServiceKeysApiSchema: EnumSchema<ExpirationModelAwsKeyManagementServiceKeysApi> =
  s.enumOf<ExpirationModelAwsKeyManagementServiceKeysApi>(ExpirationModelAwsKeyManagementServiceKeysApi);
