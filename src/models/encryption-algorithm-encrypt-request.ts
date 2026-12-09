import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the encryption algorithm that KMS will use to encrypt the plaintext message. The
 * algorithm must be compatible with the KMS key that you specify. This parameter is required only
 * for asymmetric KMS keys. The default value, SYMMETRIC_DEFAULT, is the algorithm used for
 * symmetric encryption KMS keys. If you are using an asymmetric KMS key, we recommend
 * RSAES_OAEP_SHA_256. The SM2PKE algorithm is only available in China Regions.
 */
export const EncryptionAlgorithmEncryptRequest = {
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type EncryptionAlgorithmEncryptRequest =
  | (typeof EncryptionAlgorithmEncryptRequest)[keyof typeof EncryptionAlgorithmEncryptRequest]
  | (string & {});

export const encryptionAlgorithmEncryptRequestSchema: EnumSchema<EncryptionAlgorithmEncryptRequest> =
  s.enumOf<EncryptionAlgorithmEncryptRequest>(EncryptionAlgorithmEncryptRequest);
