import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines the cryptographic operations for which you can use the KMS key. The default value is
 * ENCRYPT_DECRYPT. This parameter is optional when you are creating a symmetric encryption KMS key;
 * otherwise, it is required. You can't change the KeyUsage value after the KMS key is created. Each
 * KMS key can have only one key usage. This follows key usage best practices according to NIST SP
 * 800-57 Recommendations for Key Management, section 5.2, Key usage. Select only one valid value.
 * For symmetric encryption KMS keys, omit the parameter or specify ENCRYPT_DECRYPT. For HMAC KMS
 * keys (symmetric), spe
 */
export const KeyUsage = {
  SignVerify: "SIGN_VERIFY",
  EncryptDecrypt: "ENCRYPT_DECRYPT",
  GenerateVerifyMac: "GENERATE_VERIFY_MAC",
  KeyAgreement: "KEY_AGREEMENT",
  EncapsulateDecapsulate: "ENCAPSULATE_DECAPSULATE",
} as const;
export type KeyUsage = (typeof KeyUsage)[keyof typeof KeyUsage] | (string & {});

export const keyUsageSchema: EnumSchema<KeyUsage> = s.enumOf<KeyUsage>(KeyUsage);
