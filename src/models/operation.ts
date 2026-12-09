import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Operation = {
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
export type Operation = (typeof Operation)[keyof typeof Operation] | (string & {});

export const operationSchema: EnumSchema<Operation> = s.enumOf<Operation>(Operation);
