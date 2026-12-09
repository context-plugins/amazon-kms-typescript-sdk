import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines the type of data key pair that is generated. The KMS rule that restricts the use of
 * asymmetric RSA and SM2 KMS keys to encrypt and decrypt or to sign and verify (but not both), the
 * rule that permits you to use ECC KMS keys only to sign and verify, and the rule that permits you
 * to use ML-DSA key pairs to sign and verify only are not effective on data key pairs, which are
 * used outside of KMS. The SM2 key spec is only available in China Regions. The ML-KEM key specs
 * are not available in China Regions.
 */
export const KeyPairSpec = {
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
export type KeyPairSpec = (typeof KeyPairSpec)[keyof typeof KeyPairSpec] | (string & {});

export const keyPairSpecSchema: EnumSchema<KeyPairSpec> = s.enumOf<KeyPairSpec>(KeyPairSpec);
