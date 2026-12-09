import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetireGrantRequest = {
  /**
   * Identifies the grant to be retired. You can use a grant token to identify a new grant even
   * before it has achieved eventual consistency. Only the CreateGrant operation returns a grant
   * token. For details, see Grant token and Eventual consistency in the Key Management Service
   * Developer Guide.
   */
  grantToken?: string;
  /**
   * The key ARN KMS key associated with the grant. To find the key ARN, use the ListKeys operation.
   * For example: arn:aws:kms:us-east-2:444455556666:key/1234abcd-12ab-34cd-56ef-1234567890ab
   */
  keyId?: string;
  /**
   * Identifies the grant to retire. To get the grant ID, use CreateGrant, ListGrants, or
   * ListRetirableGrants. Grant ID Example -
   * 0123456789012345678901234567890123456789012345678901234567890123
   */
  grantId?: string;
  /**
   * Checks if your request will succeed. DryRun is an optional parameter. To learn more about how
   * to use this parameter, see Testing your permissions in the Key Management Service Developer
   * Guide.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retireGrantRequestSchema: Schema<RetireGrantRequest> = s.object<RetireGrantRequest>(
  {
    grantToken: s.optional(s.string()),
    keyId: s.optional(s.string()),
    grantId: s.optional(s.string()),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      grantToken: "GrantToken",
      keyId: "KeyId",
      grantId: "GrantId",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
