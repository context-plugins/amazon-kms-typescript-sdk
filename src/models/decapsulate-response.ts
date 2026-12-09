import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encapsulationAlgorithmSchema, type EncapsulationAlgorithm } from "./encapsulation-algorithm.js";

export type DecapsulateResponse = {
  /** The identifier of the ML-KEM KMS key used to decapsulate the shared secret. */
  keyId?: string;
  /**
   * The plaintext shared secret recovered from the encapsulated form. It is a 32-byte value that
   * matches the shared secret held by the encapsulating party. When you use the HTTP API or the
   * Amazon Web Services CLI, the value is Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  sharedSecret?: string;
  /** The key encapsulation algorithm used to recover the shared secret. */
  encapsulationAlgorithm?: EncapsulationAlgorithm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const decapsulateResponseSchema: Schema<DecapsulateResponse> = s.object<DecapsulateResponse>(
  {
    keyId: s.optional(s.string()),
    sharedSecret: s.optional(s.string()),
    encapsulationAlgorithm: s.optional(s.lazy(() => encapsulationAlgorithmSchema)),
    _keysMap: {
      keyId: "KeyId",
      sharedSecret: "SharedSecret",
      encapsulationAlgorithm: "EncapsulationAlgorithm",
    },
  },
  { additionalProperties: s.json() },
);
