import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCustomKeyStoreRequest = {
  /**
   * Enter the key store ID of the custom key store that you want to connect. To find the ID of a
   * custom key store, use the DescribeCustomKeyStores operation.
   */
  customKeyStoreId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCustomKeyStoreRequestSchema: Schema<ConnectCustomKeyStoreRequest> =
  s.object<ConnectCustomKeyStoreRequest>(
    {
      customKeyStoreId: s.string(),
      _keysMap: {
        customKeyStoreId: "CustomKeyStoreId",
      },
    },
    { additionalProperties: s.json() },
  );
