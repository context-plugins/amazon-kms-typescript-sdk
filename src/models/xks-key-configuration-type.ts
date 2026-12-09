import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type XksKeyConfigurationType = {
  /**
   * The ID of the external key in its external key manager. This is the ID that the external key
   * store proxy uses to identify the external key.
   */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xksKeyConfigurationTypeSchema: Schema<XksKeyConfigurationType> =
  s.object<XksKeyConfigurationType>(
    {
      id: s.optional(s.string()),
      _keysMap: {
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
