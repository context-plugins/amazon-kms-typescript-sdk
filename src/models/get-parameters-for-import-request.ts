import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wrappingAlgorithmSchema, type WrappingAlgorithm } from "./wrapping-algorithm.js";
import { wrappingKeySpecSchema, type WrappingKeySpec } from "./wrapping-key-spec.js";

export type GetParametersForImportRequest = {
  /**
   * The identifier of the KMS key that will be associated with the imported key material. The
   * Origin of the KMS key must be EXTERNAL. All KMS key types are supported, including multi-Region
   * keys. However, you cannot import key material into a KMS key in a custom key store. Specify the
   * key ID or key ARN of the KMS key. For example: Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key
   * ARN: arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab To get the key
   * ID and key ARN for a KMS key, use ListKeys or DescribeKey.
   */
  keyId: string;
  /**
   * The algorithm you will use with the RSA public key (PublicKey) in the response to protect your
   * key material during import. For more information, see Select a wrapping algorithm in the Key
   * Management Service Developer Guide. For RSA_AES wrapping algorithms, you encrypt your key
   * material with an AES key that you generate, then encrypt your AES key with the RSA public key
   * from KMS. For RSAES wrapping algorithms, you encrypt your key material directly with the RSA
   * public key from KMS. The wrapping algorithms that you can use depend on the type of key
   * material that you are importing. To import an R
   */
  wrappingAlgorithm: WrappingAlgorithm;
  /**
   * The type of RSA public key to return in the response. You will use this wrapping key with the
   * specified wrapping algorithm to protect your key material during import. Use the longest RSA
   * wrapping key that is practical. You cannot use an RSA_2048 public key to directly wrap an
   * ECC_NIST_P521 private key. Instead, use an RSA_AES wrapping algorithm or choose a longer RSA
   * public key.
   */
  wrappingKeySpec: WrappingKeySpec;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getParametersForImportRequestSchema: Schema<GetParametersForImportRequest> =
  s.object<GetParametersForImportRequest>(
    {
      keyId: s.string(),
      wrappingAlgorithm: wrappingAlgorithmSchema,
      wrappingKeySpec: wrappingKeySpecSchema,
      _keysMap: {
        keyId: "KeyId",
        wrappingAlgorithm: "WrappingAlgorithm",
        wrappingKeySpec: "WrappingKeySpec",
      },
    },
    { additionalProperties: s.json() },
  );
