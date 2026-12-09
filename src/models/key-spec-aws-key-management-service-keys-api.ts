import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the type of KMS key to create. The default value, SYMMETRIC_DEFAULT, creates a KMS key
 * with a 256-bit AES-GCM key that is used for encryption and decryption, except in China Regions,
 * where it creates a 128-bit symmetric key that uses SM4 encryption. For a detailed description of
 * all supported key specs, see Key spec reference in the Key Management Service Developer Guide .
 * The KeySpec determines whether the KMS key contains a symmetric key or an asymmetric key pair. It
 * also determines the algorithms that the KMS key supports. You can't change the KeySpec after the
 * KMS key is created.
 */
export const KeySpecAwsKeyManagementServiceKeysApi = {
  Rsa2048: "RSA_2048",
  Rsa3072: "RSA_3072",
  Rsa4096: "RSA_4096",
  EccNistP256: "ECC_NIST_P256",
  EccNistP384: "ECC_NIST_P384",
  EccNistP521: "ECC_NIST_P521",
  EccSecgP256K1: "ECC_SECG_P256K1",
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  Hmac224: "HMAC_224",
  Hmac256: "HMAC_256",
  Hmac384: "HMAC_384",
  Hmac512: "HMAC_512",
  Sm2: "SM2",
  MlDsa44: "ML_DSA_44",
  MlDsa65: "ML_DSA_65",
  MlDsa87: "ML_DSA_87",
  EccNistEdwards25519: "ECC_NIST_EDWARDS25519",
  MlKem512: "ML_KEM_512",
  MlKem768: "ML_KEM_768",
  MlKem1024: "ML_KEM_1024",
} as const;
export type KeySpecAwsKeyManagementServiceKeysApi =
  | (typeof KeySpecAwsKeyManagementServiceKeysApi)[keyof typeof KeySpecAwsKeyManagementServiceKeysApi]
  | (string & {});

export const keySpecAwsKeyManagementServiceKeysApiSchema: EnumSchema<KeySpecAwsKeyManagementServiceKeysApi> =
  s.enumOf<KeySpecAwsKeyManagementServiceKeysApi>(KeySpecAwsKeyManagementServiceKeysApi);
