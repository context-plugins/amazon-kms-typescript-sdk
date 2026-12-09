import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  macAlgorithmVerifyMacResponseSchema,
  type MacAlgorithmVerifyMacResponse,
} from "./mac-algorithm-verify-mac-response.js";

export type VerifyMacResponse = {
  /** The HMAC KMS key used in the verification. */
  keyId?: string;
  /**
   * A Boolean value that indicates whether the HMAC was verified. A value of True indicates that
   * the HMAC (Mac) was generated with the specified Message, HMAC KMS key (KeyID) and
   * MacAlgorithm.. If the HMAC is not verified, the VerifyMac operation fails with a
   * KMSInvalidMacException exception. This exception indicates that one or more of the inputs
   * changed since the HMAC was computed.
   */
  macValid?: boolean;
  /** The MAC algorithm used in the verification. */
  macAlgorithm?: MacAlgorithmVerifyMacResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyMacResponseSchema: Schema<VerifyMacResponse> = s.object<VerifyMacResponse>(
  {
    keyId: s.optional(s.string()),
    macValid: s.optional(s.boolean()),
    macAlgorithm: s.optional(s.lazy(() => macAlgorithmVerifyMacResponseSchema)),
    _keysMap: {
      keyId: "KeyId",
      macValid: "MacValid",
      macAlgorithm: "MacAlgorithm",
    },
  },
  { additionalProperties: s.json() },
);
