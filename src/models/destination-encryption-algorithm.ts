import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the encryption algorithm that KMS will use to reecrypt the data after it has decrypted
 * it. The default value, SYMMETRIC_DEFAULT, represents the encryption algorithm used for symmetric
 * encryption KMS keys. This parameter is required only when the destination KMS key is an
 * asymmetric KMS key.
 */
export const DestinationEncryptionAlgorithm = {
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type DestinationEncryptionAlgorithm =
  | (typeof DestinationEncryptionAlgorithm)[keyof typeof DestinationEncryptionAlgorithm]
  | (string & {});

export const destinationEncryptionAlgorithmSchema: EnumSchema<DestinationEncryptionAlgorithm> =
  s.enumOf<DestinationEncryptionAlgorithm>(DestinationEncryptionAlgorithm);
