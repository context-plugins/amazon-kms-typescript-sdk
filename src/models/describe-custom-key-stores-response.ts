import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customKeyStoresListEntrySchema,
  type CustomKeyStoresListEntry,
} from "./custom-key-stores-list-entry.js";

export type DescribeCustomKeyStoresResponse = {
  /** Contains metadata about each custom key store. */
  customKeyStores?: CustomKeyStoresListEntry[];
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

export const describeCustomKeyStoresResponseSchema: Schema<DescribeCustomKeyStoresResponse> =
  s.object<DescribeCustomKeyStoresResponse>(
    {
      customKeyStores: s.optional(s.array(s.lazy(() => customKeyStoresListEntrySchema))),
      nextMarker: s.optional(s.string()),
      truncated: s.optional(s.boolean()),
      _keysMap: {
        customKeyStores: "CustomKeyStores",
        nextMarker: "NextMarker",
        truncated: "Truncated",
      },
    },
    { additionalProperties: s.json() },
  );
