import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantListEntrySchema, type GrantListEntry } from "./grant-list-entry.js";

export type ListGrantsResponse = {
  /** A list of grants. */
  grants?: GrantListEntry[];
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

export const listGrantsResponseSchema: Schema<ListGrantsResponse> = s.object<ListGrantsResponse>(
  {
    grants: s.optional(s.array(s.lazy(() => grantListEntrySchema))),
    nextMarker: s.optional(s.string()),
    truncated: s.optional(s.boolean()),
    _keysMap: {
      grants: "Grants",
      nextMarker: "NextMarker",
      truncated: "Truncated",
    },
  },
  { additionalProperties: s.json() },
);
