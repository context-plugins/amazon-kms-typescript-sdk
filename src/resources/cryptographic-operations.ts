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
import { xAmzTargetDecryptSchema, type XAmzTargetDecrypt } from "../models/xamz-target-decrypt.js";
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
  xAmzTargetGenerateDataKeySchema,
  type XAmzTargetGenerateDataKey,
} from "../models/xamz-target-generate-data-key.js";
import { xAmzTargetReEncryptSchema, type XAmzTargetReEncrypt } from "../models/xamz-target-re-encrypt.js";
import { xAmzTargetSignSchema, type XAmzTargetSign } from "../models/xamz-target-sign.js";
import { xAmzTargetVerifyMacSchema, type XAmzTargetVerifyMac } from "../models/xamz-target-verify-mac.js";
import { xAmzTargetVerifySchema, type XAmzTargetVerify } from "../models/xamz-target-verify.js";
import type { Servers } from "../servers.js";

export class CryptographicOperations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link CryptographicOperations.DecapsulateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  decapsulate(
    request: CryptographicOperations.DecapsulateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.DecapsulateError> {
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
        errorFactory: CryptographicOperations.DecapsulateError,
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
   * @throws {@link CryptographicOperations.DecryptError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  decrypt(
    request: CryptographicOperations.DecryptRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.DecryptError> {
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
        errorFactory: CryptographicOperations.DecryptError,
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
   * @throws {@link CryptographicOperations.DeriveSharedSecretError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deriveSharedSecret(
    request: CryptographicOperations.DeriveSharedSecretRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.DeriveSharedSecretError> {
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
        errorFactory: CryptographicOperations.DeriveSharedSecretError,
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
   * @throws {@link CryptographicOperations.EncapsulateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  encapsulate(
    request: CryptographicOperations.EncapsulateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.EncapsulateError> {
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
        errorFactory: CryptographicOperations.EncapsulateError,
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
   * @throws {@link CryptographicOperations.EncryptError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  encrypt(
    request: CryptographicOperations.EncryptRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.EncryptError> {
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
        errorFactory: CryptographicOperations.EncryptError,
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
   * @throws {@link CryptographicOperations.GenerateDataKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateDataKey(
    request: CryptographicOperations.GenerateDataKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.GenerateDataKeyError> {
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
        errorFactory: CryptographicOperations.GenerateDataKeyError,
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
   * @throws {@link CryptographicOperations.ReEncryptError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  reEncrypt(
    request: CryptographicOperations.ReEncryptRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.ReEncryptError> {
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
        errorFactory: CryptographicOperations.ReEncryptError,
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
   * @throws {@link CryptographicOperations.SignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sign(
    request: CryptographicOperations.SignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.SignError> {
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
        errorFactory: CryptographicOperations.SignError,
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
   * @throws {@link CryptographicOperations.VerifyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verify(
    request: CryptographicOperations.VerifyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.VerifyError> {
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
        errorFactory: CryptographicOperations.VerifyError,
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
   * @throws {@link CryptographicOperations.VerifyMacError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyMac(
    request: CryptographicOperations.VerifyMacRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CryptographicOperations.VerifyMacError> {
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
        errorFactory: CryptographicOperations.VerifyMacError,
      },
      options,
    );
  }
}

export namespace CryptographicOperations {
  export type DecapsulateRequestParams = {
    xAmzTarget: XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi;
  };

  export class DecapsulateError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DecapsulateError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DecryptRequestParams = {
    xAmzTarget: XAmzTargetDecrypt;
  };

  export class DecryptError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DecryptError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeriveSharedSecretRequestParams = {
    xAmzTarget: XAmzTargetDeriveSharedSecret;
  };

  export class DeriveSharedSecretError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeriveSharedSecretError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type EncapsulateRequestParams = {
    xAmzTarget: XAmzTargetEncapsulate;
  };

  export class EncapsulateError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EncapsulateError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type EncryptRequestParams = {
    xAmzTarget: XAmzTargetEncrypt;
  };

  export class EncryptError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EncryptError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GenerateDataKeyRequestParams = {
    xAmzTarget: XAmzTargetGenerateDataKey;
  };

  export class GenerateDataKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateDataKeyError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ReEncryptRequestParams = {
    xAmzTarget: XAmzTargetReEncrypt;
  };

  export class ReEncryptError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReEncryptError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SignRequestParams = {
    xAmzTarget: XAmzTargetSign;
  };

  export class SignError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SignError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type VerifyRequestParams = {
    xAmzTarget: XAmzTargetVerify;
  };

  export class VerifyError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifyError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type VerifyMacRequestParams = {
    xAmzTarget: XAmzTargetVerifyMac;
  };

  export class VerifyMacError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifyMacError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
