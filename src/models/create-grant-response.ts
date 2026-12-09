import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGrantResponse = {
  /**
   * The grant token. Use a grant token when your permission to call this operation comes from a new
   * grant that has not yet achieved eventual consistency. For more information, see Grant token and
   * Using a grant token in the Key Management Service Developer Guide.
   */
  grantToken?: string;
  /**
   * The unique identifier for the grant. You can use the GrantId in a ListGrants, RetireGrant, or
   * RevokeGrant operation.
   */
  grantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGrantResponseSchema: Schema<CreateGrantResponse> = s.object<CreateGrantResponse>(
  {
    grantToken: s.optional(s.string()),
    grantId: s.optional(s.string()),
    _keysMap: {
      grantToken: "GrantToken",
      grantId: "GrantId",
    },
  },
  { additionalProperties: s.json() },
);
