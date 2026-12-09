import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRetirableGrantsRequest = {
  /**
   * Use this parameter to specify the maximum number of items to return. When this value is
   * present, KMS does not return more than the specified number of items, but it might return
   * fewer. This value is optional. If you include a value, it must be between 1 and 100, inclusive.
   * If you do not include a value, it defaults to 50.
   */
  limit?: number;
  /**
   * Use this parameter in a subsequent request after you receive a response with truncated results.
   * Set it to the value of NextMarker from the truncated response you just received.
   */
  marker?: string;
  /**
   * The retiring principal for which to list grants. Enter a principal in your Amazon Web Services
   * account. To specify the retiring principal, use the Amazon Resource Name (ARN) of an Amazon Web
   * Services principal. Valid principals include Amazon Web Services accounts, IAM users, IAM
   * roles, federated users, and assumed role users. For help with the ARN syntax for a principal,
   * see IAM ARNs in the Identity and Access Management User Guide . You must specify either
   * RetiringPrincipal or RetiringServicePrincipal, but not both.
   */
  retiringPrincipal?: string;
  /**
   * The retiring service principal for which to list grants. This filter is only usable by callers
   * in a service principal. You must specify either RetiringPrincipal or RetiringServicePrincipal,
   * but not both.
   */
  retiringServicePrincipal?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRetirableGrantsRequestSchema: Schema<ListRetirableGrantsRequest> =
  s.object<ListRetirableGrantsRequest>(
    {
      limit: s.optional(s.int()),
      marker: s.optional(s.string()),
      retiringPrincipal: s.optional(s.string()),
      retiringServicePrincipal: s.optional(s.string()),
      _keysMap: {
        limit: "Limit",
        marker: "Marker",
        retiringPrincipal: "RetiringPrincipal",
        retiringServicePrincipal: "RetiringServicePrincipal",
      },
    },
    { additionalProperties: s.json() },
  );
