import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the encryption algorithm that KMS will use to decrypt the ciphertext before it is
 * reencrypted. The default value, SYMMETRIC_DEFAULT, represents the algorithm used for symmetric
 * encryption KMS keys. Specify the same algorithm that was used to encrypt the ciphertext. If you
 * specify a different algorithm, the decrypt attempt fails. This parameter is required only when
 * the ciphertext was encrypted under an asymmetric KMS key.
 */
export const SourceEncryptionAlgorithm = {
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type SourceEncryptionAlgorithm =
  | (typeof SourceEncryptionAlgorithm)[keyof typeof SourceEncryptionAlgorithm]
  | (string & {});

export const sourceEncryptionAlgorithmSchema: EnumSchema<SourceEncryptionAlgorithm> =
  s.enumOf<SourceEncryptionAlgorithm>(SourceEncryptionAlgorithm);
