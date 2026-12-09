import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateKeyDescriptionRequest = {
  /**
   * Updates the description of the specified KMS key. Specify the key ID or key ARN of the KMS key.
   * For example: Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab To get the key ID
   * and key ARN for a KMS key, use ListKeys or DescribeKey.
   */
  keyId: string;
  /**
   * New description for the KMS key. Do not include confidential or sensitive information in this
   * field. This field may be displayed in plaintext in CloudTrail logs and other output.
   */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateKeyDescriptionRequestSchema: Schema<UpdateKeyDescriptionRequest> =
  s.object<UpdateKeyDescriptionRequest>(
    {
      keyId: s.string(),
      description: s.string(),
      _keysMap: {
        keyId: "KeyId",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
