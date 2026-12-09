import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyMetadataSchema, type KeyMetadata } from "./key-metadata.js";

export type CreateKeyResponse = {
  keyMetadata?: KeyMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createKeyResponseSchema: Schema<CreateKeyResponse> = s.object<CreateKeyResponse>(
  {
    keyMetadata: s.optional(s.lazy(() => keyMetadataSchema)),
    _keysMap: {
      keyMetadata: "KeyMetadata",
    },
  },
  { additionalProperties: s.json() },
);
