import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  signingAlgorithmVerifyResponseSchema,
  type SigningAlgorithmVerifyResponse,
} from "./signing-algorithm-verify-response.js";

export type VerifyResponse = {
  /**
   * The Amazon Resource Name (key ARN) of the asymmetric KMS key that was used to verify the
   * signature.
   */
  keyId?: string;
  /**
   * A Boolean value that indicates whether the signature was verified. A value of True indicates
   * that the Signature was produced by signing the Message with the specified KeyID and
   * SigningAlgorithm. If the signature is not verified, the Verify operation fails with a
   * KMSInvalidSignatureException exception.
   */
  signatureValid?: boolean;
  /** The signing algorithm that was used to verify the signature. */
  signingAlgorithm?: SigningAlgorithmVerifyResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyResponseSchema: Schema<VerifyResponse> = s.object<VerifyResponse>(
  {
    keyId: s.optional(s.string()),
    signatureValid: s.optional(s.boolean()),
    signingAlgorithm: s.optional(s.lazy(() => signingAlgorithmVerifyResponseSchema)),
    _keysMap: {
      keyId: "KeyId",
      signatureValid: "SignatureValid",
      signingAlgorithm: "SigningAlgorithm",
    },
  },
  { additionalProperties: s.json() },
);
