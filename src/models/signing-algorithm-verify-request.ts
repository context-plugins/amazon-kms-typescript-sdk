import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The signing algorithm that was used to sign the message. If you submit a different algorithm, the
 * signature verification fails.
 */
export const SigningAlgorithmVerifyRequest = {
  RsassaPssSha256: "RSASSA_PSS_SHA_256",
  RsassaPssSha384: "RSASSA_PSS_SHA_384",
  RsassaPssSha512: "RSASSA_PSS_SHA_512",
  RsassaPkcs1V15Sha256: "RSASSA_PKCS1_V1_5_SHA_256",
  RsassaPkcs1V15Sha384: "RSASSA_PKCS1_V1_5_SHA_384",
  RsassaPkcs1V15Sha512: "RSASSA_PKCS1_V1_5_SHA_512",
  EcdsaSha256: "ECDSA_SHA_256",
  EcdsaSha384: "ECDSA_SHA_384",
  EcdsaSha512: "ECDSA_SHA_512",
  Sm2Dsa: "SM2DSA",
  MlDsaShake256: "ML_DSA_SHAKE_256",
  Ed25519Sha512: "ED25519_SHA_512",
  Ed25519PhSha512: "ED25519_PH_SHA_512",
} as const;
export type SigningAlgorithmVerifyRequest =
  | (typeof SigningAlgorithmVerifyRequest)[keyof typeof SigningAlgorithmVerifyRequest]
  | (string & {});

export const signingAlgorithmVerifyRequestSchema: EnumSchema<SigningAlgorithmVerifyRequest> =
  s.enumOf<SigningAlgorithmVerifyRequest>(SigningAlgorithmVerifyRequest);
