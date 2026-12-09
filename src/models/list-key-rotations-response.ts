import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rotationsListEntrySchema, type RotationsListEntry } from "./rotations-list-entry.js";

export type ListKeyRotationsResponse = {
  /**
   * A list of completed key material rotations. When the optional input parameter
   * IncludeKeyMaterial is specified with a value of ALL_KEY_MATERIAL, this list includes the first
   * key material and any imported key material pending rotation.
   */
  rotations?: RotationsListEntry[];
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

export const listKeyRotationsResponseSchema: Schema<ListKeyRotationsResponse> =
  s.object<ListKeyRotationsResponse>(
    {
      rotations: s.optional(s.array(s.lazy(() => rotationsListEntrySchema))),
      nextMarker: s.optional(s.string()),
      truncated: s.optional(s.boolean()),
      _keysMap: {
        rotations: "Rotations",
        nextMarker: "NextMarker",
        truncated: "Truncated",
      },
    },
    { additionalProperties: s.json() },
  );
