import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeCustomKeyStoresRequest = {
  /**
   * Gets only information about the specified custom key store. Enter the key store ID. By default,
   * this operation gets information about all custom key stores in the account and Region. To limit
   * the output to a particular custom key store, provide either the CustomKeyStoreId or
   * CustomKeyStoreName parameter, but not both.
   */
  customKeyStoreId?: string;
  /**
   * Gets only information about the specified custom key store. Enter the friendly name of the
   * custom key store. By default, this operation gets information about all custom key stores in
   * the account and Region. To limit the output to a particular custom key store, provide either
   * the CustomKeyStoreId or CustomKeyStoreName parameter, but not both.
   */
  customKeyStoreName?: string;
  /**
   * Use this parameter to specify the maximum number of items to return. When this value is
   * present, KMS does not return more than the specified number of items, but it might return
   * fewer.
   */
  limit?: number;
  /**
   * Use this parameter in a subsequent request after you receive a response with truncated results.
   * Set it to the value of NextMarker from the truncated response you just received.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCustomKeyStoresRequestSchema: Schema<DescribeCustomKeyStoresRequest> =
  s.object<DescribeCustomKeyStoresRequest>(
    {
      customKeyStoreId: s.optional(s.string()),
      customKeyStoreName: s.optional(s.string()),
      limit: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        customKeyStoreId: "CustomKeyStoreId",
        customKeyStoreName: "CustomKeyStoreName",
        limit: "Limit",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
