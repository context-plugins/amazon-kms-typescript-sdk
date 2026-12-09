import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListResourceTagsResponse = {
  /**
   * A list of tags. Each tag consists of a tag key and a tag value. Tagging or untagging a KMS key
   * can allow or deny permission to the KMS key. For details, see ABAC for KMS in the Key
   * Management Service Developer Guide.
   */
  tags?: Tag[];
  /**
   * When Truncated is true, this element is present and contains the value to use for the Marker
   * parameter in a subsequent request. Do not assume or infer any information from this value.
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

export const listResourceTagsResponseSchema: Schema<ListResourceTagsResponse> =
  s.object<ListResourceTagsResponse>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      nextMarker: s.optional(s.string()),
      truncated: s.optional(s.boolean()),
      _keysMap: {
        tags: "Tags",
        nextMarker: "NextMarker",
        truncated: "Truncated",
      },
    },
    { additionalProperties: s.json() },
  );
