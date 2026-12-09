import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetKeyPolicyRequest = {
  /**
   * Gets the key policy for the specified KMS key. Specify the key ID or key ARN of the KMS key.
   * For example: Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab To get the key ID
   * and key ARN for a KMS key, use ListKeys or DescribeKey.
   */
  keyId: string;
  /**
   * Specifies the name of the key policy. If no policy name is specified, the default value is
   * default. The only valid name is default. To get the names of key policies, use ListKeyPolicies.
   */
  policyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyPolicyRequestSchema: Schema<GetKeyPolicyRequest> = s.object<GetKeyPolicyRequest>(
  {
    keyId: s.string(),
    policyName: s.optional(s.string()),
    _keysMap: {
      keyId: "KeyId",
      policyName: "PolicyName",
    },
  },
  { additionalProperties: s.json() },
);
