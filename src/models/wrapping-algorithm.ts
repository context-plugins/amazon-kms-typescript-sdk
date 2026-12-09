import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The algorithm you will use with the RSA public key (PublicKey) in the response to protect your
 * key material during import. For more information, see Select a wrapping algorithm in the Key
 * Management Service Developer Guide. For RSA_AES wrapping algorithms, you encrypt your key
 * material with an AES key that you generate, then encrypt your AES key with the RSA public key
 * from KMS. For RSAES wrapping algorithms, you encrypt your key material directly with the RSA
 * public key from KMS. The wrapping algorithms that you can use depend on the type of key material
 * that you are importing. To import an R
 */
export const WrappingAlgorithm = {
  RsaesPkcs1V15: "RSAES_PKCS1_V1_5",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  RsaAesKeyWrapSha1: "RSA_AES_KEY_WRAP_SHA_1",
  RsaAesKeyWrapSha256: "RSA_AES_KEY_WRAP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type WrappingAlgorithm = (typeof WrappingAlgorithm)[keyof typeof WrappingAlgorithm] | (string & {});

export const wrappingAlgorithmSchema: EnumSchema<WrappingAlgorithm> =
  s.enumOf<WrappingAlgorithm>(WrappingAlgorithm);
