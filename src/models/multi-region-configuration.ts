import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiRegionKeyTypeSchema, type MultiRegionKeyType } from "./multi-region-key-type.js";
import { multiRegionKeySchema, type MultiRegionKey } from "./multi-region-key.js";

export type MultiRegionConfiguration = {
  /** Indicates whether the KMS key is a PRIMARY or REPLICA key. */
  multiRegionKeyType?: MultiRegionKeyType;
  primaryKey?: MultiRegionKey;
  /**
   * displays the key ARNs and Regions of all replica keys. This field includes the current KMS key
   * if it is a replica key.
   */
  replicaKeys?: MultiRegionKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiRegionConfigurationSchema: Schema<MultiRegionConfiguration> =
  s.object<MultiRegionConfiguration>(
    {
      multiRegionKeyType: s.optional(s.lazy(() => multiRegionKeyTypeSchema)),
      primaryKey: s.optional(s.lazy(() => multiRegionKeySchema)),
      replicaKeys: s.optional(s.array(s.lazy(() => multiRegionKeySchema))),
      _keysMap: {
        multiRegionKeyType: "MultiRegionKeyType",
        primaryKey: "PrimaryKey",
        replicaKeys: "ReplicaKeys",
      },
    },
    { additionalProperties: s.json() },
  );
