import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelKeyDeletionRequest = {
  /**
   * Identifies the KMS key whose deletion is being canceled. Specify the key ID or key ARN of the
   * KMS key. For example: Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab To get the key ID
   * and key ARN for a KMS key, use ListKeys or DescribeKey.
   */
  keyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelKeyDeletionRequestSchema: Schema<CancelKeyDeletionRequest> =
  s.object<CancelKeyDeletionRequest>(
    {
      keyId: s.string(),
      _keysMap: {
        keyId: "KeyId",
      },
    },
    { additionalProperties: s.json() },
  );
