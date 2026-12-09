import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EncryptionAlgorithmAwsKeyManagementServiceKeysApi = {
  SymmetricDefault: "SYMMETRIC_DEFAULT",
  RsaesOaepSha1: "RSAES_OAEP_SHA_1",
  RsaesOaepSha256: "RSAES_OAEP_SHA_256",
  Sm2Pke: "SM2PKE",
} as const;
export type EncryptionAlgorithmAwsKeyManagementServiceKeysApi =
  | (typeof EncryptionAlgorithmAwsKeyManagementServiceKeysApi)[keyof typeof EncryptionAlgorithmAwsKeyManagementServiceKeysApi]
  | (string & {});

export const encryptionAlgorithmAwsKeyManagementServiceKeysApiSchema: EnumSchema<EncryptionAlgorithmAwsKeyManagementServiceKeysApi> =
  s.enumOf<EncryptionAlgorithmAwsKeyManagementServiceKeysApi>(
    EncryptionAlgorithmAwsKeyManagementServiceKeysApi,
  );
