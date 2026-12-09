import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  macAlgorithmGenerateMacResponseSchema,
  type MacAlgorithmGenerateMacResponse,
} from "./mac-algorithm-generate-mac-response.js";

export type GenerateMacResponse = {
  /**
   * The hash-based message authentication code (HMAC) that was generated for the specified message,
   * HMAC KMS key, and MAC algorithm. This is the standard, raw HMAC defined in RFC 2104.
   */
  mac?: string;
  /** The MAC algorithm that was used to generate the HMAC. */
  macAlgorithm?: MacAlgorithmGenerateMacResponse;
  /** The HMAC KMS key used in the operation. */
  keyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateMacResponseSchema: Schema<GenerateMacResponse> = s.object<GenerateMacResponse>(
  {
    mac: s.optional(s.string()),
    macAlgorithm: s.optional(s.lazy(() => macAlgorithmGenerateMacResponseSchema)),
    keyId: s.optional(s.string()),
    _keysMap: {
      mac: "Mac",
      macAlgorithm: "MacAlgorithm",
      keyId: "KeyId",
    },
  },
  { additionalProperties: s.json() },
);
