import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Instead, use the KeySpec parameter. The KeySpec and CustomerMasterKeySpec parameters work the
 * same way. Only the names differ. We recommend that you use KeySpec parameter in your code.
 * However, to avoid breaking changes, KMS supports both parameters.
 */
export const CustomerMasterKeySpec = {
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
} as const;
export type CustomerMasterKeySpec =
  | (typeof CustomerMasterKeySpec)[keyof typeof CustomerMasterKeySpec]
  | (string & {});

export const customerMasterKeySpecSchema: EnumSchema<CustomerMasterKeySpec> =
  s.enumOf<CustomerMasterKeySpec>(CustomerMasterKeySpec);
