import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomKeyStoreInvalidStateException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customKeyStoreInvalidStateExceptionSchema: Schema<CustomKeyStoreInvalidStateException> =
  s.object<CustomKeyStoreInvalidStateException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
