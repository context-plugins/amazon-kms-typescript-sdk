import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encryption algorithm that was used to encrypt the plaintext. */
export const EncryptionAlgorithmEncryptResponse = {
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type EncryptionAlgorithmEncryptResponse =
  | (typeof EncryptionAlgorithmEncryptResponse)[keyof typeof EncryptionAlgorithmEncryptResponse]
  | (string & {});

export const encryptionAlgorithmEncryptResponseSchema: EnumSchema<EncryptionAlgorithmEncryptResponse> =
  s.enumOf<EncryptionAlgorithmEncryptResponse>(EncryptionAlgorithmEncryptResponse);
