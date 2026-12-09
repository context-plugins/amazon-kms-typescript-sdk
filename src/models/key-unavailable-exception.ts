import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyUnavailableException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyUnavailableExceptionSchema: Schema<KeyUnavailableException> =
  s.object<KeyUnavailableException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
