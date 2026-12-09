import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The last successful cryptographic operation the KMS key was used for. Absent if the key has not
 * been used since KMS began tracking.
 */
export const OperationAwsKeyManagementServiceOperationsApi = {
  Decrypt: "Decrypt",
  DeriveSharedSecret: "DeriveSharedSecret",
  Encrypt: "Encrypt",
  GenerateDataKey: "GenerateDataKey",
  GenerateDataKeyPair: "GenerateDataKeyPair",
  GenerateDataKeyPairWithoutPlaintext: "GenerateDataKeyPairWithoutPlaintext",
  GenerateDataKeyWithoutPlaintext: "GenerateDataKeyWithoutPlaintext",
  GenerateMac: "GenerateMac",
  ReEncrypt: "ReEncrypt",
  Sign: "Sign",
  Verify: "Verify",
  VerifyMac: "VerifyMac",
  Encapsulate: "Encapsulate",
  Decapsulate: "Decapsulate",
} as const;
export type OperationAwsKeyManagementServiceOperationsApi =
  | (typeof OperationAwsKeyManagementServiceOperationsApi)[keyof typeof OperationAwsKeyManagementServiceOperationsApi]
  | (string & {});

export const operationAwsKeyManagementServiceOperationsApiSchema: EnumSchema<OperationAwsKeyManagementServiceOperationsApi> =
  s.enumOf<OperationAwsKeyManagementServiceOperationsApi>(OperationAwsKeyManagementServiceOperationsApi);
