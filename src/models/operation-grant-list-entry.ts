import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OperationGrantListEntry = {
  Decrypt: "Decrypt",
  Encrypt: "Encrypt",
  GenerateDataKey: "GenerateDataKey",
  GenerateDataKeyWithoutPlaintext: "GenerateDataKeyWithoutPlaintext",
  ReEncryptFrom: "ReEncryptFrom",
  ReEncryptTo: "ReEncryptTo",
  Sign: "Sign",
  Verify: "Verify",
  GetPublicKey: "GetPublicKey",
  CreateGrant: "CreateGrant",
  RetireGrant: "RetireGrant",
  DescribeKey: "DescribeKey",
  GenerateDataKeyPair: "GenerateDataKeyPair",
  GenerateDataKeyPairWithoutPlaintext: "GenerateDataKeyPairWithoutPlaintext",
  GenerateMac: "GenerateMac",
  VerifyMac: "VerifyMac",
  DeriveSharedSecret: "DeriveSharedSecret",
  Encapsulate: "Encapsulate",
  Decapsulate: "Decapsulate",
} as const;
export type OperationGrantListEntry =
  | (typeof OperationGrantListEntry)[keyof typeof OperationGrantListEntry]
  | (string & {});

export const operationGrantListEntrySchema: EnumSchema<OperationGrantListEntry> =
  s.enumOf<OperationGrantListEntry>(OperationGrantListEntry);
