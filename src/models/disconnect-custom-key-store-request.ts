import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisconnectCustomKeyStoreRequest = {
  /**
   * Enter the ID of the custom key store you want to disconnect. To find the ID of a custom key
   * store, use the DescribeCustomKeyStores operation.
   */
  customKeyStoreId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disconnectCustomKeyStoreRequestSchema: Schema<DisconnectCustomKeyStoreRequest> =
  s.object<DisconnectCustomKeyStoreRequest>(
    {
      customKeyStoreId: s.string(),
      _keysMap: {
        customKeyStoreId: "CustomKeyStoreId",
      },
    },
    { additionalProperties: s.json() },
  );
