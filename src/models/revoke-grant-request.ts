import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RevokeGrantRequest = {
  /**
   * A unique identifier for the KMS key associated with the grant. To get the key ID and key ARN
   * for a KMS key, use ListKeys or DescribeKey. Specify the key ID or key ARN of the KMS key. To
   * specify a KMS key in a different Amazon Web Services account, you must use the key ARN. For
   * example: Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab To get the key ID
   * and key ARN for a KMS key, use ListKeys or DescribeKey.
   */
  keyId: string;
  /**
   * Identifies the grant to revoke. To get the grant ID, use CreateGrant, ListGrants, or
   * ListRetirableGrants.
   */
  grantId: string;
  /**
   * Checks if your request will succeed. DryRun is an optional parameter. To learn more about how
   * to use this parameter, see Testing your permissions in the Key Management Service Developer
   * Guide.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokeGrantRequestSchema: Schema<RevokeGrantRequest> = s.object<RevokeGrantRequest>(
  {
    keyId: s.string(),
    grantId: s.string(),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      keyId: "KeyId",
      grantId: "GrantId",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
