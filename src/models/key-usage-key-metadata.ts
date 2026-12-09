import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The cryptographic operations for which you can use the KMS key. */
export const KeyUsageKeyMetadata = {
  SignVerify: "SIGN_VERIFY",
  EncryptDecrypt: "ENCRYPT_DECRYPT",
  GenerateVerifyMac: "GENERATE_VERIFY_MAC",
  KeyAgreement: "KEY_AGREEMENT",
  EncapsulateDecapsulate: "ENCAPSULATE_DECAPSULATE",
} as const;
export type KeyUsageKeyMetadata =
  | (typeof KeyUsageKeyMetadata)[keyof typeof KeyUsageKeyMetadata]
  | (string & {});

export const keyUsageKeyMetadataSchema: EnumSchema<KeyUsageKeyMetadata> =
  s.enumOf<KeyUsageKeyMetadata>(KeyUsageKeyMetadata);
