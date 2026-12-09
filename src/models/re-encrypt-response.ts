import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationEncryptionAlgorithmReEncryptResponseSchema,
  type DestinationEncryptionAlgorithmReEncryptResponse,
} from "./destination-encryption-algorithm-re-encrypt-response.js";
import {
  sourceEncryptionAlgorithmReEncryptResponseSchema,
  type SourceEncryptionAlgorithmReEncryptResponse,
} from "./source-encryption-algorithm-re-encrypt-response.js";

export type ReEncryptResponse = {
  /**
   * The reencrypted data. When you use the HTTP API or the Amazon Web Services CLI, the value is
   * Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  ciphertextBlob?: string;
  /** Unique identifier of the KMS key used to originally encrypt the data. */
  sourceKeyId?: string;
  /** The Amazon Resource Name (key ARN) of the KMS key that was used to reencrypt the data. */
  keyId?: string;
  /** The encryption algorithm that was used to decrypt the ciphertext before it was reencrypted. */
  sourceEncryptionAlgorithm?: SourceEncryptionAlgorithmReEncryptResponse;
  /** The encryption algorithm that was used to reencrypt the data. */
  destinationEncryptionAlgorithm?: DestinationEncryptionAlgorithmReEncryptResponse;
  /**
   * The identifier of the key material used to originally encrypt the data. This field is present
   * only when the original encryption used a symmetric encryption KMS key.
   */
  sourceKeyMaterialId?: string;
  /**
   * The identifier of the key material used to reencrypt the data. This field is present only when
   * data is reencrypted using a symmetric encryption KMS key.
   */
  destinationKeyMaterialId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reEncryptResponseSchema: Schema<ReEncryptResponse> = s.object<ReEncryptResponse>(
  {
    ciphertextBlob: s.optional(s.string()),
    sourceKeyId: s.optional(s.string()),
    keyId: s.optional(s.string()),
    sourceEncryptionAlgorithm: s.optional(s.lazy(() => sourceEncryptionAlgorithmReEncryptResponseSchema)),
    destinationEncryptionAlgorithm: s.optional(
      s.lazy(() => destinationEncryptionAlgorithmReEncryptResponseSchema),
    ),
    sourceKeyMaterialId: s.optional(s.string()),
    destinationKeyMaterialId: s.optional(s.string()),
    _keysMap: {
      ciphertextBlob: "CiphertextBlob",
      sourceKeyId: "SourceKeyId",
      keyId: "KeyId",
      sourceEncryptionAlgorithm: "SourceEncryptionAlgorithm",
      destinationEncryptionAlgorithm: "DestinationEncryptionAlgorithm",
      sourceKeyMaterialId: "SourceKeyMaterialId",
      destinationKeyMaterialId: "DestinationKeyMaterialId",
    },
  },
  { additionalProperties: s.json() },
);
