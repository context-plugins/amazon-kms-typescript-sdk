import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source of the key material for the specified KMS key. When this value is AWS_KMS, KMS created
 * the key material. When this value is EXTERNAL, the key material was imported or the KMS key
 * doesn't have any key material. The only valid values for DeriveSharedSecret are AWS_KMS and
 * EXTERNAL. DeriveSharedSecret does not support KMS keys with a KeyOrigin value of AWS_CLOUDHSM or
 * EXTERNAL_KEY_STORE.
 */
export const KeyOrigin = {
  AwsKms: "AWS_KMS",
  External: "EXTERNAL",
  AwsCloudhsm: "AWS_CLOUDHSM",
  ExternalKeyStore: "EXTERNAL_KEY_STORE",
} as const;
export type KeyOrigin = (typeof KeyOrigin)[keyof typeof KeyOrigin] | (string & {});

export const keyOriginSchema: EnumSchema<KeyOrigin> = s.enumOf<KeyOrigin>(KeyOrigin);
