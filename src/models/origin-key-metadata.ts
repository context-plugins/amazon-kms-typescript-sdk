import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source of the key material for the KMS key. When this value is AWS_KMS, KMS created the key
 * material. When this value is EXTERNAL, the key material was imported or the KMS key doesn't have
 * any key material. When this value is AWS_CLOUDHSM, the key material was created in the CloudHSM
 * cluster associated with a custom key store.
 */
export const OriginKeyMetadata = {
  AwsKms: "AWS_KMS",
  External: "EXTERNAL",
  AwsCloudhsm: "AWS_CLOUDHSM",
  ExternalKeyStore: "EXTERNAL_KEY_STORE",
} as const;
export type OriginKeyMetadata = (typeof OriginKeyMetadata)[keyof typeof OriginKeyMetadata] | (string & {});

export const originKeyMetadataSchema: EnumSchema<OriginKeyMetadata> =
  s.enumOf<OriginKeyMetadata>(OriginKeyMetadata);
