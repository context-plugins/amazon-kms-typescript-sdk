import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKeyManagementServiceCryptographicOperationsApiSchema,
  type XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi,
} from "../models/xamz-target-aws-key-management-service-cryptographic-operations-api.js";
import {
  xAmzTargetCancelKeyDeletionSchema,
  type XAmzTargetCancelKeyDeletion,
} from "../models/xamz-target-cancel-key-deletion.js";
import { xAmzTargetDecryptSchema, type XAmzTargetDecrypt } from "../models/xamz-target-decrypt.js";
import {
  xAmzTargetDeleteImportedKeyMaterialSchema,
  type XAmzTargetDeleteImportedKeyMaterial,
} from "../models/xamz-target-delete-imported-key-material.js";
import {
  xAmzTargetDeriveSharedSecretSchema,
  type XAmzTargetDeriveSharedSecret,
} from "../models/xamz-target-derive-shared-secret.js";
import {
  xAmzTargetEncapsulateSchema,
  type XAmzTargetEncapsulate,
} from "../models/xamz-target-encapsulate.js";
import { xAmzTargetEncryptSchema, type XAmzTargetEncrypt } from "../models/xamz-target-encrypt.js";
import {
  xAmzTargetGenerateDataKeyPairWithoutPlaintextSchema,
  type XAmzTargetGenerateDataKeyPairWithoutPlaintext,
} from "../models/xamz-target-generate-data-key-pair-without-plaintext.js";
import {
  xAmzTargetGenerateDataKeyPairSchema,
  type XAmzTargetGenerateDataKeyPair,
} from "../models/xamz-target-generate-data-key-pair.js";
import {
  xAmzTargetGenerateDataKeyWithoutPlaintextSchema,
  type XAmzTargetGenerateDataKeyWithoutPlaintext,
} from "../models/xamz-target-generate-data-key-without-plaintext.js";
import {
  xAmzTargetGenerateDataKeySchema,
  type XAmzTargetGenerateDataKey,
} from "../models/xamz-target-generate-data-key.js";
import {
  xAmzTargetGenerateMacSchema,
  type XAmzTargetGenerateMac,
} from "../models/xamz-target-generate-mac.js";
import {
  xAmzTargetGenerateRandomSchema,
  type XAmzTargetGenerateRandom,
} from "../models/xamz-target-generate-random.js";
import {
  xAmzTargetGetKeyLastUsageSchema,
  type XAmzTargetGetKeyLastUsage,
} from "../models/xamz-target-get-key-last-usage.js";
import {
  xAmzTargetGetKeyRotationStatusSchema,
  type XAmzTargetGetKeyRotationStatus,
} from "../models/xamz-target-get-key-rotation-status.js";
import {
  xAmzTargetGetParametersForImportSchema,
  type XAmzTargetGetParametersForImport,
} from "../models/xamz-target-get-parameters-for-import.js";
import {
  xAmzTargetGetPublicKeySchema,
  type XAmzTargetGetPublicKey,
} from "../models/xamz-target-get-public-key.js";
import {
  xAmzTargetImportKeyMaterialSchema,
  type XAmzTargetImportKeyMaterial,
} from "../models/xamz-target-import-key-material.js";
import {
  xAmzTargetListAliasesSchema,
  type XAmzTargetListAliases,
} from "../models/xamz-target-list-aliases.js";
import {
  xAmzTargetListResourceTagsSchema,
  type XAmzTargetListResourceTags,
} from "../models/xamz-target-list-resource-tags.js";
import {
  xAmzTargetListRetirableGrantsSchema,
  type XAmzTargetListRetirableGrants,
} from "../models/xamz-target-list-retirable-grants.js";
import { xAmzTargetReEncryptSchema, type XAmzTargetReEncrypt } from "../models/xamz-target-re-encrypt.js";
import {
  xAmzTargetScheduleKeyDeletionSchema,
  type XAmzTargetScheduleKeyDeletion,
} from "../models/xamz-target-schedule-key-deletion.js";
import { xAmzTargetSignSchema, type XAmzTargetSign } from "../models/xamz-target-sign.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateKeyDescriptionSchema,
  type XAmzTargetUpdateKeyDescription,
} from "../models/xamz-target-update-key-description.js";
import {
  xAmzTargetUpdatePrimaryRegionSchema,
  type XAmzTargetUpdatePrimaryRegion,
} from "../models/xamz-target-update-primary-region.js";
import { xAmzTargetVerifyMacSchema, type XAmzTargetVerifyMac } from "../models/xamz-target-verify-mac.js";
import { xAmzTargetVerifySchema, type XAmzTargetVerify } from "../models/xamz-target-verify.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Key Deletion
   *
   * @remarks
   * Cancels the deletion of a KMS key. When this operation succeeds, the key state of the KMS key
   * is Disabled. To enable the KMS key, use EnableKey. For more information about scheduling and
   * canceling deletion of a KMS key, see Deleting KMS keys in the Key Management Service Developer
   * Guide. The KMS key that you use for this operation must be in a compatible key state. For
   * details, see Key states of KMS keys in the Key Management Service Developer Guide.
   * Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web
   * Services account. Required permissions: kms:CancelKeyDeletion (key policy) Related operations:
   * ScheduleKeyDeletion Eventual consistency: The KMS API follows an eventual consistency model.
   * For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelKeyDeletionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelKeyDeletion(
    request: Operations.CancelKeyDeletionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CancelKeyDeletionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelKeyDeletion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCancelKeyDeletionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CancelKeyDeletionError,
      },
      options,
    );
  }

  /**
   * Decapsulate
   *
   * @remarks
   * Recovers the shared secret that was encapsulated with the public key of an ML-KEM KMS key.
   * Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST
   * website, is a post-quantum algorithm for establishing a shared secret between two parties. For
   * an example of how two parties establish a shared secret over an insecure channel using ML-KEM,
   * see ML-KEM keys in KMS in the Key Management Service Developer Guide. The Decapsulate operation
   * is not available in China Regions. Decapsulate returns the shared secret as a 32-byte value.
   * You can use it directly as key material, or run it through a key derivation function to derive
   * multiple keys and nonces. Decapsulate returns an InvalidCiphertextException when the length of
   * the SharedSecretCiphertextBlob is inconsistent with the ML-KEM key spec. In all other cases,
   * Decapsulate returns a 32-byte pseudo-random value. This is true even when the
   * SharedSecretCiphertextBlob was created using a different ML-KEM key or altered from its
   * original value. This behavior is a security feature called implicit rejection that helps
   * protect against chosen-ciphertext attacks. Because a response does not indicate that the
   * ciphertext
   *
   * @returns Success
   *
   * @throws {@link Operations.Decapsulate2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  decapsulate2(
    request: Operations.Decapsulate2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.Decapsulate2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Decapsulate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKeyManagementServiceCryptographicOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.Decapsulate2Error,
      },
      options,
    );
  }

  /**
   * Decrypt
   *
   * @remarks
   * Decrypts ciphertext that was encrypted by a KMS key using any of the following operations:
   * Encrypt GenerateDataKey GenerateDataKeyPair GenerateDataKeyWithoutPlaintext
   * GenerateDataKeyPairWithoutPlaintext You can use this operation to decrypt ciphertext that was
   * encrypted under a symmetric encryption KMS key or an asymmetric encryption KMS key. When the
   * KMS key is asymmetric, you must specify the KMS key and the encryption algorithm that was used
   * to encrypt the ciphertext. For information about asymmetric KMS keys, see Asymmetric KMS keys
   * in the Key Management Service Developer Guide. The Decrypt operation also decrypts ciphertext
   * that was encrypted outside of KMS by the public key in an KMS asymmetric KMS key. However, it
   * cannot decrypt symmetric ciphertext produced by other libraries, such as the Amazon Web
   * Services Encryption SDK or Amazon S3 client-side encryption. These libraries return a
   * ciphertext format that is incompatible with KMS. If the ciphertext was encrypted under a
   * symmetric encryption KMS key, the KeyId parameter is optional. KMS can get this information
   * from metadata that it adds to the symmetric ciphertext blob. This feature adds durability to
   * your implementation b
   *
   * @returns Success
   *
   * @throws {@link Operations.Decrypt2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  decrypt2(
    request: Operations.Decrypt2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.Decrypt2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Decrypt"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDecryptSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.Decrypt2Error,
      },
      options,
    );
  }

  /**
   * Delete Imported Key Material
   *
   * @remarks
   * Deletes key material that was previously imported. This operation makes the specified KMS key
   * temporarily unusable. To restore the usability of the KMS key, reimport the same key material.
   * For more information about importing key material into KMS, see Importing Key Material in the
   * Key Management Service Developer Guide. When the specified KMS key is in the PendingDeletion
   * state, this operation does not change the KMS key's state. Otherwise, it changes the KMS key's
   * state to PendingImport. Considerations for multi-Region symmetric encryption keys When you
   * delete the key material of a primary Region key that is in PENDING_ROTATION or
   * PENDING_MULTI_REGION_IMPORT_AND_ROTATIONstate, you'll also be deleting the key materials for
   * the replica Region keys. If you delete any key material of a replica Region key, the primary
   * Region key and other replica Region keys remain unchanged. The KMS key that you use for this
   * operation must be in a compatible key state. For details, see Key states of KMS keys in the Key
   * Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on
   * a KMS key in a different Amazon Web Services account. Required permissions: kms:DeleteIm
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteImportedKeyMaterialError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteImportedKeyMaterial(
    request: Operations.DeleteImportedKeyMaterialRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteImportedKeyMaterialError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteImportedKeyMaterial"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteImportedKeyMaterialSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteImportedKeyMaterialError,
      },
      options,
    );
  }

  /**
   * Derive Shared Secret
   *
   * @remarks
   * Derives a shared secret using a key agreement algorithm. You must use an asymmetric
   * NIST-standard elliptic curve (ECC) or SM2 (China Regions only) KMS key pair with a KeyUsage
   * value of KEY_AGREEMENT to call DeriveSharedSecret. DeriveSharedSecret uses the Elliptic Curve
   * Cryptography Cofactor Diffie-Hellman Primitive (ECDH) to establish a key agreement between two
   * peers by deriving a shared secret from their elliptic curve public-private key pairs. You can
   * use the raw shared secret that DeriveSharedSecret returns to derive a symmetric key that can
   * encrypt and decrypt data that is sent between the two peers, or that can generate and verify
   * HMACs. KMS recommends that you follow NIST recommendations for key derivation when using the
   * raw shared secret to derive a symmetric key. The following workflow demonstrates how to
   * establish key agreement over an insecure communication channel using DeriveSharedSecret. Alice
   * calls CreateKey to create an asymmetric KMS key pair with a KeyUsage value of KEY_AGREEMENT.
   * The asymmetric KMS key must use a NIST-standard elliptic curve (ECC) or SM2 (China Regions
   * only) key spec. Bob creates an elliptic curve key pair. Bob can call CreateKey to create an asy
   *
   * @returns Success
   *
   * @throws {@link Operations.DeriveSharedSecret2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deriveSharedSecret2(
    request: Operations.DeriveSharedSecret2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeriveSharedSecret2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeriveSharedSecret"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeriveSharedSecretSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeriveSharedSecret2Error,
      },
      options,
    );
  }

  /**
   * Encapsulate
   *
   * @remarks
   * Generates a shared secret and its encapsulated (ciphertext) form using the public key of an
   * ML-KEM KMS key pair. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in
   * FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret
   * between two parties. For an example of how two parties establish a shared secret over an
   * insecure channel using ML-KEM, see ML-KEM keys in KMS in the Key Management Service Developer
   * Guide. The Encapsulate operation is not available in China Regions. The KMS key that you use
   * for this operation must be in a compatible key state. For details, see Key states of KMS keys
   * in the Key Management Service Developer Guide. Cross-account use: Yes. To perform this
   * operation with a KMS key in a different Amazon Web Services account, specify the key ARN or
   * alias ARN in the value of the KeyId parameter. Required permissions: kms:Encapsulate (key
   * policy) Related operations: Decapsulate DeriveSharedSecret CreateKey GetPublicKey DescribeKey
   * Eventual consistency: The KMS API follows an eventual consistency model. For more information,
   * see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link Operations.Encapsulate2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  encapsulate2(
    request: Operations.Encapsulate2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.Encapsulate2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Encapsulate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEncapsulateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.Encapsulate2Error,
      },
      options,
    );
  }

  /**
   * Encrypt
   *
   * @remarks
   * Encrypts plaintext of up to 4,096 bytes using a KMS key. You can use a symmetric or asymmetric
   * KMS key with a KeyUsage of ENCRYPT_DECRYPT. You can use this operation to encrypt small amounts
   * of arbitrary data, such as a personal identifier or database password, or other sensitive
   * information. You don't need to use the Encrypt operation to encrypt a data key. The
   * GenerateDataKey and GenerateDataKeyPair operations return a plaintext data key and an encrypted
   * copy of that data key. If you use a symmetric encryption KMS key, you can use an encryption
   * context to add additional security to your encryption operation. If you specify an
   * EncryptionContext when encrypting data, you must specify the same encryption context (a
   * case-sensitive exact match) when decrypting the data. Otherwise, the request to decrypt fails
   * with an InvalidCiphertextException. For more information, see Encryption Context in the Key
   * Management Service Developer Guide. If you specify an asymmetric KMS key, you must also specify
   * the encryption algorithm. The algorithm must be compatible with the KMS key spec. When you use
   * an asymmetric KMS key to encrypt or reencrypt data, be sure to record the KMS key and
   * encryption al
   *
   * @returns Success
   *
   * @throws {@link Operations.Encrypt2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  encrypt2(
    request: Operations.Encrypt2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.Encrypt2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Encrypt"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEncryptSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.Encrypt2Error,
      },
      options,
    );
  }

  /**
   * Generate Data Key
   *
   * @remarks
   * Returns a unique symmetric data key for use outside of KMS. This operation returns a plaintext
   * copy of the data key and a copy that is encrypted under a symmetric encryption KMS key that you
   * specify. The bytes in the plaintext key are random; they are not related to the caller or the
   * KMS key. You can use the plaintext key to encrypt your data outside of KMS and store the
   * encrypted data key with the encrypted data. To generate a data key, specify the symmetric
   * encryption KMS key that will be used to encrypt the data key. You cannot use an asymmetric KMS
   * key to encrypt data keys. To get the type of your KMS key, use the DescribeKey operation. You
   * must also specify the length of the data key. Use either the KeySpec or NumberOfBytes
   * parameters (but not both). For 128-bit and 256-bit data keys, use the KeySpec parameter. To
   * generate a 128-bit SM4 data key (China Regions only), specify a KeySpec value of AES_128 or a
   * NumberOfBytes value of 16. The symmetric encryption key used in China Regions to encrypt your
   * data key is an SM4 encryption key. To get only an encrypted copy of the data key, use
   * GenerateDataKeyWithoutPlaintext. To generate an asymmetric data key pair, use the GenerateDataK
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateDataKey2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateDataKey2(
    request: Operations.GenerateDataKey2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GenerateDataKey2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GenerateDataKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGenerateDataKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GenerateDataKey2Error,
      },
      options,
    );
  }

  /**
   * Generate Data Key Pair
   *
   * @remarks
   * Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a
   * plaintext public key, a plaintext private key, and a copy of the private key that is encrypted
   * under the symmetric encryption KMS key you specify. You can use the data key pair to perform
   * asymmetric cryptography and implement digital signatures outside of KMS. The bytes in the keys
   * are random; they are not related to the caller or to the KMS key that is used to encrypt the
   * private key. You can use the public key that GenerateDataKeyPair returns to encrypt data or
   * verify a signature outside of KMS. Then, store the encrypted private key with the data. When
   * you are ready to decrypt data or sign a message, you can use the Decrypt operation to decrypt
   * the encrypted private key. To generate a data key pair, you must specify a symmetric encryption
   * KMS key to encrypt the private key in a data key pair. You cannot use an asymmetric KMS key or
   * a KMS key in a custom key store. To get the type and origin of your KMS key, use the
   * DescribeKey operation. Use the KeyPairSpec parameter to choose an RSA or Elliptic Curve (ECC)
   * data key pair. In China Regions, you can also choose an SM2 data key pair. KMS recom
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateDataKeyPairError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateDataKeyPair(
    request: Operations.GenerateDataKeyPairRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GenerateDataKeyPairError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GenerateDataKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGenerateDataKeyPairSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GenerateDataKeyPairError,
      },
      options,
    );
  }

  /**
   * Generate Data Key Pair Without Plaintext
   *
   * @remarks
   * Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a
   * plaintext public key and a copy of the private key that is encrypted under the symmetric
   * encryption KMS key you specify. Unlike GenerateDataKeyPair, this operation does not return a
   * plaintext private key. The bytes in the keys are random; they are not related to the caller or
   * to the KMS key that is used to encrypt the private key. You can use the public key that
   * GenerateDataKeyPairWithoutPlaintext returns to encrypt data or verify a signature outside of
   * KMS. Then, store the encrypted private key with the data. When you are ready to decrypt data or
   * sign a message, you can use the Decrypt operation to decrypt the encrypted private key. To
   * generate a data key pair, you must specify a symmetric encryption KMS key to encrypt the
   * private key in a data key pair. You cannot use an asymmetric KMS key or a KMS key in a custom
   * key store. To get the type and origin of your KMS key, use the DescribeKey operation. Use the
   * KeyPairSpec parameter to choose an RSA or Elliptic Curve (ECC) data key pair. In China Regions,
   * you can also choose an SM2 data key pair. KMS recommends that you use ECC key pairs for sig
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateDataKeyPairWithoutPlaintextError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateDataKeyPairWithoutPlaintext(
    request: Operations.GenerateDataKeyPairWithoutPlaintextRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GenerateDataKeyPairWithoutPlaintextError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GenerateDataKeyPairWithoutPlaintext"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGenerateDataKeyPairWithoutPlaintextSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GenerateDataKeyPairWithoutPlaintextError,
      },
      options,
    );
  }

  /**
   * Generate Data Key Without Plaintext
   *
   * @remarks
   * Returns a unique symmetric data key for use outside of KMS. This operation returns a data key
   * that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the key
   * are random; they are not related to the caller or to the KMS key.
   * GenerateDataKeyWithoutPlaintext is identical to the GenerateDataKey operation except that it
   * does not return a plaintext copy of the data key. This operation is useful for systems that
   * need to encrypt data at some point, but not immediately. When you need to encrypt the data, you
   * call the Decrypt operation on the encrypted copy of the key. It's also useful in distributed
   * systems with different levels of trust. For example, you might store encrypted data in
   * containers. One component of your system creates new containers and stores an encrypted data
   * key with each container. Then, a different component puts the data into the containers. That
   * component first decrypts the data key, uses the plaintext data key to encrypt data, puts the
   * encrypted data into the container, and then destroys the plaintext data key. In this system,
   * the component that creates the containers never sees the plaintext data key. To request an
   * asymmetric data key pa
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateDataKeyWithoutPlaintextError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateDataKeyWithoutPlaintext(
    request: Operations.GenerateDataKeyWithoutPlaintextRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GenerateDataKeyWithoutPlaintextError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GenerateDataKeyWithoutPlaintext"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGenerateDataKeyWithoutPlaintextSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GenerateDataKeyWithoutPlaintextError,
      },
      options,
    );
  }

  /**
   * Generate Mac
   *
   * @remarks
   * Generates a hash-based message authentication code (HMAC) for a message using an HMAC KMS key
   * and a MAC algorithm that the key supports. HMAC KMS keys and the HMAC algorithms that KMS uses
   * conform to industry standards defined in RFC 2104. You can use value that GenerateMac returns
   * in the VerifyMac operation to demonstrate that the original message has not changed. Also,
   * because a secret key is used to create the hash, you can verify that the party that generated
   * the hash has the required secret key. You can also use the raw result to implement HMAC-based
   * algorithms such as key derivation functions. This operation is part of KMS support for HMAC KMS
   * keys. For details, see HMAC keys in KMS in the Key Management Service Developer Guide . Best
   * practices recommend that you limit the time during which any signing mechanism, including an
   * HMAC, is effective. This deters an attack where the actor uses a signed message to establish
   * validity repeatedly or long after the message is superseded. HMAC tags do not include a
   * timestamp, but you can include a timestamp in the token or message to help you detect when its
   * time to refresh the HMAC. The KMS key that you use for this operation must be in
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateMacError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateMac(
    request: Operations.GenerateMacRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GenerateMacError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GenerateMac"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGenerateMacSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GenerateMacError,
      },
      options,
    );
  }

  /**
   * Generate Random
   *
   * @remarks
   * Returns a random byte string that is cryptographically secure. You must use the NumberOfBytes
   * parameter to specify the length of the random byte string. There is no default value for string
   * length. By default, the random byte string is generated in KMS. To generate the byte string in
   * the CloudHSM cluster associated with an CloudHSM key store, use the CustomKeyStoreId parameter.
   * GenerateRandom also supports Amazon Web Services Nitro Enclaves, which provide an isolated
   * compute environment in Amazon EC2. To call GenerateRandom for a Nitro enclave or NitroTPM, use
   * the Amazon Web Services Nitro Enclaves SDK or any Amazon Web Services SDK. Use the Recipient
   * parameter to provide the attestation document for the attested environment. Instead of
   * plaintext bytes, the response includes the plaintext bytes encrypted under the public key from
   * the attestation document (CiphertextForRecipient). For information about the interaction
   * between KMS and Amazon Web Services Nitro Enclaves or Amazon Web Services NitroTPM, see
   * Cryptographic attestation support in KMS in the Key Management Service Developer Guide. For
   * more information about entropy and random number generation, see Entropy and random numbe
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateRandomError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateRandom(
    request: Operations.GenerateRandomRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GenerateRandomError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GenerateRandom"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGenerateRandomSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GenerateRandomError,
      },
      options,
    );
  }

  /**
   * Get Key Last Usage
   *
   * @remarks
   * Returns usage information about the last successful cryptographic operation performed with a
   * specified KMS key, including the operation type, timestamp, and associated CloudTrail event ID.
   * The TrackingStartDate in the GetKeyLastUsage response indicates the date from which KMS began
   * recording cryptographic activity for a given key. Use this value together with KeyCreationDate
   * to understand the key's usage history: If the KeyLastUsage response element is present, the key
   * has been used for a successful cryptographic operation since the TrackingStartDate. The
   * response includes the operation type, timestamp, and associated CloudTrail event ID. If the
   * KeyLastUsage response element is empty and KeyCreationDate is on or after TrackingStartDate,
   * the key has not been used for a successful cryptographic operation since it was created. If the
   * KeyLastUsage response element is empty and KeyCreationDate is before TrackingStartDate, there
   * is no record of the key being used for a successful cryptographic operation since the
   * TrackingStartDate. However, the key may have been used before tracking began. To determine
   * whether the key was used before the TrackingStartDate, examine your past CloudTrail lo
   *
   * @returns Success
   *
   * @throws {@link Operations.GetKeyLastUsageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getKeyLastUsage(
    request: Operations.GetKeyLastUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetKeyLastUsageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetKeyLastUsage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetKeyLastUsageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetKeyLastUsageError,
      },
      options,
    );
  }

  /**
   * Get Key Rotation Status
   *
   * @remarks
   * Provides detailed information about the rotation status for a KMS key, including whether
   * automatic rotation of the key material is enabled for the specified KMS key, the rotation
   * period, and the next scheduled rotation date. Automatic key rotation is supported only on
   * symmetric encryption KMS keys. You cannot enable automatic rotation of asymmetric KMS keys,
   * HMAC KMS keys, KMS keys with imported key material, or KMS keys in a custom key store. To
   * enable or disable automatic rotation of a set of related multi-Region keys, set the property on
   * the primary key. You can enable (EnableKeyRotation) and disable automatic rotation
   * (DisableKeyRotation) of the key material in customer managed KMS keys. Key material rotation of
   * Amazon Web Services managed KMS keys is not configurable. KMS always rotates the key material
   * in Amazon Web Services managed KMS keys every year. The key rotation status for Amazon Web
   * Services managed KMS keys is always true. You can perform on-demand (RotateKeyOnDemand)
   * rotation of the key material in customer managed KMS keys, regardless of whether or not
   * automatic key rotation is enabled. You can use GetKeyRotationStatus to identify the date and
   * time that an in prog
   *
   * @returns Success
   *
   * @throws {@link Operations.GetKeyRotationStatusError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getKeyRotationStatus(
    request: Operations.GetKeyRotationStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetKeyRotationStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetKeyRotationStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetKeyRotationStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetKeyRotationStatusError,
      },
      options,
    );
  }

  /**
   * Get Parameters For Import
   *
   * @remarks
   * Returns the public key and an import token you need to import or reimport key material for a
   * KMS key. By default, KMS keys are created with key material that KMS generates. This operation
   * supports Importing key material, an advanced feature that lets you generate and import the
   * cryptographic key material for a KMS key. Before calling GetParametersForImport, use the
   * CreateKey operation with an Origin value of EXTERNAL to create a KMS key with no key material.
   * You can import key material for a symmetric encryption KMS key, HMAC KMS key, asymmetric
   * encryption KMS key, or asymmetric signing KMS key. You can also import key material into a
   * multi-Region key of any supported type. However, you can't import key material into a KMS key
   * in a custom key store. You can also use GetParametersForImport to get a public key and import
   * token to reimport the original key material into a KMS key whose key material expired or was
   * deleted. GetParametersForImport returns the items that you need to import your key material.
   * The public key (or "wrapping key") of an RSA key pair that KMS generates. You will use this
   * public key to encrypt ("wrap") your key material while it's in transit to KMS. A import tok
   *
   * @returns Success
   *
   * @throws {@link Operations.GetParametersForImportError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getParametersForImport(
    request: Operations.GetParametersForImportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetParametersForImportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetParametersForImport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetParametersForImportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetParametersForImportError,
      },
      options,
    );
  }

  /**
   * Get Public Key
   *
   * @remarks
   * Returns the public key of an asymmetric KMS key. Unlike the private key of a asymmetric KMS
   * key, which never leaves KMS unencrypted, callers with kms:GetPublicKey permission can download
   * the public key of an asymmetric KMS key. You can share the public key to allow others to
   * encrypt messages and verify signatures outside of KMS. For information about asymmetric KMS
   * keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. You do not need to
   * download the public key. Instead, you can use the public key within KMS by calling the Encrypt,
   * ReEncrypt, or Verify operations with the identifier of an asymmetric KMS key. When you use the
   * public key within KMS, you benefit from the authentication, authorization, and logging that are
   * part of every KMS operation. You also reduce of risk of encrypting data that cannot be
   * decrypted. These features are not effective outside of KMS. To help you use the public key
   * safely outside of KMS, GetPublicKey returns important information about the public key in the
   * response, including: KeySpec: The type of key material in the public key, such as RSA_4096 or
   * ECC_NIST_P521. KeyUsage: Whether the key is used for encryption, signing, or derivi
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPublicKeyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPublicKey(
    request: Operations.GetPublicKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetPublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPublicKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetPublicKeyError,
      },
      options,
    );
  }

  /**
   * Import Key Material
   *
   * @remarks
   * Imports or reimports key material into an existing KMS key that was created without key
   * material. You can also use this operation to set or update the expiration model and expiration
   * date of the imported key material. By default, KMS creates KMS keys with key material that it
   * generates. You can also generate and import your own key material. For more information about
   * importing key material, see Importing key material. For asymmetric and HMAC keys, you cannot
   * change the key material after the initial import. You can import multiple key materials into
   * symmetric encryption keys and rotate the key material on demand using RotateKeyOnDemand. You
   * can import new key materials into multi-Region symmetric encryption keys. To do so, you must
   * import the new key material into the primary Region key. Then you can import the same key
   * materials into the replica Region keys. You cannot directly import new key material into the
   * replica Region keys. To import new key material for a multi-Region symmetric key, you’ll need
   * to complete the following: Call ImportKeyMaterial on the primary Region key with the
   * ImportTypeset to NEW_KEY_MATERIAL. Call ImportKeyMaterial on the replica Region key with the Im
   *
   * @returns Success
   *
   * @throws {@link Operations.ImportKeyMaterialError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importKeyMaterial(
    request: Operations.ImportKeyMaterialRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ImportKeyMaterialError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ImportKeyMaterial"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetImportKeyMaterialSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ImportKeyMaterialError,
      },
      options,
    );
  }

  /**
   * List Aliases
   *
   * @remarks
   * Gets a list of aliases in the caller's Amazon Web Services account and region. For more
   * information about aliases, see CreateAlias. By default, the ListAliases operation returns all
   * aliases in the account and region. To get only the aliases associated with a particular KMS
   * key, use the KeyId parameter. The ListAliases response can include aliases that you created and
   * associated with your customer managed keys, and aliases that Amazon Web Services created and
   * associated with Amazon Web Services managed keys in your account. You can recognize Amazon Web
   * Services aliases because their names have the format aws/, such as aws/dynamodb. The response
   * might also include aliases that have no TargetKeyId field. These are predefined aliases that
   * Amazon Web Services has created but has not yet associated with a KMS key. Aliases that Amazon
   * Web Services creates in your account, including predefined aliases, do not count against your
   * KMS aliases quota. Cross-account use: No. ListAliases does not return aliases in other Amazon
   * Web Services accounts. Required permissions: kms:ListAliases (IAM policy) For details, see
   * Controlling access to aliases in the Key Management Service Developer Guide. Rela
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAliasesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAliases(
    request: Operations.ListAliasesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAliasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAliases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAliasesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAliasesError,
      },
      options,
    );
  }

  /**
   * List Resource Tags
   *
   * @remarks
   * Returns all tags on the specified KMS key. For general information about tags, including the
   * format and syntax, see Tagging Amazon Web Services resources in the Amazon Web Services General
   * Reference. For information about using tags in KMS, see Tags in KMS. Cross-account use: No. You
   * cannot perform this operation on a KMS key in a different Amazon Web Services account. Required
   * permissions: kms:ListResourceTags (key policy) Related operations: CreateKey ReplicateKey
   * TagResource UntagResource Eventual consistency: The KMS API follows an eventual consistency
   * model. For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListResourceTagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listResourceTags(
    request: Operations.ListResourceTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListResourceTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListResourceTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListResourceTagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListResourceTagsError,
      },
      options,
    );
  }

  /**
   * List Retirable Grants
   *
   * @remarks
   * Returns information about all grants in the Amazon Web Services account and Region that have
   * the specified retiring principal or retiring service principal. You can specify any principal
   * in your Amazon Web Services account. The grants that are returned include grants for KMS keys
   * in your Amazon Web Services account and other Amazon Web Services accounts. You might use this
   * operation to determine which grants you may retire. To retire a grant, use the RetireGrant
   * operation. For detailed information about grants, including grant terminology, see Grants in
   * KMS in the Key Management Service Developer Guide . For examples of creating grants in several
   * programming languages, see Use CreateGrant with an Amazon Web Services SDK or CLI.
   * Cross-account use: You must specify a principal in your Amazon Web Services account. This
   * operation returns a list of grants where the retiring principal specified in the
   * ListRetirableGrants request is the same retiring principal on the grant. This can include
   * grants on KMS keys owned by other Amazon Web Services accounts, but you do not need
   * kms:ListRetirableGrants permission (or any other additional permission) in any Amazon Web
   * Services account other than
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRetirableGrantsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRetirableGrants(
    request: Operations.ListRetirableGrantsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRetirableGrantsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRetirableGrants"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRetirableGrantsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRetirableGrantsError,
      },
      options,
    );
  }

  /**
   * Re Encrypt
   *
   * @remarks
   * Decrypts ciphertext and then reencrypts it entirely within KMS. You can use this operation to
   * change the KMS key under which data is encrypted, such as when you manually rotate a KMS key or
   * change the KMS key that protects a ciphertext. You can also use it to reencrypt ciphertext
   * under the same KMS key, such as to change the encryption context of a ciphertext. The ReEncrypt
   * operation can decrypt ciphertext that was encrypted by using a KMS key in an KMS operation,
   * such as Encrypt or GenerateDataKey. It can also decrypt ciphertext that was encrypted by using
   * the public key of an asymmetric KMS key outside of KMS. However, it cannot decrypt ciphertext
   * produced by other libraries, such as the Amazon Web Services Encryption SDK or Amazon S3
   * client-side encryption. These libraries return a ciphertext format that is incompatible with
   * KMS. When you use the ReEncrypt operation, you need to provide information for the decrypt
   * operation and the subsequent encrypt operation. If your ciphertext was encrypted under an
   * asymmetric KMS key, you must use the SourceKeyId parameter to identify the KMS key that
   * encrypted the ciphertext. You must also supply the encryption algorithm that was used. This
   *
   * @returns Success
   *
   * @throws {@link Operations.ReEncrypt2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  reEncrypt2(
    request: Operations.ReEncrypt2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ReEncrypt2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ReEncrypt"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetReEncryptSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ReEncrypt2Error,
      },
      options,
    );
  }

  /**
   * Schedule Key Deletion
   *
   * @remarks
   * Schedules the deletion of a KMS key. By default, KMS applies a waiting period of 30 days, but
   * you can specify a waiting period of 7-30 days. When this operation is successful, the key state
   * of the KMS key changes to PendingDeletion and the key can't be used in any cryptographic
   * operations. It remains in this state for the duration of the waiting period. Before the waiting
   * period ends, you can use CancelKeyDeletion to cancel the deletion of the KMS key. After the
   * waiting period ends, KMS deletes the KMS key, its key material, and all KMS data associated
   * with it, including all aliases that refer to it. Deleting a KMS key is a destructive and
   * potentially dangerous operation. When a KMS key is deleted, all data that was encrypted under
   * the KMS key is unrecoverable. (The only exception is a multi-Region replica key, or an
   * asymmetric or HMAC KMS key with imported key material.) To prevent the use of a KMS key without
   * deleting it, use DisableKey. You can schedule the deletion of a multi-Region primary key and
   * its replica keys at any time. However, KMS will not delete a multi-Region primary key with
   * existing replica keys. If you schedule the deletion of a primary key with replicas, its key
   *
   * @returns Success
   *
   * @throws {@link Operations.ScheduleKeyDeletion2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  scheduleKeyDeletion2(
    request: Operations.ScheduleKeyDeletion2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ScheduleKeyDeletion2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ScheduleKeyDeletion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetScheduleKeyDeletionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ScheduleKeyDeletion2Error,
      },
      options,
    );
  }

  /**
   * Sign
   *
   * @remarks
   * Creates a digital signature for a message or message digest by using the private key in an
   * asymmetric signing KMS key. To verify the signature, use the Verify operation, or use the
   * public key in the same asymmetric KMS key outside of KMS. For information about asymmetric KMS
   * keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. Digital signatures
   * are generated and verified by using asymmetric key pair, such as an RSA, ECC, or ML-DSA pair
   * that is represented by an asymmetric KMS key. The key owner (or an authorized user) uses their
   * private key to sign a message. Anyone with the public key can verify that the message was
   * signed with that particular private key and that the message hasn't changed since it was
   * signed. To use the Sign operation, provide the following information: Use the KeyId parameter
   * to identify an asymmetric KMS key with a KeyUsage value of SIGN_VERIFY. To get the KeyUsage
   * value of a KMS key, use the DescribeKey operation. The caller must have kms:Sign permission on
   * the KMS key. Use the Message parameter to specify the message or message digest to sign. You
   * can submit messages of up to 4096 bytes. To sign a larger message, generate a hash dige
   *
   * @returns Success
   *
   * @throws {@link Operations.Sign2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sign2(
    request: Operations.Sign2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.Sign2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Sign"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSignSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.Sign2Error,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds or edits tags on a customer managed key. Tagging or untagging a KMS key can allow or deny
   * permission to the KMS key. For details, see ABAC for KMS in the Key Management Service
   * Developer Guide. Each tag consists of a tag key and a tag value, both of which are
   * case-sensitive strings. The tag value can be an empty (null) string. To add a tag, specify a
   * new tag key and a tag value. To edit a tag, specify an existing tag key and a new tag value.
   * You can use this operation to tag a customer managed key, but you cannot tag an Amazon Web
   * Services managed key, an Amazon Web Services owned key, a custom key store, or an alias. You
   * can also add tags to a KMS key while creating it (CreateKey) or replicating it (ReplicateKey).
   * For information about using tags in KMS, see Tagging keys. For general information about tags,
   * including the format and syntax, see Tagging Amazon Web Services resources in the Amazon Web
   * Services General Reference. The KMS key that you use for this operation must be in a compatible
   * key state. For details, see Key states of KMS keys in the Key Management Service Developer
   * Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Ama
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Deletes tags from a customer managed key. To delete a tag, specify the tag key and the KMS key.
   * Tagging or untagging a KMS key can allow or deny permission to the KMS key. For details, see
   * ABAC for KMS in the Key Management Service Developer Guide. When it succeeds, the UntagResource
   * operation doesn't return any output. Also, if the specified tag key isn't found on the KMS key,
   * it doesn't throw an exception or return a response. To confirm that the operation worked, use
   * the ListResourceTags operation. For information about using tags in KMS, see Tagging keys. For
   * general information about tags, including the format and syntax, see Tagging Amazon Web
   * Services resources in the Amazon Web Services General Reference. The KMS key that you use for
   * this operation must be in a compatible key state. For details, see Key states of KMS keys in
   * the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this
   * operation on a KMS key in a different Amazon Web Services account. Required permissions:
   * kms:UntagResource (key policy) Related operations CreateKey ListResourceTags ReplicateKey
   * TagResource Eventual consistency: The KMS API follows an eventual consistency model.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Key Description
   *
   * @remarks
   * Updates the description of a KMS key. To see the description of a KMS key, use DescribeKey. The
   * KMS key that you use for this operation must be in a compatible key state. For details, see Key
   * states of KMS keys in the Key Management Service Developer Guide. Cross-account use: No. You
   * cannot perform this operation on a KMS key in a different Amazon Web Services account. Required
   * permissions: kms:UpdateKeyDescription (key policy) Related operations CreateKey DescribeKey
   * Eventual consistency: The KMS API follows an eventual consistency model. For more information,
   * see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateKeyDescriptionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateKeyDescription(
    request: Operations.UpdateKeyDescriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateKeyDescriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateKeyDescription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateKeyDescriptionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateKeyDescriptionError,
      },
      options,
    );
  }

  /**
   * Update Primary Region
   *
   * @remarks
   * Changes the primary key of a multi-Region key. This operation changes the replica key in the
   * specified Region to a primary key and changes the former primary key to a replica key. For
   * example, suppose you have a primary key in us-east-1 and a replica key in eu-west-2. If you run
   * UpdatePrimaryRegion with a PrimaryRegion value of eu-west-2, the primary key is now the key in
   * eu-west-2, and the key in us-east-1 becomes a replica key. For details, see Change the primary
   * key in a set of multi-Region keys in the Key Management Service Developer Guide. This operation
   * supports multi-Region keys, an KMS feature that lets you create multiple interoperable KMS keys
   * in different Amazon Web Services Regions. Because these KMS keys have the same key ID, key
   * material, and other metadata, you can use them interchangeably to encrypt data in one Amazon
   * Web Services Region and decrypt it in a different Amazon Web Services Region without
   * re-encrypting the data or making a cross-Region call. For more information about multi-Region
   * keys, see Multi-Region keys in KMS in the Key Management Service Developer Guide. The primary
   * key of a multi-Region key is the source for properties that are always shared by
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePrimaryRegionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePrimaryRegion(
    request: Operations.UpdatePrimaryRegionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdatePrimaryRegionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePrimaryRegion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdatePrimaryRegionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdatePrimaryRegionError,
      },
      options,
    );
  }

  /**
   * Verify
   *
   * @remarks
   * Verifies a digital signature that was generated by the Sign operation. Verification confirms
   * that an authorized user signed the message with the specified KMS key and signing algorithm,
   * and the message hasn't changed since it was signed. If the signature is verified, the value of
   * the SignatureValid field in the response is True. If the signature verification fails, the
   * Verify operation fails with an KMSInvalidSignatureException exception. A digital signature is
   * generated by using the private key in an asymmetric KMS key. The signature is verified by using
   * the public key in the same asymmetric KMS key. For information about asymmetric KMS keys, see
   * Asymmetric KMS keys in the Key Management Service Developer Guide. To use the Verify operation,
   * specify the same asymmetric KMS key, message, and signing algorithm that were used to produce
   * the signature. The message type does not need to be the same as the one used for signing, but
   * it must indicate whether the value of the Message parameter should be hashed as part of the
   * verification process. You can also verify the digital signature by using the public key of the
   * KMS key outside of KMS. Use the GetPublicKey operation to download the pu
   *
   * @returns Success
   *
   * @throws {@link Operations.Verify2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verify2(
    request: Operations.Verify2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.Verify2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Verify"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetVerifySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.Verify2Error,
      },
      options,
    );
  }

  /**
   * Verify Mac
   *
   * @remarks
   * Verifies the hash-based message authentication code (HMAC) for a specified message, HMAC KMS
   * key, and MAC algorithm. To verify the HMAC, VerifyMac computes an HMAC using the message, HMAC
   * KMS key, and MAC algorithm that you specify, and compares the computed HMAC to the HMAC that
   * you specify. If the HMACs are identical, the verification succeeds; otherwise, it fails.
   * Verification indicates that the message hasn't changed since the HMAC was calculated, and the
   * specified key was used to generate and verify the HMAC. HMAC KMS keys and the HMAC algorithms
   * that KMS uses conform to industry standards defined in RFC 2104. This operation is part of KMS
   * support for HMAC KMS keys. For details, see HMAC keys in KMS in the Key Management Service
   * Developer Guide. The KMS key that you use for this operation must be in a compatible key state.
   * For details, see Key states of KMS keys in the Key Management Service Developer Guide.
   * Cross-account use: Yes. To perform this operation with a KMS key in a different Amazon Web
   * Services account, specify the key ARN or alias ARN in the value of the KeyId parameter.
   * Required permissions: kms:VerifyMac (key policy) Related operations: GenerateMac Eventual cons
   *
   * @returns Success
   *
   * @throws {@link Operations.VerifyMac2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyMac2(
    request: Operations.VerifyMac2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.VerifyMac2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#VerifyMac"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetVerifyMacSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.VerifyMac2Error,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CancelKeyDeletionRequestParams = {
    xAmzTarget: XAmzTargetCancelKeyDeletion;
  };

  export class CancelKeyDeletionError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelKeyDeletionError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type Decapsulate2Request = {
    xAmzTarget: XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi;
  };

  export class Decapsulate2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Decapsulate2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type Decrypt2Request = {
    xAmzTarget: XAmzTargetDecrypt;
  };

  export class Decrypt2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Decrypt2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteImportedKeyMaterialRequestParams = {
    xAmzTarget: XAmzTargetDeleteImportedKeyMaterial;
  };

  export class DeleteImportedKeyMaterialError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteImportedKeyMaterialError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeriveSharedSecret2Request = {
    xAmzTarget: XAmzTargetDeriveSharedSecret;
  };

  export class DeriveSharedSecret2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeriveSharedSecret2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type Encapsulate2Request = {
    xAmzTarget: XAmzTargetEncapsulate;
  };

  export class Encapsulate2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Encapsulate2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type Encrypt2Request = {
    xAmzTarget: XAmzTargetEncrypt;
  };

  export class Encrypt2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Encrypt2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GenerateDataKey2Request = {
    xAmzTarget: XAmzTargetGenerateDataKey;
  };

  export class GenerateDataKey2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateDataKey2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GenerateDataKeyPairRequestParams = {
    xAmzTarget: XAmzTargetGenerateDataKeyPair;
  };

  export class GenerateDataKeyPairError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateDataKeyPairError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GenerateDataKeyPairWithoutPlaintextRequestParams = {
    xAmzTarget: XAmzTargetGenerateDataKeyPairWithoutPlaintext;
  };

  export class GenerateDataKeyPairWithoutPlaintextError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateDataKeyPairWithoutPlaintextError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GenerateDataKeyWithoutPlaintextRequestParams = {
    xAmzTarget: XAmzTargetGenerateDataKeyWithoutPlaintext;
  };

  export class GenerateDataKeyWithoutPlaintextError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateDataKeyWithoutPlaintextError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GenerateMacRequestParams = {
    xAmzTarget: XAmzTargetGenerateMac;
  };

  export class GenerateMacError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateMacError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GenerateRandomRequestParams = {
    xAmzTarget: XAmzTargetGenerateRandom;
  };

  export class GenerateRandomError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateRandomError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetKeyLastUsageRequestParams = {
    xAmzTarget: XAmzTargetGetKeyLastUsage;
  };

  export class GetKeyLastUsageError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetKeyLastUsageError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetKeyRotationStatusRequestParams = {
    xAmzTarget: XAmzTargetGetKeyRotationStatus;
  };

  export class GetKeyRotationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetKeyRotationStatusError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetParametersForImportRequestParams = {
    xAmzTarget: XAmzTargetGetParametersForImport;
  };

  export class GetParametersForImportError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetParametersForImportError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetPublicKeyRequestParams = {
    xAmzTarget: XAmzTargetGetPublicKey;
  };

  export class GetPublicKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPublicKeyError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ImportKeyMaterialRequestParams = {
    xAmzTarget: XAmzTargetImportKeyMaterial;
  };

  export class ImportKeyMaterialError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportKeyMaterialError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListAliasesRequestParams = {
    xAmzTarget: XAmzTargetListAliases;
  };

  export class ListAliasesError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAliasesError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListResourceTagsRequestParams = {
    xAmzTarget: XAmzTargetListResourceTags;
  };

  export class ListResourceTagsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListRetirableGrantsRequestParams = {
    xAmzTarget: XAmzTargetListRetirableGrants;
  };

  export class ListRetirableGrantsError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRetirableGrantsError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ReEncrypt2Request = {
    xAmzTarget: XAmzTargetReEncrypt;
  };

  export class ReEncrypt2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReEncrypt2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ScheduleKeyDeletion2Request = {
    xAmzTarget: XAmzTargetScheduleKeyDeletion;
  };

  export class ScheduleKeyDeletion2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ScheduleKeyDeletion2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type Sign2Request = {
    xAmzTarget: XAmzTargetSign;
  };

  export class Sign2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Sign2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateKeyDescriptionRequestParams = {
    xAmzTarget: XAmzTargetUpdateKeyDescription;
  };

  export class UpdateKeyDescriptionError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateKeyDescriptionError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePrimaryRegionRequestParams = {
    xAmzTarget: XAmzTargetUpdatePrimaryRegion;
  };

  export class UpdatePrimaryRegionError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePrimaryRegionError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type Verify2Request = {
    xAmzTarget: XAmzTargetVerify;
  };

  export class Verify2Error extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Verify2Error> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type VerifyMac2Request = {
    xAmzTarget: XAmzTargetVerifyMac;
  };

  export class VerifyMac2Error extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifyMac2Error> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
