import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiRegionKey = {
  /** Displays the key ARN of a primary or replica key of a multi-Region key. */
  arn?: string;
  /** Displays the Amazon Web Services Region of a primary or replica key in a multi-Region key. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiRegionKeySchema: Schema<MultiRegionKey> = s.object<MultiRegionKey>(
  {
    arn: s.optional(s.string()),
    region: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      region: "Region",
    },
  },
  { additionalProperties: s.json() },
);
