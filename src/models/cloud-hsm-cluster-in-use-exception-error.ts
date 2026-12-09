import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudHsmClusterInUseExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudHsmClusterInUseExceptionErrorSchema: Schema<CloudHsmClusterInUseExceptionError> =
  s.object<CloudHsmClusterInUseExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
