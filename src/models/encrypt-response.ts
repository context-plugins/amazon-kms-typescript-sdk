import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionAlgorithmEncryptResponseSchema,
  type EncryptionAlgorithmEncryptResponse,
} from "./encryption-algorithm-encrypt-response.js";

export type EncryptResponse = {
  /**
   * The encrypted plaintext. When you use the HTTP API or the Amazon Web Services CLI, the value is
   * Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  ciphertextBlob?: string;
  /** The Amazon Resource Name (key ARN) of the KMS key that was used to encrypt the plaintext. */
  keyId?: string;
  /** The encryption algorithm that was used to encrypt the plaintext. */
  encryptionAlgorithm?: EncryptionAlgorithmEncryptResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptResponseSchema: Schema<EncryptResponse> = s.object<EncryptResponse>(
  {
    ciphertextBlob: s.optional(s.string()),
    keyId: s.optional(s.string()),
    encryptionAlgorithm: s.optional(s.lazy(() => encryptionAlgorithmEncryptResponseSchema)),
    _keysMap: {
      ciphertextBlob: "CiphertextBlob",
      keyId: "KeyId",
      encryptionAlgorithm: "EncryptionAlgorithm",
    },
  },
  { additionalProperties: s.json() },
);
