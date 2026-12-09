import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The MAC algorithm that was used to generate the HMAC. */
export const MacAlgorithmGenerateMacResponse = {
  HmacSha224: "HMAC_SHA_224",
  HmacSha256: "HMAC_SHA_256",
  HmacSha384: "HMAC_SHA_384",
  HmacSha512: "HMAC_SHA_512",
} as const;
export type MacAlgorithmGenerateMacResponse =
  | (typeof MacAlgorithmGenerateMacResponse)[keyof typeof MacAlgorithmGenerateMacResponse]
  | (string & {});

export const macAlgorithmGenerateMacResponseSchema: EnumSchema<MacAlgorithmGenerateMacResponse> =
  s.enumOf<MacAlgorithmGenerateMacResponse>(MacAlgorithmGenerateMacResponse);
