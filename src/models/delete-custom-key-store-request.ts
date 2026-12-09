import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCustomKeyStoreRequest = {
  /**
   * Enter the ID of the custom key store you want to delete. To find the ID of a custom key store,
   * use the DescribeCustomKeyStores operation.
   */
  customKeyStoreId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCustomKeyStoreRequestSchema: Schema<DeleteCustomKeyStoreRequest> =
  s.object<DeleteCustomKeyStoreRequest>(
    {
      customKeyStoreId: s.string(),
      _keysMap: {
        customKeyStoreId: "CustomKeyStoreId",
      },
    },
    { additionalProperties: s.json() },
  );
