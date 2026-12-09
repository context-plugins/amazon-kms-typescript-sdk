import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomKeyStoreInvalidStateExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customKeyStoreInvalidStateExceptionErrorSchema: Schema<CustomKeyStoreInvalidStateExceptionError> =
  s.object<CustomKeyStoreInvalidStateExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
