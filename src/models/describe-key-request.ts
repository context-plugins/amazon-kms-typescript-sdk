import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeKeyRequest = {
  /**
   * Describes the specified KMS key. If you specify a predefined Amazon Web Services alias (an
   * Amazon Web Services alias with no key ID), KMS associates the alias with an Amazon Web Services
   * managed key and returns its KeyId and Arn in the response. To specify a KMS key, use its key
   * ID, key ARN, alias name, or alias ARN. When using an alias name, prefix it with "alias/". To
   * specify a KMS key in a different Amazon Web Services account, you must use the key ARN or alias
   * ARN. For example: Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-5
   */
  keyId: string;
  /**
   * A list of grant tokens. Use a grant token when your permission to call this operation comes
   * from a new grant that has not yet achieved eventual consistency. For more information, see
   * Grant token and Using a grant token in the Key Management Service Developer Guide.
   */
  grantTokens?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeKeyRequestSchema: Schema<DescribeKeyRequest> = s.object<DescribeKeyRequest>(
  {
    keyId: s.string(),
    grantTokens: s.optional(s.array(s.string())),
    _keysMap: {
      keyId: "KeyId",
      grantTokens: "GrantTokens",
    },
  },
  { additionalProperties: s.json() },
);
