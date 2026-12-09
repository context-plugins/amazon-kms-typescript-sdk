import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  signingAlgorithmSignResponseSchema,
  type SigningAlgorithmSignResponse,
} from "./signing-algorithm-sign-response.js";

export type SignResponse = {
  /**
   * The Amazon Resource Name (key ARN) of the asymmetric KMS key that was used to sign the message.
   */
  keyId?: string;
  /**
   * The cryptographic signature that was generated for the message. When used with the supported
   * RSA signing algorithms, the encoding of this value is defined by PKCS #1 in RFC 8017. When used
   * with the ECDSA_SHA_256, ECDSA_SHA_384, or ECDSA_SHA_512 signing algorithms, this value is a
   * DER-encoded object as defined by ANSI X9.62–2005 and RFC 3279 Section 2.2.3. This is the most
   * commonly used signature format and is appropriate for most uses. When you use the HTTP API or
   * the Amazon Web Services CLI, the value is Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  signature?: string;
  /** The signing algorithm that was used to sign the message. */
  signingAlgorithm?: SigningAlgorithmSignResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signResponseSchema: Schema<SignResponse> = s.object<SignResponse>(
  {
    keyId: s.optional(s.string()),
    signature: s.optional(s.string()),
    signingAlgorithm: s.optional(s.lazy(() => signingAlgorithmSignResponseSchema)),
    _keysMap: {
      keyId: "KeyId",
      signature: "Signature",
      signingAlgorithm: "SigningAlgorithm",
    },
  },
  { additionalProperties: s.json() },
);
