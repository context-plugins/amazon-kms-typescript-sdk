import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncorrectKeyException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incorrectKeyExceptionSchema: Schema<IncorrectKeyException> = s.object<IncorrectKeyException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
