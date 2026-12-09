import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encryption algorithm that was used to decrypt the ciphertext before it was reencrypted. */
export const SourceEncryptionAlgorithmReEncryptResponse = {
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type SourceEncryptionAlgorithmReEncryptResponse =
  | (typeof SourceEncryptionAlgorithmReEncryptResponse)[keyof typeof SourceEncryptionAlgorithmReEncryptResponse]
  | (string & {});

export const sourceEncryptionAlgorithmReEncryptResponseSchema: EnumSchema<SourceEncryptionAlgorithmReEncryptResponse> =
  s.enumOf<SourceEncryptionAlgorithmReEncryptResponse>(SourceEncryptionAlgorithmReEncryptResponse);
