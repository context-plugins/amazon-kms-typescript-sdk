import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyMetadataSchema, type KeyMetadata } from "./key-metadata.js";
import { tagSchema, type Tag } from "./tag.js";

export type ReplicateKeyResponse = {
  replicaKeyMetadata?: KeyMetadata;
  /** The key policy of the new replica key. The value is a key policy document in JSON format. */
  replicaPolicy?: string;
  /** The tags on the new replica key. The value is a list of tag key and tag value pairs. */
  replicaTags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicateKeyResponseSchema: Schema<ReplicateKeyResponse> = s.object<ReplicateKeyResponse>(
  {
    replicaKeyMetadata: s.optional(s.lazy(() => keyMetadataSchema)),
    replicaPolicy: s.optional(s.string()),
    replicaTags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      replicaKeyMetadata: "ReplicaKeyMetadata",
      replicaPolicy: "ReplicaPolicy",
      replicaTags: "ReplicaTags",
    },
  },
  { additionalProperties: s.json() },
);
