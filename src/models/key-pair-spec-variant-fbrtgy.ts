import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of data key pair that was generated. */
export const KeyPairSpecVariantFbrtgy = {
  Rsa2048: "RSA_2048",
  Rsa3072: "RSA_3072",
  Rsa4096: "RSA_4096",
  EccNistP256: "ECC_NIST_P256",
  EccNistP384: "ECC_NIST_P384",
  EccNistP521: "ECC_NIST_P521",
  EccSecgP256K1: "ECC_SECG_P256K1",
  Sm2: "SM2",
  EccNistEdwards25519: "ECC_NIST_EDWARDS25519",
  MlKem512: "ML_KEM_512",
  MlKem768: "ML_KEM_768",
  MlKem1024: "ML_KEM_1024",
} as const;
export type KeyPairSpecVariantFbrtgy =
  | (typeof KeyPairSpecVariantFbrtgy)[keyof typeof KeyPairSpecVariantFbrtgy]
  | (string & {});

export const keyPairSpecVariantFbrtgySchema: EnumSchema<KeyPairSpecVariantFbrtgy> =
  s.enumOf<KeyPairSpecVariantFbrtgy>(KeyPairSpecVariantFbrtgy);
