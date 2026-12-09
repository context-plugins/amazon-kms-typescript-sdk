import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KmsInternalException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsInternalExceptionSchema: Schema<KmsInternalException> = s.object<KmsInternalException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
