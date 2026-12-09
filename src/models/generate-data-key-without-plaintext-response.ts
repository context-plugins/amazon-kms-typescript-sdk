import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenerateDataKeyWithoutPlaintextResponse = {
  /**
   * The encrypted data key. When you use the HTTP API or the Amazon Web Services CLI, the value is
   * Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  ciphertextBlob?: string;
  /** The Amazon Resource Name (key ARN) of the KMS key that encrypted the data key. */
  keyId?: string;
  /** The identifier of the key material used to encrypt the data key. */
  keyMaterialId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateDataKeyWithoutPlaintextResponseSchema: Schema<GenerateDataKeyWithoutPlaintextResponse> =
  s.object<GenerateDataKeyWithoutPlaintextResponse>(
    {
      ciphertextBlob: s.optional(s.string()),
      keyId: s.optional(s.string()),
      keyMaterialId: s.optional(s.string()),
      _keysMap: {
        ciphertextBlob: "CiphertextBlob",
        keyId: "KeyId",
        keyMaterialId: "KeyMaterialId",
      },
    },
    { additionalProperties: s.json() },
  );
