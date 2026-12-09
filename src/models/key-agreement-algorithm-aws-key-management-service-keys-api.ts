import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi = {
  Ecdh: "ECDH",
} as const;
export type KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi =
  | (typeof KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi)[keyof typeof KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi]
  | (string & {});

export const keyAgreementAlgorithmAwsKeyManagementServiceKeysApiSchema: EnumSchema<KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi> =
  s.enumOf<KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi>(
    KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi,
  );
