import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutKeyPolicyRequest = {
  /**
   * Sets the key policy on the specified KMS key. Specify the key ID or key ARN of the KMS key. For
   * example: Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab To get the key ID
   * and key ARN for a KMS key, use ListKeys or DescribeKey.
   */
  keyId: string;
  /**
   * The name of the key policy. If no policy name is specified, the default value is default. The
   * only valid value is default.
   */
  policyName?: string;
  /**
   * The key policy to attach to the KMS key. The key policy must meet the following criteria: The
   * key policy must allow the calling principal to make a subsequent PutKeyPolicy request on the
   * KMS key. This reduces the risk that the KMS key becomes unmanageable. For more information, see
   * Default key policy in the Key Management Service Developer Guide. (To omit this condition, set
   * BypassPolicyLockoutSafetyCheck to true.) Each statement in the key policy must contain one or
   * more principals. The principals in the key policy must exist and be visible to KMS. When you
   * create a new Amazon Web Services pr
   */
  policy: string;
  /**
   * Skips ("bypasses") the key policy lockout safety check. The default value is false. Setting
   * this value to true increases the risk that the KMS key becomes unmanageable. Do not set this
   * value to true indiscriminately. For more information, see Default key policy in the Key
   * Management Service Developer Guide. Use this parameter only when you intend to prevent the
   * principal that is making the request from making a subsequent PutKeyPolicy request on the KMS
   * key.
   */
  bypassPolicyLockoutSafetyCheck?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putKeyPolicyRequestSchema: Schema<PutKeyPolicyRequest> = s.object<PutKeyPolicyRequest>(
  {
    keyId: s.string(),
    policyName: s.optional(s.string()),
    policy: s.string(),
    bypassPolicyLockoutSafetyCheck: s.optional(s.boolean()),
    _keysMap: {
      keyId: "KeyId",
      policyName: "PolicyName",
      policy: "Policy",
      bypassPolicyLockoutSafetyCheck: "BypassPolicyLockoutSafetyCheck",
    },
  },
  { additionalProperties: s.json() },
);
