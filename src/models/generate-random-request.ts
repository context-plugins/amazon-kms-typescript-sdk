import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipientInfoSchema, type RecipientInfo } from "./recipient-info.js";

export type GenerateRandomRequest = {
  /** The length of the random byte string. This parameter is required. */
  numberOfBytes?: number;
  /**
   * Generates the random byte string in the CloudHSM cluster that is associated with the specified
   * CloudHSM key store. To find the ID of a custom key store, use the DescribeCustomKeyStores
   * operation. External key store IDs are not valid for this parameter. If you specify the ID of an
   * external key store, GenerateRandom throws an UnsupportedOperationException.
   */
  customKeyStoreId?: string;
  recipient?: RecipientInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateRandomRequestSchema: Schema<GenerateRandomRequest> = s.object<GenerateRandomRequest>(
  {
    numberOfBytes: s.optional(s.int()),
    customKeyStoreId: s.optional(s.string()),
    recipient: s.optional(s.lazy(() => recipientInfoSchema)),
    _keysMap: {
      numberOfBytes: "NumberOfBytes",
      customKeyStoreId: "CustomKeyStoreId",
      recipient: "Recipient",
    },
  },
  { additionalProperties: s.json() },
);
