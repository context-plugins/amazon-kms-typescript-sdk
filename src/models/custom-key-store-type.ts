import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the type of custom key store. The default value is AWS_CLOUDHSM. For a custom key store
 * backed by an CloudHSM cluster, omit the parameter or enter AWS_CLOUDHSM. For a custom key store
 * backed by an external key manager outside of Amazon Web Services, enter EXTERNAL_KEY_STORE. You
 * cannot change this property after the key store is created.
 */
export const CustomKeyStoreType = {
  AwsCloudhsm: "AWS_CLOUDHSM",
  ExternalKeyStore: "EXTERNAL_KEY_STORE",
} as const;
export type CustomKeyStoreType = (typeof CustomKeyStoreType)[keyof typeof CustomKeyStoreType] | (string & {});

export const customKeyStoreTypeSchema: EnumSchema<CustomKeyStoreType> =
  s.enumOf<CustomKeyStoreType>(CustomKeyStoreType);
