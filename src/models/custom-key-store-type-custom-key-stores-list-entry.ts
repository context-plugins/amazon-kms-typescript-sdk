import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the type of the custom key store. AWS_CLOUDHSM indicates a custom key store backed by
 * an CloudHSM cluster. EXTERNAL_KEY_STORE indicates a custom key store backed by an external key
 * store proxy and external key manager outside of Amazon Web Services.
 */
export const CustomKeyStoreTypeCustomKeyStoresListEntry = {
  AwsCloudhsm: "AWS_CLOUDHSM",
  ExternalKeyStore: "EXTERNAL_KEY_STORE",
} as const;
export type CustomKeyStoreTypeCustomKeyStoresListEntry =
  | (typeof CustomKeyStoreTypeCustomKeyStoresListEntry)[keyof typeof CustomKeyStoreTypeCustomKeyStoresListEntry]
  | (string & {});

export const customKeyStoreTypeCustomKeyStoresListEntrySchema: EnumSchema<CustomKeyStoreTypeCustomKeyStoresListEntry> =
  s.enumOf<CustomKeyStoreTypeCustomKeyStoresListEntry>(CustomKeyStoreTypeCustomKeyStoresListEntry);
