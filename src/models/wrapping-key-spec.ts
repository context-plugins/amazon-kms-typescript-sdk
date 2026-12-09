import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of RSA public key to return in the response. You will use this wrapping key with the
 * specified wrapping algorithm to protect your key material during import. Use the longest RSA
 * wrapping key that is practical. You cannot use an RSA_2048 public key to directly wrap an
 * ECC_NIST_P521 private key. Instead, use an RSA_AES wrapping algorithm or choose a longer RSA
 * public key.
 */
export const WrappingKeySpec = {
  Rsa2048: "RSA_2048",
  Rsa3072: "RSA_3072",
  Rsa4096: "RSA_4096",
  Sm2: "SM2",
} as const;
export type WrappingKeySpec = (typeof WrappingKeySpec)[keyof typeof WrappingKeySpec] | (string & {});

export const wrappingKeySpecSchema: EnumSchema<WrappingKeySpec> = s.enumOf<WrappingKeySpec>(WrappingKeySpec);
