import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerMasterKeySpecAwsKeyManagementServiceOperationsApiSchema,
  type CustomerMasterKeySpecAwsKeyManagementServiceOperationsApi,
} from "./customer-master-key-spec-aws-key-management-service-operations-api.js";
import {
  encapsulationAlgorithmGetPublicKeyResponseSchema,
  type EncapsulationAlgorithmGetPublicKeyResponse,
} from "./encapsulation-algorithm-get-public-key-response.js";
import {
  encryptionAlgorithmGetPublicKeyResponseSchema,
  type EncryptionAlgorithmGetPublicKeyResponse,
} from "./encryption-algorithm-get-public-key-response.js";
import {
  keyAgreementAlgorithmGetPublicKeyResponseSchema,
  type KeyAgreementAlgorithmGetPublicKeyResponse,
} from "./key-agreement-algorithm-get-public-key-response.js";
import {
  keySpecGetPublicKeyResponseSchema,
  type KeySpecGetPublicKeyResponse,
} from "./key-spec-get-public-key-response.js";
import {
  keyUsageAwsKeyManagementServiceOperationsApiSchema,
  type KeyUsageAwsKeyManagementServiceOperationsApi,
} from "./key-usage-aws-key-management-service-operations-api.js";
import {
  signingAlgorithmAwsKeyManagementServiceKeysApiSchema,
  type SigningAlgorithmAwsKeyManagementServiceKeysApi,
} from "./signing-algorithm-aws-key-management-service-keys-api.js";

export type GetPublicKeyResponse = {
  /**
   * The Amazon Resource Name (key ARN) of the asymmetric KMS key from which the public key was
   * downloaded.
   */
  keyId?: string;
  /**
   * The exported public key. The value is a DER-encoded X.509 public key, also known as
   * SubjectPublicKeyInfo (SPKI), as defined in RFC 5280. When you use the HTTP API or the Amazon
   * Web Services CLI, the value is Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  publicKey?: string;
  /**
   * Instead, use the KeySpec field in the GetPublicKey response. The KeySpec and
   * CustomerMasterKeySpec fields have the same value. We recommend that you use the KeySpec field
   * in your code. However, to avoid breaking changes, KMS supports both fields.
   */
  customerMasterKeySpec?: CustomerMasterKeySpecAwsKeyManagementServiceOperationsApi;
  /** The type of the of the public key that was downloaded. */
  keySpec?: KeySpecGetPublicKeyResponse;
  /**
   * The permitted use of the public key. Valid values for asymmetric key pairs are ENCRYPT_DECRYPT,
   * SIGN_VERIFY, and KEY_AGREEMENT. This information is critical. For example, if a public key with
   * SIGN_VERIFY key usage encrypts data outside of KMS, the ciphertext cannot be decrypted.
   */
  keyUsage?: KeyUsageAwsKeyManagementServiceOperationsApi;
  /**
   * The encryption algorithms that KMS supports for this key. This information is critical. If a
   * public key encrypts data outside of KMS by using an unsupported encryption algorithm, the
   * ciphertext cannot be decrypted. This field appears in the response only when the KeyUsage of
   * the public key is ENCRYPT_DECRYPT.
   */
  encryptionAlgorithms?: EncryptionAlgorithmGetPublicKeyResponse[];
  /**
   * The signing algorithms that KMS supports for this key. This field appears in the response only
   * when the KeyUsage of the public key is SIGN_VERIFY.
   */
  signingAlgorithms?: SigningAlgorithmAwsKeyManagementServiceKeysApi[];
  /**
   * The key agreement algorithm used to derive a shared secret. This field is present only when the
   * KMS key has a KeyUsage value of KEY_AGREEMENT.
   */
  keyAgreementAlgorithms?: KeyAgreementAlgorithmGetPublicKeyResponse[];
  /**
   * The key encapsulation algorithm used to establish a shared secret. This field is present only
   * when the KMS key has a KeyUsage value of ENCAPSULATE_DECAPSULATE.
   */
  encapsulationAlgorithms?: EncapsulationAlgorithmGetPublicKeyResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPublicKeyResponseSchema: Schema<GetPublicKeyResponse> = s.object<GetPublicKeyResponse>(
  {
    keyId: s.optional(s.string()),
    publicKey: s.optional(s.string()),
    customerMasterKeySpec: s.optional(
      s.lazy(() => customerMasterKeySpecAwsKeyManagementServiceOperationsApiSchema),
    ),
    keySpec: s.optional(s.lazy(() => keySpecGetPublicKeyResponseSchema)),
    keyUsage: s.optional(s.lazy(() => keyUsageAwsKeyManagementServiceOperationsApiSchema)),
    encryptionAlgorithms: s.optional(s.array(s.lazy(() => encryptionAlgorithmGetPublicKeyResponseSchema))),
    signingAlgorithms: s.optional(
      s.array(s.lazy(() => signingAlgorithmAwsKeyManagementServiceKeysApiSchema)),
    ),
    keyAgreementAlgorithms: s.optional(
      s.array(s.lazy(() => keyAgreementAlgorithmGetPublicKeyResponseSchema)),
    ),
    encapsulationAlgorithms: s.optional(
      s.array(s.lazy(() => encapsulationAlgorithmGetPublicKeyResponseSchema)),
    ),
    _keysMap: {
      keyId: "KeyId",
      publicKey: "PublicKey",
      customerMasterKeySpec: "CustomerMasterKeySpec",
      keySpec: "KeySpec",
      keyUsage: "KeyUsage",
      encryptionAlgorithms: "EncryptionAlgorithms",
      signingAlgorithms: "SigningAlgorithms",
      keyAgreementAlgorithms: "KeyAgreementAlgorithms",
      encapsulationAlgorithms: "EncapsulationAlgorithms",
    },
  },
  { additionalProperties: s.json() },
);
