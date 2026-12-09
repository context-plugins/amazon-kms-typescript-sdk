import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyListEntry = {
  /** Unique identifier of the key. */
  keyId?: string;
  /** ARN of the key. */
  keyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyListEntrySchema: Schema<KeyListEntry> = s.object<KeyListEntry>(
  {
    keyId: s.optional(s.string()),
    keyArn: s.optional(s.string()),
    _keysMap: {
      keyId: "KeyId",
      keyArn: "KeyArn",
    },
  },
  { additionalProperties: s.json() },
);
