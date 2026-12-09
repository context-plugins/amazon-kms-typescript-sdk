import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encryption algorithm that was used to reencrypt the data. */
export const DestinationEncryptionAlgorithmReEncryptResponse = {
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type DestinationEncryptionAlgorithmReEncryptResponse =
  | (typeof DestinationEncryptionAlgorithmReEncryptResponse)[keyof typeof DestinationEncryptionAlgorithmReEncryptResponse]
  | (string & {});

export const destinationEncryptionAlgorithmReEncryptResponseSchema: EnumSchema<DestinationEncryptionAlgorithmReEncryptResponse> =
  s.enumOf<DestinationEncryptionAlgorithmReEncryptResponse>(DestinationEncryptionAlgorithmReEncryptResponse);
