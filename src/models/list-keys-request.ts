import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListKeysRequest = {
  /**
   * Use this parameter to specify the maximum number of items to return. When this value is
   * present, KMS does not return more than the specified number of items, but it might return
   * fewer. This value is optional. If you include a value, it must be between 1 and 1000,
   * inclusive. If you do not include a value, it defaults to 100.
   */
  limit?: number;
  /**
   * Use this parameter in a subsequent request after you receive a response with truncated results.
   * Set it to the value of NextMarker from the truncated response you just received.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listKeysRequestSchema: Schema<ListKeysRequest> = s.object<ListKeysRequest>(
  {
    limit: s.optional(s.int()),
    marker: s.optional(s.string()),
    _keysMap: {
      limit: "Limit",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
