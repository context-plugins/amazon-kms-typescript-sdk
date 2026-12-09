import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source of the key material for the KMS key. You cannot change the origin after you create the
 * KMS key. The default is AWS_KMS, which means that KMS creates the key material. To create a KMS
 * key with no key material (for imported key material), set this value to EXTERNAL. For more
 * information about importing key material into KMS, see Importing Key Material in the Key
 * Management Service Developer Guide. The EXTERNAL origin value is valid only for symmetric KMS
 * keys. To create a KMS key in an CloudHSM key store and create its key material in the associated
 * CloudHSM cluster, set this value to
 */
export const Origin = {
  AwsKms: "AWS_KMS",
  External: "EXTERNAL",
  AwsCloudhsm: "AWS_CLOUDHSM",
  ExternalKeyStore: "EXTERNAL_KEY_STORE",
} as const;
export type Origin = (typeof Origin)[keyof typeof Origin] | (string & {});

export const originSchema: EnumSchema<Origin> = s.enumOf<Origin>(Origin);
