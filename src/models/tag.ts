import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /** The key of the tag. */
  tagKey: string;
  /** The value of the tag. */
  tagValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    tagKey: s.string(),
    tagValue: s.string(),
    _keysMap: {
      tagKey: "TagKey",
      tagValue: "TagValue",
    },
  },
  { additionalProperties: s.json() },
);
