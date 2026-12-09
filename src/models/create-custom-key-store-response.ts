import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCustomKeyStoreResponse = {
  /** A unique identifier for the new custom key store. */
  customKeyStoreId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomKeyStoreResponseSchema: Schema<CreateCustomKeyStoreResponse> =
  s.object<CreateCustomKeyStoreResponse>(
    {
      customKeyStoreId: s.optional(s.string()),
      _keysMap: {
        customKeyStoreId: "CustomKeyStoreId",
      },
    },
    { additionalProperties: s.json() },
  );
