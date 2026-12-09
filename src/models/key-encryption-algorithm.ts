import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The encryption algorithm that KMS should use with the public key for an Amazon Web Services Nitro
 * Enclave or NitroTPM to encrypt plaintext values for the response. The only valid value is
 * RSAES_OAEP_SHA_256.
 */
export const KeyEncryptionAlgorithm = {
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
} as const;
export type KeyEncryptionAlgorithm =
  | (typeof KeyEncryptionAlgorithm)[keyof typeof KeyEncryptionAlgorithm]
  | (string & {});

export const keyEncryptionAlgorithmSchema: EnumSchema<KeyEncryptionAlgorithm> =
  s.enumOf<KeyEncryptionAlgorithm>(KeyEncryptionAlgorithm);
