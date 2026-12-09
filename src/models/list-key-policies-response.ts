import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListKeyPoliciesResponse = {
  /** A list of key policy names. The only valid value is default. */
  policyNames?: string[];
  /**
   * When Truncated is true, this element is present and contains the value to use for the Marker
   * parameter in a subsequent request.
   */
  nextMarker?: string;
  /**
   * A flag that indicates whether there are more items in the list. When this value is true, the
   * list in this response is truncated. To get more items, pass the value of the NextMarker element
   * in this response to the Marker parameter in a subsequent request.
   */
  truncated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listKeyPoliciesResponseSchema: Schema<ListKeyPoliciesResponse> =
  s.object<ListKeyPoliciesResponse>(
    {
      policyNames: s.optional(s.array(s.string())),
      nextMarker: s.optional(s.string()),
      truncated: s.optional(s.boolean()),
      _keysMap: {
        policyNames: "PolicyNames",
        nextMarker: "NextMarker",
        truncated: "Truncated",
      },
    },
    { additionalProperties: s.json() },
  );
