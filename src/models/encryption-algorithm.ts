import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the encryption algorithm that will be used to decrypt the ciphertext. Specify the same
 * algorithm that was used to encrypt the data. If you specify a different algorithm, the Decrypt
 * operation fails. This parameter is required only when the ciphertext was encrypted under an
 * asymmetric KMS key. The default value, SYMMETRIC_DEFAULT, represents the only supported algorithm
 * that is valid for symmetric encryption KMS keys.
 */
export const EncryptionAlgorithm = {
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type EncryptionAlgorithm =
  | (typeof EncryptionAlgorithm)[keyof typeof EncryptionAlgorithm]
  | (string & {});

export const encryptionAlgorithmSchema: EnumSchema<EncryptionAlgorithm> =
  s.enumOf<EncryptionAlgorithm>(EncryptionAlgorithm);
