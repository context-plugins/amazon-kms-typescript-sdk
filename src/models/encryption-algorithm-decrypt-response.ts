import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encryption algorithm that was used to decrypt the ciphertext. */
export const EncryptionAlgorithmDecryptResponse = {
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type EncryptionAlgorithmDecryptResponse =
  | (typeof EncryptionAlgorithmDecryptResponse)[keyof typeof EncryptionAlgorithmDecryptResponse]
  | (string & {});

export const encryptionAlgorithmDecryptResponseSchema: EnumSchema<EncryptionAlgorithmDecryptResponse> =
  s.enumOf<EncryptionAlgorithmDecryptResponse>(EncryptionAlgorithmDecryptResponse);
