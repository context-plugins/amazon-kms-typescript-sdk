import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The permitted use of the public key. Valid values for asymmetric key pairs are ENCRYPT_DECRYPT,
 * SIGN_VERIFY, and KEY_AGREEMENT. This information is critical. For example, if a public key with
 * SIGN_VERIFY key usage encrypts data outside of KMS, the ciphertext cannot be decrypted.
 */
export const KeyUsageAwsKeyManagementServiceOperationsApi = {
  SignVerify: "SIGN_VERIFY",
  EncryptDecrypt: "ENCRYPT_DECRYPT",
  GenerateVerifyMac: "GENERATE_VERIFY_MAC",
  KeyAgreement: "KEY_AGREEMENT",
  EncapsulateDecapsulate: "ENCAPSULATE_DECAPSULATE",
} as const;
export type KeyUsageAwsKeyManagementServiceOperationsApi =
  | (typeof KeyUsageAwsKeyManagementServiceOperationsApi)[keyof typeof KeyUsageAwsKeyManagementServiceOperationsApi]
  | (string & {});

export const keyUsageAwsKeyManagementServiceOperationsApiSchema: EnumSchema<KeyUsageAwsKeyManagementServiceOperationsApi> =
  s.enumOf<KeyUsageAwsKeyManagementServiceOperationsApi>(KeyUsageAwsKeyManagementServiceOperationsApi);
