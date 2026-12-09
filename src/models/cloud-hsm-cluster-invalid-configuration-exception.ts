import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudHsmClusterInvalidConfigurationException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudHsmClusterInvalidConfigurationExceptionSchema: Schema<CloudHsmClusterInvalidConfigurationException> =
  s.object<CloudHsmClusterInvalidConfigurationException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
