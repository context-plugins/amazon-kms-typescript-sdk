import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The MAC algorithm used in the verification. */
export const MacAlgorithmVerifyMacResponse = {
  HmacSha224: "HMAC_SHA_224",
  HmacSha256: "HMAC_SHA_256",
  HmacSha384: "HMAC_SHA_384",
  HmacSha512: "HMAC_SHA_512",
} as const;
export type MacAlgorithmVerifyMacResponse =
  | (typeof MacAlgorithmVerifyMacResponse)[keyof typeof MacAlgorithmVerifyMacResponse]
  | (string & {});

export const macAlgorithmVerifyMacResponseSchema: EnumSchema<MacAlgorithmVerifyMacResponse> =
  s.enumOf<MacAlgorithmVerifyMacResponse>(MacAlgorithmVerifyMacResponse);
