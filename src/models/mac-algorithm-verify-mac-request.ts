import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The MAC algorithm that will be used in the verification. Enter the same MAC algorithm that was
 * used to compute the HMAC. This algorithm must be supported by the HMAC KMS key identified by the
 * KeyId parameter.
 */
export const MacAlgorithmVerifyMacRequest = {
  HmacSha224: "HMAC_SHA_224",
  HmacSha256: "HMAC_SHA_256",
  HmacSha384: "HMAC_SHA_384",
  HmacSha512: "HMAC_SHA_512",
} as const;
export type MacAlgorithmVerifyMacRequest =
  | (typeof MacAlgorithmVerifyMacRequest)[keyof typeof MacAlgorithmVerifyMacRequest]
  | (string & {});

export const macAlgorithmVerifyMacRequestSchema: EnumSchema<MacAlgorithmVerifyMacRequest> =
  s.enumOf<MacAlgorithmVerifyMacRequest>(MacAlgorithmVerifyMacRequest);
