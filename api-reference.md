# Reference

> Source: [AmazonKmsClient](src/client.ts)

## Alias

> Source: [Alias](src/resources/alias.ts)

<details>
<summary><code>createAlias(request: Alias.CreateAliasRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Alias.CreateAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a friendly name for a KMS key. Adding, deleting, or updating an alias can allow or deny permission to the KMS key. For details, see ABAC for KMS in the Key Management Service Developer Guide. You can use an alias to identify a KMS key in the KMS console, in the DescribeKey operation and in cryptographic operations, such as Encrypt and GenerateDataKey. You can also change the KMS key that's associated with the alias (UpdateAlias) or delete the alias (DeleteAlias) at any time. These operations don't affect the underlying KMS key. You can associate the alias with any customer managed key in the same Amazon Web Services Region. Each alias is associated with only one KMS key at a time, but a KMS key can have multiple aliases. A valid KMS key is required. You can't create an alias without a KMS key. The alias must be unique in the account and Region, but you can have aliases with the same name in different Regions. For detailed information about aliases, see Aliases in KMS in the Key Management Service Developer Guide. This operation does not return a response. To get the alias that you created, use the ListAliases operation. The KMS key that you use for this operation must be in

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alias.createAlias({ xAmzTarget: XAmzTarget.TrentServiceCreateAlias });
} catch (err) {
  // TODO: Handle 'err' of type Alias.CreateAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alias
  .createAlias({ xAmzTarget: XAmzTarget.TrentServiceCreateAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alias.createAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alias.CreateAliasError](src/resources/alias.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alias.createAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alias.CreateAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAlias(request: Alias.DeleteAliasRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Alias.DeleteAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified alias. Adding, deleting, or updating an alias can allow or deny permission to the KMS key. For details, see ABAC for KMS in the Key Management Service Developer Guide. Because an alias is not a property of a KMS key, you can delete and change the aliases of a KMS key without affecting the KMS key. Also, aliases do not appear in the response from the DescribeKey operation. To get the aliases of all KMS keys, use the ListAliases operation. Each KMS key can have multiple aliases. To change the alias of a KMS key, use DeleteAlias to delete the current alias and CreateAlias to create a new alias. To associate an existing alias with a different KMS key, call UpdateAlias. Cross-account use: No. You cannot perform this operation on an alias in a different Amazon Web Services account. Required permissions kms:DeleteAlias on the alias (IAM policy). kms:DeleteAlias on the KMS key (key policy). For details, see Controlling access to aliases in the Key Management Service Developer Guide. Related operations: CreateAlias ListAliases UpdateAlias Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alias.deleteAlias({ xAmzTarget: XAmzTargetDeleteAlias.TrentServiceDeleteAlias });
} catch (err) {
  // TODO: Handle 'err' of type Alias.DeleteAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alias
  .deleteAlias({ xAmzTarget: XAmzTargetDeleteAlias.TrentServiceDeleteAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAlias](src/models/xamz-target-delete-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alias.deleteAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alias.DeleteAliasError](src/resources/alias.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alias.deleteAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alias.DeleteAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAlias(request: Alias.UpdateAliasRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Alias.UpdateAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates an existing KMS alias with a different KMS key. Each alias is associated with only one KMS key at a time, although a KMS key can have multiple aliases. The alias and the KMS key must be in the same Amazon Web Services account and Region. Adding, deleting, or updating an alias can allow or deny permission to the KMS key. For details, see ABAC for KMS in the Key Management Service Developer Guide. The current and new KMS key must be the same type (both symmetric or both asymmetric or both HMAC), and they must have the same key usage. This restriction prevents errors in code that uses aliases. If you must assign an alias to a different type of KMS key, use DeleteAlias to delete the old alias and CreateAlias to create a new alias. You cannot use UpdateAlias to change an alias name. To change an alias name, use DeleteAlias to delete the old alias and CreateAlias to create a new alias. Because an alias is not a property of a KMS key, you can create, update, and delete the aliases of a KMS key without affecting the KMS key. Also, aliases do not appear in the response from the DescribeKey operation. To get the aliases of all KMS keys in the account, use the ListAliases operation

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alias.updateAlias({ xAmzTarget: XAmzTargetUpdateAlias.TrentServiceUpdateAlias });
} catch (err) {
  // TODO: Handle 'err' of type Alias.UpdateAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alias
  .updateAlias({ xAmzTarget: XAmzTargetUpdateAlias.TrentServiceUpdateAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAlias](src/models/xamz-target-update-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alias.updateAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alias.UpdateAliasError](src/resources/alias.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alias.updateAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alias.UpdateAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CryptographicOperations

> Source: [CryptographicOperations](src/resources/cryptographic-operations.ts)

<details>
<summary><code>decapsulate(request: CryptographicOperations.DecapsulateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.DecapsulateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Recovers the shared secret that was encapsulated with the public key of an ML-KEM KMS key. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. For an example of how two parties establish a shared secret over an insecure channel using ML-KEM, see ML-KEM keys in KMS in the Key Management Service Developer Guide. The Decapsulate operation is not available in China Regions. Decapsulate returns the shared secret as a 32-byte value. You can use it directly as key material, or run it through a key derivation function to derive multiple keys and nonces. Decapsulate returns an InvalidCiphertextException when the length of the SharedSecretCiphertextBlob is inconsistent with the ML-KEM key spec. In all other cases, Decapsulate returns a 32-byte pseudo-random value. This is true even when the SharedSecretCiphertextBlob was created using a different ML-KEM key or altered from its original value. This behavior is a security feature called implicit rejection that helps protect against chosen-ciphertext attacks. Because a response does not indicate that the ciphertext

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.decapsulate({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi.TrentServiceDecapsulate,
  });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.DecapsulateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .decapsulate({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi.TrentServiceDecapsulate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi](src/models/xamz-target-aws-key-management-service-cryptographic-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.decapsulate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.DecapsulateError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.decapsulate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.DecapsulateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>decrypt(request: CryptographicOperations.DecryptRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.DecryptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Decrypts ciphertext that was encrypted by a KMS key using any of the following operations: Encrypt GenerateDataKey GenerateDataKeyPair GenerateDataKeyWithoutPlaintext GenerateDataKeyPairWithoutPlaintext You can use this operation to decrypt ciphertext that was encrypted under a symmetric encryption KMS key or an asymmetric encryption KMS key. When the KMS key is asymmetric, you must specify the KMS key and the encryption algorithm that was used to encrypt the ciphertext. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. The Decrypt operation also decrypts ciphertext that was encrypted outside of KMS by the public key in an KMS asymmetric KMS key. However, it cannot decrypt symmetric ciphertext produced by other libraries, such as the Amazon Web Services Encryption SDK or Amazon S3 client-side encryption. These libraries return a ciphertext format that is incompatible with KMS. If the ciphertext was encrypted under a symmetric encryption KMS key, the KeyId parameter is optional. KMS can get this information from metadata that it adds to the symmetric ciphertext blob. This feature adds durability to your implementation b

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.decrypt({ xAmzTarget: XAmzTargetDecrypt.TrentServiceDecrypt });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.DecryptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .decrypt({ xAmzTarget: XAmzTargetDecrypt.TrentServiceDecrypt })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDecrypt](src/models/xamz-target-decrypt.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.decrypt(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.DecryptError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.decrypt(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.DecryptError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deriveSharedSecret(request: CryptographicOperations.DeriveSharedSecretRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.DeriveSharedSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Derives a shared secret using a key agreement algorithm. You must use an asymmetric NIST-standard elliptic curve (ECC) or SM2 (China Regions only) KMS key pair with a KeyUsage value of KEY_AGREEMENT to call DeriveSharedSecret. DeriveSharedSecret uses the Elliptic Curve Cryptography Cofactor Diffie-Hellman Primitive (ECDH) to establish a key agreement between two peers by deriving a shared secret from their elliptic curve public-private key pairs. You can use the raw shared secret that DeriveSharedSecret returns to derive a symmetric key that can encrypt and decrypt data that is sent between the two peers, or that can generate and verify HMACs. KMS recommends that you follow NIST recommendations for key derivation when using the raw shared secret to derive a symmetric key. The following workflow demonstrates how to establish key agreement over an insecure communication channel using DeriveSharedSecret. Alice calls CreateKey to create an asymmetric KMS key pair with a KeyUsage value of KEY_AGREEMENT. The asymmetric KMS key must use a NIST-standard elliptic curve (ECC) or SM2 (China Regions only) key spec. Bob creates an elliptic curve key pair. Bob can call CreateKey to create an asy

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.deriveSharedSecret({
    xAmzTarget: XAmzTargetDeriveSharedSecret.TrentServiceDeriveSharedSecret,
  });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.DeriveSharedSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .deriveSharedSecret({ xAmzTarget: XAmzTargetDeriveSharedSecret.TrentServiceDeriveSharedSecret })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeriveSharedSecret](src/models/xamz-target-derive-shared-secret.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.deriveSharedSecret(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.DeriveSharedSecretError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.deriveSharedSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.DeriveSharedSecretError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>encapsulate(request: CryptographicOperations.EncapsulateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.EncapsulateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a shared secret and its encapsulated (ciphertext) form using the public key of an ML-KEM KMS key pair. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. For an example of how two parties establish a shared secret over an insecure channel using ML-KEM, see ML-KEM keys in KMS in the Key Management Service Developer Guide. The Encapsulate operation is not available in China Regions. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: Yes. To perform this operation with a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN in the value of the KeyId parameter. Required permissions: kms:Encapsulate (key policy) Related operations: Decapsulate DeriveSharedSecret CreateKey GetPublicKey DescribeKey Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.encapsulate({
    xAmzTarget: XAmzTargetEncapsulate.TrentServiceEncapsulate,
  });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.EncapsulateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .encapsulate({ xAmzTarget: XAmzTargetEncapsulate.TrentServiceEncapsulate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEncapsulate](src/models/xamz-target-encapsulate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.encapsulate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.EncapsulateError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.encapsulate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.EncapsulateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>encrypt(request: CryptographicOperations.EncryptRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.EncryptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Encrypts plaintext of up to 4,096 bytes using a KMS key. You can use a symmetric or asymmetric KMS key with a KeyUsage of ENCRYPT_DECRYPT. You can use this operation to encrypt small amounts of arbitrary data, such as a personal identifier or database password, or other sensitive information. You don't need to use the Encrypt operation to encrypt a data key. The GenerateDataKey and GenerateDataKeyPair operations return a plaintext data key and an encrypted copy of that data key. If you use a symmetric encryption KMS key, you can use an encryption context to add additional security to your encryption operation. If you specify an EncryptionContext when encrypting data, you must specify the same encryption context (a case-sensitive exact match) when decrypting the data. Otherwise, the request to decrypt fails with an InvalidCiphertextException. For more information, see Encryption Context in the Key Management Service Developer Guide. If you specify an asymmetric KMS key, you must also specify the encryption algorithm. The algorithm must be compatible with the KMS key spec. When you use an asymmetric KMS key to encrypt or reencrypt data, be sure to record the KMS key and encryption al

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.encrypt({ xAmzTarget: XAmzTargetEncrypt.TrentServiceEncrypt });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.EncryptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .encrypt({ xAmzTarget: XAmzTargetEncrypt.TrentServiceEncrypt })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEncrypt](src/models/xamz-target-encrypt.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.encrypt(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.EncryptError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.encrypt(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.EncryptError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateDataKey(request: CryptographicOperations.GenerateDataKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.GenerateDataKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a unique symmetric data key for use outside of KMS. This operation returns a plaintext copy of the data key and a copy that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the plaintext key are random; they are not related to the caller or the KMS key. You can use the plaintext key to encrypt your data outside of KMS and store the encrypted data key with the encrypted data. To generate a data key, specify the symmetric encryption KMS key that will be used to encrypt the data key. You cannot use an asymmetric KMS key to encrypt data keys. To get the type of your KMS key, use the DescribeKey operation. You must also specify the length of the data key. Use either the KeySpec or NumberOfBytes parameters (but not both). For 128-bit and 256-bit data keys, use the KeySpec parameter. To generate a 128-bit SM4 data key (China Regions only), specify a KeySpec value of AES_128 or a NumberOfBytes value of 16. The symmetric encryption key used in China Regions to encrypt your data key is an SM4 encryption key. To get only an encrypted copy of the data key, use GenerateDataKeyWithoutPlaintext. To generate an asymmetric data key pair, use the GenerateDataK

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.generateDataKey({
    xAmzTarget: XAmzTargetGenerateDataKey.TrentServiceGenerateDataKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.GenerateDataKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .generateDataKey({ xAmzTarget: XAmzTargetGenerateDataKey.TrentServiceGenerateDataKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGenerateDataKey](src/models/xamz-target-generate-data-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.generateDataKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.GenerateDataKeyError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.generateDataKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.GenerateDataKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reEncrypt(request: CryptographicOperations.ReEncryptRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.ReEncryptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Decrypts ciphertext and then reencrypts it entirely within KMS. You can use this operation to change the KMS key under which data is encrypted, such as when you manually rotate a KMS key or change the KMS key that protects a ciphertext. You can also use it to reencrypt ciphertext under the same KMS key, such as to change the encryption context of a ciphertext. The ReEncrypt operation can decrypt ciphertext that was encrypted by using a KMS key in an KMS operation, such as Encrypt or GenerateDataKey. It can also decrypt ciphertext that was encrypted by using the public key of an asymmetric KMS key outside of KMS. However, it cannot decrypt ciphertext produced by other libraries, such as the Amazon Web Services Encryption SDK or Amazon S3 client-side encryption. These libraries return a ciphertext format that is incompatible with KMS. When you use the ReEncrypt operation, you need to provide information for the decrypt operation and the subsequent encrypt operation. If your ciphertext was encrypted under an asymmetric KMS key, you must use the SourceKeyId parameter to identify the KMS key that encrypted the ciphertext. You must also supply the encryption algorithm that was used. This

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.reEncrypt({ xAmzTarget: XAmzTargetReEncrypt.TrentServiceReEncrypt });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.ReEncryptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .reEncrypt({ xAmzTarget: XAmzTargetReEncrypt.TrentServiceReEncrypt })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReEncrypt](src/models/xamz-target-re-encrypt.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.reEncrypt(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.ReEncryptError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.reEncrypt(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.ReEncryptError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sign(request: CryptographicOperations.SignRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.SignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a digital signature for a message or message digest by using the private key in an asymmetric signing KMS key. To verify the signature, use the Verify operation, or use the public key in the same asymmetric KMS key outside of KMS. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. Digital signatures are generated and verified by using asymmetric key pair, such as an RSA, ECC, or ML-DSA pair that is represented by an asymmetric KMS key. The key owner (or an authorized user) uses their private key to sign a message. Anyone with the public key can verify that the message was signed with that particular private key and that the message hasn't changed since it was signed. To use the Sign operation, provide the following information: Use the KeyId parameter to identify an asymmetric KMS key with a KeyUsage value of SIGN_VERIFY. To get the KeyUsage value of a KMS key, use the DescribeKey operation. The caller must have kms:Sign permission on the KMS key. Use the Message parameter to specify the message or message digest to sign. You can submit messages of up to 4096 bytes. To sign a larger message, generate a hash dige

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.sign({ xAmzTarget: XAmzTargetSign.TrentServiceSign });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.SignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .sign({ xAmzTarget: XAmzTargetSign.TrentServiceSign })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSign](src/models/xamz-target-sign.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.sign(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.SignError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.sign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.SignError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verify(request: CryptographicOperations.VerifyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.VerifyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verifies a digital signature that was generated by the Sign operation. Verification confirms that an authorized user signed the message with the specified KMS key and signing algorithm, and the message hasn't changed since it was signed. If the signature is verified, the value of the SignatureValid field in the response is True. If the signature verification fails, the Verify operation fails with an KMSInvalidSignatureException exception. A digital signature is generated by using the private key in an asymmetric KMS key. The signature is verified by using the public key in the same asymmetric KMS key. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. To use the Verify operation, specify the same asymmetric KMS key, message, and signing algorithm that were used to produce the signature. The message type does not need to be the same as the one used for signing, but it must indicate whether the value of the Message parameter should be hashed as part of the verification process. You can also verify the digital signature by using the public key of the KMS key outside of KMS. Use the GetPublicKey operation to download the pu

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.verify({ xAmzTarget: XAmzTargetVerify.TrentServiceVerify });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.VerifyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .verify({ xAmzTarget: XAmzTargetVerify.TrentServiceVerify })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerify](src/models/xamz-target-verify.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.verify(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.VerifyError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.verify(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.VerifyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyMac(request: CryptographicOperations.VerifyMacRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CryptographicOperations.VerifyMacError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verifies the hash-based message authentication code (HMAC) for a specified message, HMAC KMS key, and MAC algorithm. To verify the HMAC, VerifyMac computes an HMAC using the message, HMAC KMS key, and MAC algorithm that you specify, and compares the computed HMAC to the HMAC that you specify. If the HMACs are identical, the verification succeeds; otherwise, it fails. Verification indicates that the message hasn't changed since the HMAC was calculated, and the specified key was used to generate and verify the HMAC. HMAC KMS keys and the HMAC algorithms that KMS uses conform to industry standards defined in RFC 2104. This operation is part of KMS support for HMAC KMS keys. For details, see HMAC keys in KMS in the Key Management Service Developer Guide. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: Yes. To perform this operation with a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN in the value of the KeyId parameter. Required permissions: kms:VerifyMac (key policy) Related operations: GenerateMac Eventual cons

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cryptographicOperations.verifyMac({ xAmzTarget: XAmzTargetVerifyMac.TrentServiceVerifyMac });
} catch (err) {
  // TODO: Handle 'err' of type CryptographicOperations.VerifyMacError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cryptographicOperations
  .verifyMac({ xAmzTarget: XAmzTargetVerifyMac.TrentServiceVerifyMac })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerifyMac](src/models/xamz-target-verify-mac.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cryptographicOperations.verifyMac(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CryptographicOperations.VerifyMacError](src/resources/cryptographic-operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cryptographicOperations.verifyMac(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CryptographicOperations.VerifyMacError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomKeyStore

> Source: [CustomKeyStore](src/resources/custom-key-store.ts)

<details>
<summary><code>connectCustomKeyStore(request: CustomKeyStore.ConnectCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CustomKeyStore.ConnectCustomKeyStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Connects or reconnects a custom key store to its backing key store. For an CloudHSM key store, ConnectCustomKeyStore connects the key store to its associated CloudHSM cluster. For an external key store, ConnectCustomKeyStore connects the key store to the external key store proxy that communicates with your external key manager. The custom key store must be connected before you can create KMS keys in the key store or use the KMS keys it contains. You can disconnect and reconnect a custom key store at any time. The connection process for a custom key store can take an extended amount of time to complete. This operation starts the connection process, but it does not wait for it to complete. When it succeeds, this operation quickly returns an HTTP 200 response and a JSON object with no properties. However, this response does not indicate that the custom key store is connected. To get the connection state of the custom key store, use the DescribeCustomKeyStores operation. This operation is part of the custom key stores feature in KMS, which combines the convenience and extensive integration of KMS with the isolation and control of a key store that you own and manage. The ConnectCustomKe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.customKeyStore.connectCustomKeyStore({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi.TrentServiceConnectCustomKeyStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type CustomKeyStore.ConnectCustomKeyStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customKeyStore
  .connectCustomKeyStore({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi.TrentServiceConnectCustomKeyStore,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi](src/models/xamz-target-aws-key-management-service-custom-key-store-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customKeyStore.connectCustomKeyStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CustomKeyStore.ConnectCustomKeyStoreError](src/resources/custom-key-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customKeyStore.connectCustomKeyStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CustomKeyStore.ConnectCustomKeyStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCustomKeyStore(request: CustomKeyStore.CreateCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CustomKeyStore.CreateCustomKeyStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a custom key store backed by a key store that you own and manage. When you use a KMS key in a custom key store for a cryptographic operation, the cryptographic operation is actually performed in your key store using your keys. KMS supports CloudHSM key stores backed by an CloudHSM cluster and external key stores backed by an external key store proxy and external key manager outside of Amazon Web Services. This operation is part of the custom key stores feature in KMS, which combines the convenience and extensive integration of KMS with the isolation and control of a key store that you own and manage. Before you create the custom key store, the required elements must be in place and operational. We recommend that you use the test tools that KMS provides to verify the configuration your external key store proxy. For details about the required elements and verification tests, see Assemble the prerequisites (for CloudHSM key stores) or Assemble the prerequisites (for external key stores) in the Key Management Service Developer Guide. To create a custom key store, use the following parameters. To create an CloudHSM key store, specify the CustomKeyStoreName, CloudHsmClusterId, Ke

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.customKeyStore.createCustomKeyStore({
    xAmzTarget: XAmzTargetCreateCustomKeyStore.TrentServiceCreateCustomKeyStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type CustomKeyStore.CreateCustomKeyStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customKeyStore
  .createCustomKeyStore({ xAmzTarget: XAmzTargetCreateCustomKeyStore.TrentServiceCreateCustomKeyStore })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCustomKeyStore](src/models/xamz-target-create-custom-key-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customKeyStore.createCustomKeyStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CustomKeyStore.CreateCustomKeyStoreError](src/resources/custom-key-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customKeyStore.createCustomKeyStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CustomKeyStore.CreateCustomKeyStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCustomKeyStore(request: CustomKeyStore.DeleteCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CustomKeyStore.DeleteCustomKeyStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a custom key store. This operation does not affect any backing elements of the custom key store. It does not delete the CloudHSM cluster that is associated with an CloudHSM key store, or affect any users or keys in the cluster. For an external key store, it does not affect the external key store proxy, external key manager, or any external keys. This operation is part of the custom key stores feature in KMS, which combines the convenience and extensive integration of KMS with the isolation and control of a key store that you own and manage. The custom key store that you delete cannot contain any KMS keys. Before deleting the key store, verify that you will never need to use any of the KMS keys in the key store for any cryptographic operations. Then, use ScheduleKeyDeletion to delete the KMS keys from the key store. After the required waiting period expires and all KMS keys are deleted from the custom key store, use DisconnectCustomKeyStore to disconnect the key store from KMS. Then, you can delete the custom key store. For keys in an CloudHSM key store, the ScheduleKeyDeletion operation makes a best effort to delete the key material from the associated cluster. However, you

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.customKeyStore.deleteCustomKeyStore({
    xAmzTarget: XAmzTargetDeleteCustomKeyStore.TrentServiceDeleteCustomKeyStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type CustomKeyStore.DeleteCustomKeyStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customKeyStore
  .deleteCustomKeyStore({ xAmzTarget: XAmzTargetDeleteCustomKeyStore.TrentServiceDeleteCustomKeyStore })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCustomKeyStore](src/models/xamz-target-delete-custom-key-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customKeyStore.deleteCustomKeyStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CustomKeyStore.DeleteCustomKeyStoreError](src/resources/custom-key-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customKeyStore.deleteCustomKeyStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CustomKeyStore.DeleteCustomKeyStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCustomKeyStores(request: CustomKeyStore.DescribeCustomKeyStoresRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CustomKeyStore.DescribeCustomKeyStoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about custom key stores in the account and Region. This operation is part of the custom key stores feature in KMS, which combines the convenience and extensive integration of KMS with the isolation and control of a key store that you own and manage. By default, this operation returns information about all custom key stores in the account and Region. To get only information about a particular custom key store, use either the CustomKeyStoreName or CustomKeyStoreId parameter (but not both). To determine whether the custom key store is connected to its CloudHSM cluster or external key store proxy, use the ConnectionState element in the response. If an attempt to connect the custom key store failed, the ConnectionState value is FAILED and the ConnectionErrorCode element in the response indicates the cause of the failure. For help interpreting the ConnectionErrorCode, see CustomKeyStoresListEntry. Custom key stores have a DISCONNECTED connection state if the key store has never been connected or you used the DisconnectCustomKeyStore operation to disconnect it. Otherwise, the connection state is CONNECTED. If your custom key store connection state is CONNECTED but you are

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.customKeyStore.describeCustomKeyStores({
    xAmzTarget: XAmzTargetDescribeCustomKeyStores.TrentServiceDescribeCustomKeyStores,
  });
} catch (err) {
  // TODO: Handle 'err' of type CustomKeyStore.DescribeCustomKeyStoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customKeyStore
  .describeCustomKeyStores({
    xAmzTarget: XAmzTargetDescribeCustomKeyStores.TrentServiceDescribeCustomKeyStores,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeCustomKeyStores](src/models/xamz-target-describe-custom-key-stores.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customKeyStore.describeCustomKeyStores(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CustomKeyStore.DescribeCustomKeyStoresError](src/resources/custom-key-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customKeyStore.describeCustomKeyStores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CustomKeyStore.DescribeCustomKeyStoresError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disconnectCustomKeyStore(request: CustomKeyStore.DisconnectCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CustomKeyStore.DisconnectCustomKeyStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disconnects the custom key store from its backing key store. This operation disconnects an CloudHSM key store from its associated CloudHSM cluster or disconnects an external key store from the external key store proxy that communicates with your external key manager. This operation is part of the custom key stores feature in KMS, which combines the convenience and extensive integration of KMS with the isolation and control of a key store that you own and manage. While a custom key store is disconnected, you can manage the custom key store and its KMS keys, but you cannot create or use its KMS keys. You can reconnect the custom key store at any time. While a custom key store is disconnected, all attempts to create KMS keys in the custom key store or to use existing KMS keys in cryptographic operations will fail. This action can prevent users from storing and accessing sensitive data. When you disconnect a custom key store, its ConnectionState changes to Disconnected. To find the connection state of a custom key store, use the DescribeCustomKeyStores operation. To reconnect a custom key store, use the ConnectCustomKeyStore operation. If the operation succeeds, it returns a JSON objec

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.customKeyStore.disconnectCustomKeyStore({
    xAmzTarget: XAmzTargetDisconnectCustomKeyStore.TrentServiceDisconnectCustomKeyStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type CustomKeyStore.DisconnectCustomKeyStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customKeyStore
  .disconnectCustomKeyStore({
    xAmzTarget: XAmzTargetDisconnectCustomKeyStore.TrentServiceDisconnectCustomKeyStore,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisconnectCustomKeyStore](src/models/xamz-target-disconnect-custom-key-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customKeyStore.disconnectCustomKeyStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CustomKeyStore.DisconnectCustomKeyStoreError](src/resources/custom-key-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customKeyStore.disconnectCustomKeyStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CustomKeyStore.DisconnectCustomKeyStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCustomKeyStore(request: CustomKeyStore.UpdateCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CustomKeyStore.UpdateCustomKeyStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the properties of a custom key store. You can use this operation to change the properties of an CloudHSM key store or an external key store. Use the required CustomKeyStoreId parameter to identify the custom key store. Use the remaining optional parameters to change its properties. This operation does not return any property values. To verify the updated property values, use the DescribeCustomKeyStores operation. This operation is part of the custom key stores feature in KMS, which combines the convenience and extensive integration of KMS with the isolation and control of a key store that you own and manage. When updating the properties of an external key store, verify that the updated settings connect your key store, via the external key store proxy, to the same external key manager as the previous settings, or to a backup or snapshot of the external key manager with the same cryptographic keys. If the updated connection settings fail, you can fix them and retry, although an extended delay might disrupt Amazon Web Services services. However, if KMS permanently loses its access to cryptographic keys, ciphertext encrypted under those keys is unrecoverable. For external key s

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.customKeyStore.updateCustomKeyStore({
    xAmzTarget: XAmzTargetUpdateCustomKeyStore.TrentServiceUpdateCustomKeyStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type CustomKeyStore.UpdateCustomKeyStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customKeyStore
  .updateCustomKeyStore({ xAmzTarget: XAmzTargetUpdateCustomKeyStore.TrentServiceUpdateCustomKeyStore })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCustomKeyStore](src/models/xamz-target-update-custom-key-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customKeyStore.updateCustomKeyStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CustomKeyStore.UpdateCustomKeyStoreError](src/resources/custom-key-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customKeyStore.updateCustomKeyStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CustomKeyStore.UpdateCustomKeyStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Grant

> Source: [Grant](src/resources/grant.ts)

<details>
<summary><code>createGrant(request: Grant.CreateGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Grant.CreateGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a grant to a KMS key. A grant is a policy instrument that allows Amazon Web Services principals to use KMS keys in cryptographic operations. It also can allow them to view a KMS key (DescribeKey) and create and manage grants. When authorizing access to a KMS key, grants are considered along with key policies and IAM policies. Grants are often used for temporary permissions because you can create one, use its permissions, and delete it without changing your key policies or IAM policies. You can create a grant for an Amazon Web Services principal (IAM user, IAM role, or Amazon Web Services account) by specifying the GranteePrincipal parameter. You can also create a grant for an Amazon Web Services service principal by specifying the GranteeServicePrincipal parameter. For detailed information about grants, including grant terminology, see Grants in KMS in the Key Management Service Developer Guide . For examples of creating grants in several programming languages, see Use CreateGrant with an Amazon Web Services SDK or CLI. The CreateGrant operation returns a GrantToken and a GrantId. When you create, retire, or revoke a grant, there might be a brief delay, usually less than five 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.grant.createGrant({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceGrantApi.TrentServiceCreateGrant,
  });
} catch (err) {
  // TODO: Handle 'err' of type Grant.CreateGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.grant
  .createGrant({ xAmzTarget: XAmzTargetAwsKeyManagementServiceGrantApi.TrentServiceCreateGrant })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKeyManagementServiceGrantApi](src/models/xamz-target-aws-key-management-service-grant-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.grant.createGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Grant.CreateGrantError](src/resources/grant.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.grant.createGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Grant.CreateGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGrants(request: Grant.ListGrantsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Grant.ListGrantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of all grants for the specified KMS key. You must specify the KMS key in all requests. You can filter the grant list by grant ID, grantee principal, or grantee service principal. For detailed information about grants, including grant terminology, see Grants in KMS in the Key Management Service Developer Guide . For examples of creating grants in several programming languages, see Use CreateGrant with an Amazon Web Services SDK or CLI. When a grant is created with the GranteePrincipal field, the ListGrants response usually contains the user or role designated as the grantee principal in the grant. However, if the grantee principal is an Amazon Web Services service, the GranteePrincipal field contains an Amazon Web Services service principal, which might correspond to several different grantee principals, such as an IAM user, IAM role, or Amazon Web Services account. When a grant is created with the GranteeServicePrincipal field, the ListGrants response always includes a GranteeServicePrincipal that indicates the grantee is actually an Amazon Web Services service principal. Cross-account use: Yes. To perform this operation on a KMS key in a different Amazon Web Services a

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.grant.listGrants({ xAmzTarget: XAmzTargetListGrants.TrentServiceListGrants });
} catch (err) {
  // TODO: Handle 'err' of type Grant.ListGrantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.grant
  .listGrants({ xAmzTarget: XAmzTargetListGrants.TrentServiceListGrants })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGrants](src/models/xamz-target-list-grants.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.grant.listGrants(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Grant.ListGrantsError](src/resources/grant.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.grant.listGrants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Grant.ListGrantsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retireGrant(request: Grant.RetireGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Grant.RetireGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a grant. Typically, you retire a grant when you no longer need its permissions. To identify the grant to retire, use a grant token, or both the grant ID and a key identifier (key ID or key ARN) of the KMS key. The CreateGrant operation returns both values. This operation can be called by the retiring principal for a grant, by the grantee principal if the grant allows the RetireGrant operation, and by the Amazon Web Services account in which the grant is created. It can also be called by principals to whom permission for retiring a grant is delegated. For detailed information about grants, including grant terminology, see Grants in KMS in the Key Management Service Developer Guide . For examples of creating grants in several programming languages, see Use CreateGrant with an Amazon Web Services SDK or CLI. Cross-account use: Yes. You can retire a grant on a KMS key in a different Amazon Web Services account. Required permissions: Permission to retire a grant is determined primarily by the grant. For details, see Retiring and revoking grants in the Key Management Service Developer Guide. Related operations: CreateGrant ListGrants ListRetirableGrants RevokeGrant Eventual consi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.grant.retireGrant({ xAmzTarget: XAmzTargetRetireGrant.TrentServiceRetireGrant });
} catch (err) {
  // TODO: Handle 'err' of type Grant.RetireGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.grant
  .retireGrant({ xAmzTarget: XAmzTargetRetireGrant.TrentServiceRetireGrant })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRetireGrant](src/models/xamz-target-retire-grant.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.grant.retireGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Grant.RetireGrantError](src/resources/grant.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.grant.retireGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Grant.RetireGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeGrant(request: Grant.RevokeGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Grant.RevokeGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified grant. You revoke a grant to terminate the permissions that the grant allows. For more information, see Retiring and revoking grants in the Key Management Service Developer Guide . When you create, retire, or revoke a grant, there might be a brief delay, usually less than five minutes, until the grant is available throughout KMS. This state is known as eventual consistency. For details, see Eventual consistency in the Key Management Service Developer Guide . For detailed information about grants, including grant terminology, see Grants in KMS in the Key Management Service Developer Guide . For examples of creating grants in several programming languages, see Use CreateGrant with an Amazon Web Services SDK or CLI. Cross-account use: Yes. To perform this operation on a KMS key in a different Amazon Web Services account, specify the key ARN in the value of the KeyId parameter. Required permissions: kms:RevokeGrant (key policy). Related operations: CreateGrant ListGrants ListRetirableGrants RetireGrant Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.grant.revokeGrant({ xAmzTarget: XAmzTargetRevokeGrant.TrentServiceRevokeGrant });
} catch (err) {
  // TODO: Handle 'err' of type Grant.RevokeGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.grant
  .revokeGrant({ xAmzTarget: XAmzTargetRevokeGrant.TrentServiceRevokeGrant })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRevokeGrant](src/models/xamz-target-revoke-grant.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.grant.revokeGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Grant.RevokeGrantError](src/resources/grant.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.grant.revokeGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Grant.RevokeGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## KeyPolicy

> Source: [KeyPolicy](src/resources/key-policy.ts)

<details>
<summary><code>getKeyPolicy(request: KeyPolicy.GetKeyPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, KeyPolicy.GetKeyPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a key policy attached to the specified KMS key. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:GetKeyPolicy (key policy) Related operations: PutKeyPolicy Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyPolicy.getKeyPolicy({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceKeyPolicyApi.TrentServiceGetKeyPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type KeyPolicy.GetKeyPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyPolicy
  .getKeyPolicy({ xAmzTarget: XAmzTargetAwsKeyManagementServiceKeyPolicyApi.TrentServiceGetKeyPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKeyManagementServiceKeyPolicyApi](src/models/xamz-target-aws-key-management-service-key-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyPolicy.getKeyPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[KeyPolicy.GetKeyPolicyError](src/resources/key-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyPolicy.getKeyPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, KeyPolicy.GetKeyPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listKeyPolicies(request: KeyPolicy.ListKeyPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, KeyPolicy.ListKeyPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the names of the key policies that are attached to a KMS key. This operation is designed to get policy names that you can use in a GetKeyPolicy operation. However, the only valid policy name is default. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:ListKeyPolicies (key policy) Related operations: GetKeyPolicy PutKeyPolicy Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyPolicy.listKeyPolicies({
    xAmzTarget: XAmzTargetListKeyPolicies.TrentServiceListKeyPolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type KeyPolicy.ListKeyPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyPolicy
  .listKeyPolicies({ xAmzTarget: XAmzTargetListKeyPolicies.TrentServiceListKeyPolicies })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListKeyPolicies](src/models/xamz-target-list-key-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyPolicy.listKeyPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[KeyPolicy.ListKeyPoliciesError](src/resources/key-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyPolicy.listKeyPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, KeyPolicy.ListKeyPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putKeyPolicy(request: KeyPolicy.PutKeyPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, KeyPolicy.PutKeyPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a key policy to the specified KMS key. For more information about key policies, see Key Policies in the Key Management Service Developer Guide. For help writing and formatting a JSON policy document, see the IAM JSON Policy Reference in the Identity and Access Management User Guide . For examples of adding a key policy in multiple programming languages, see Use PutKeyPolicy with an Amazon Web Services SDK or CLI in the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:PutKeyPolicy (key policy) Related operations: GetKeyPolicy Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyPolicy.putKeyPolicy({ xAmzTarget: XAmzTargetPutKeyPolicy.TrentServicePutKeyPolicy });
} catch (err) {
  // TODO: Handle 'err' of type KeyPolicy.PutKeyPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyPolicy
  .putKeyPolicy({ xAmzTarget: XAmzTargetPutKeyPolicy.TrentServicePutKeyPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutKeyPolicy](src/models/xamz-target-put-key-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyPolicy.putKeyPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[KeyPolicy.PutKeyPolicyError](src/resources/key-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyPolicy.putKeyPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, KeyPolicy.PutKeyPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## KeyRotation

> Source: [KeyRotation](src/resources/key-rotation.ts)

<details>
<summary><code>disableKeyRotation(request: KeyRotation.DisableKeyRotationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, KeyRotation.DisableKeyRotationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables automatic rotation of the key material of the specified symmetric encryption KMS key. Automatic key rotation is supported only on symmetric encryption KMS keys. You cannot enable automatic rotation of asymmetric KMS keys, HMAC KMS keys, KMS keys with imported key material, or KMS keys in a custom key store. To enable or disable automatic rotation of a set of related multi-Region keys, set the property on the primary key. You can enable (EnableKeyRotation) and disable automatic rotation of the key material in customer managed KMS keys. Key material rotation of Amazon Web Services managed KMS keys is not configurable. KMS always rotates the key material for every year. Rotation of Amazon Web Services owned KMS keys varies. In May 2022, KMS changed the rotation schedule for Amazon Web Services managed keys from every three years to every year. For details, see EnableKeyRotation. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyRotation.disableKeyRotation({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceKeyRotationApi.TrentServiceDisableKeyRotation,
  });
} catch (err) {
  // TODO: Handle 'err' of type KeyRotation.DisableKeyRotationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyRotation
  .disableKeyRotation({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceKeyRotationApi.TrentServiceDisableKeyRotation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKeyManagementServiceKeyRotationApi](src/models/xamz-target-aws-key-management-service-key-rotation-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyRotation.disableKeyRotation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[KeyRotation.DisableKeyRotationError](src/resources/key-rotation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyRotation.disableKeyRotation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, KeyRotation.DisableKeyRotationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableKeyRotation(request: KeyRotation.EnableKeyRotationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, KeyRotation.EnableKeyRotationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables automatic rotation of the key material of the specified symmetric encryption KMS key. By default, when you enable automatic rotation of a customer managed KMS key, KMS rotates the key material of the KMS key one year (approximately 365 days) from the enable date and every year thereafter. You can use the optional RotationPeriodInDays parameter to specify a custom rotation period when you enable key rotation, or you can use RotationPeriodInDays to modify the rotation period of a key that you previously enabled automatic key rotation on. You can monitor rotation of the key material for your KMS keys in CloudTrail and Amazon CloudWatch. To disable rotation of the key material in a customer managed KMS key, use the DisableKeyRotation operation. You can use the GetKeyRotationStatus operation to identify any in progress rotations. You can use the ListKeyRotations operation to view the details of completed rotations. Automatic key rotation is supported only on symmetric encryption KMS keys. You cannot enable automatic rotation of asymmetric KMS keys, HMAC KMS keys, KMS keys with imported key material, or KMS keys in a custom key store. To enable or disable automatic rotation of a 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyRotation.enableKeyRotation({
    xAmzTarget: XAmzTargetEnableKeyRotation.TrentServiceEnableKeyRotation,
  });
} catch (err) {
  // TODO: Handle 'err' of type KeyRotation.EnableKeyRotationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyRotation
  .enableKeyRotation({ xAmzTarget: XAmzTargetEnableKeyRotation.TrentServiceEnableKeyRotation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableKeyRotation](src/models/xamz-target-enable-key-rotation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyRotation.enableKeyRotation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[KeyRotation.EnableKeyRotationError](src/resources/key-rotation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyRotation.enableKeyRotation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, KeyRotation.EnableKeyRotationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listKeyRotations(request: KeyRotation.ListKeyRotationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, KeyRotation.ListKeyRotationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the key materials associated with the specified KMS key. You can use the optional IncludeKeyMaterial parameter to control which key materials are included in the response. You must specify the KMS key in all requests. You can refine the key rotations list by limiting the number of rotations returned. For detailed information about automatic and on-demand key rotations, see Rotate KMS keys in the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:ListKeyRotations (key policy) Related operations: EnableKeyRotation DeleteImportedKeyMaterial DisableKeyRotation GetKeyRotationStatus ImportKeyMaterial RotateKeyOnDemand Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keyRotation.listKeyRotations({
    xAmzTarget: XAmzTargetListKeyRotations.TrentServiceListKeyRotations,
  });
} catch (err) {
  // TODO: Handle 'err' of type KeyRotation.ListKeyRotationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keyRotation
  .listKeyRotations({ xAmzTarget: XAmzTargetListKeyRotations.TrentServiceListKeyRotations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListKeyRotations](src/models/xamz-target-list-key-rotations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keyRotation.listKeyRotations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[KeyRotation.ListKeyRotationsError](src/resources/key-rotation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keyRotation.listKeyRotations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, KeyRotation.ListKeyRotationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Keys

> Source: [Keys](src/resources/keys.ts)

<details>
<summary><code>createKey(request: Keys.CreateKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keys.CreateKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a unique customer managed KMS key in your Amazon Web Services account and Region. You can use a KMS key in cryptographic operations, such as encryption and signing. Some Amazon Web Services services let you use KMS keys that you create and manage to protect your service resources. A KMS key is a logical representation of a cryptographic key. In addition to the key material used in cryptographic operations, a KMS key includes metadata, such as the key ID, key policy, creation date, description, and key state. Use the parameters of CreateKey to specify the type of KMS key, the source of its key material, its key policy, description, tags, and other properties. KMS has replaced the term customer master key (CMK) with Key Management Service key and KMS key. The concept has not changed. To prevent breaking changes, KMS is keeping some variations of this term. To create different types of KMS keys, use the following guidance: Symmetric encryption KMS key By default, CreateKey creates a symmetric encryption KMS key with key material that KMS generates. This is the basic and most widely used type of KMS key, and provides the best performance. To create a symmetric encryption KMS ke

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keys.createKey({ xAmzTarget: XAmzTargetAwsKeyManagementServiceKeysApi.TrentServiceCreateKey });
} catch (err) {
  // TODO: Handle 'err' of type Keys.CreateKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .createKey({ xAmzTarget: XAmzTargetAwsKeyManagementServiceKeysApi.TrentServiceCreateKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKeyManagementServiceKeysApi](src/models/xamz-target-aws-key-management-service-keys-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.createKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keys.CreateKeyError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.createKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keys.CreateKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeKey(request: Keys.DescribeKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keys.DescribeKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides detailed information about a KMS key. You can run DescribeKey on a customer managed key or an Amazon Web Services managed key. This detailed information includes the key ARN, creation date (and deletion date, if applicable), the key state, and the origin and expiration date (if any) of the key material. It includes fields, like KeySpec, that help you distinguish different types of KMS keys. It also displays the key usage (encryption, signing, or generating and verifying MACs) and the algorithms that the KMS key supports. For multi-Region keys, DescribeKey displays the primary key and all related replica keys. For KMS keys in CloudHSM key stores, it includes information about the key store, such as the key store ID and the CloudHSM cluster ID. For KMS keys in external key stores, it includes the custom key store ID and the ID of the external key. DescribeKey does not return the following information: Aliases associated with the KMS key. To get this information, use ListAliases. Whether automatic key rotation is enabled on the KMS key. To get this information, use GetKeyRotationStatus. Also, some key states prevent a KMS key from being automatically rotated. For details, see

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keys.describeKey({ xAmzTarget: XAmzTargetDescribeKey.TrentServiceDescribeKey });
} catch (err) {
  // TODO: Handle 'err' of type Keys.DescribeKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .describeKey({ xAmzTarget: XAmzTargetDescribeKey.TrentServiceDescribeKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeKey](src/models/xamz-target-describe-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.describeKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keys.DescribeKeyError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.describeKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keys.DescribeKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableKey(request: Keys.DisableKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keys.DisableKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the state of a KMS key to disabled. This change temporarily prevents use of the KMS key for cryptographic operations. The KMS key that you use for this operation must be in a compatible key state. For more information about how key state affects the use of a KMS key, see Key states of KMS keys in the Key Management Service Developer Guide . Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:DisableKey (key policy) Related operations: EnableKey Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keys.disableKey({ xAmzTarget: XAmzTargetDisableKey.TrentServiceDisableKey });
} catch (err) {
  // TODO: Handle 'err' of type Keys.DisableKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .disableKey({ xAmzTarget: XAmzTargetDisableKey.TrentServiceDisableKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableKey](src/models/xamz-target-disable-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.disableKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keys.DisableKeyError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.disableKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keys.DisableKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableKey(request: Keys.EnableKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keys.EnableKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the key state of a KMS key to enabled. This allows you to use the KMS key for cryptographic operations. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:EnableKey (key policy) Related operations: DisableKey Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keys.enableKey({ xAmzTarget: XAmzTargetEnableKey.TrentServiceEnableKey });
} catch (err) {
  // TODO: Handle 'err' of type Keys.EnableKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .enableKey({ xAmzTarget: XAmzTargetEnableKey.TrentServiceEnableKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableKey](src/models/xamz-target-enable-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.enableKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keys.EnableKeyError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.enableKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keys.EnableKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listKeys(request: Keys.ListKeysRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keys.ListKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of all KMS keys in the caller's Amazon Web Services account and Region. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:ListKeys (IAM policy) Related operations: CreateKey DescribeKey ListAliases ListResourceTags Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keys.listKeys({ xAmzTarget: XAmzTargetListKeys.TrentServiceListKeys });
} catch (err) {
  // TODO: Handle 'err' of type Keys.ListKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .listKeys({ xAmzTarget: XAmzTargetListKeys.TrentServiceListKeys })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListKeys](src/models/xamz-target-list-keys.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.listKeys(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keys.ListKeysError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.listKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keys.ListKeysError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>replicateKey(request: Keys.ReplicateKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keys.ReplicateKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replicates a multi-Region key into the specified Region. This operation creates a multi-Region replica key based on a multi-Region primary key in a different Region of the same Amazon Web Services partition. You can create multiple replicas of a primary key, but each must be in a different Region. To create a multi-Region primary key, use the CreateKey operation. This operation supports multi-Region keys, an KMS feature that lets you create multiple interoperable KMS keys in different Amazon Web Services Regions. Because these KMS keys have the same key ID, key material, and other metadata, you can use them interchangeably to encrypt data in one Amazon Web Services Region and decrypt it in a different Amazon Web Services Region without re-encrypting the data or making a cross-Region call. For more information about multi-Region keys, see Multi-Region keys in KMS in the Key Management Service Developer Guide. A replica key is a fully-functional KMS key that can be used independently of its primary and peer replica keys. A primary key and its replica keys share properties that make them interoperable. They have the same key ID and key material. They also have the same key spec, key u

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keys.replicateKey({ xAmzTarget: XAmzTargetReplicateKey.TrentServiceReplicateKey });
} catch (err) {
  // TODO: Handle 'err' of type Keys.ReplicateKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .replicateKey({ xAmzTarget: XAmzTargetReplicateKey.TrentServiceReplicateKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReplicateKey](src/models/xamz-target-replicate-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.replicateKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keys.ReplicateKeyError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.replicateKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keys.ReplicateKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rotateKeyOnDemand(request: Keys.RotateKeyOnDemandRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keys.RotateKeyOnDemandError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Immediately initiates rotation of the key material of the specified symmetric encryption KMS key. You can perform on-demand rotation of the key material in customer managed KMS keys, regardless of whether or not automatic key rotation is enabled. On-demand rotations do not change existing automatic rotation schedules. For example, consider a KMS key that has automatic key rotation enabled with a rotation period of 730 days. If the key is scheduled to automatically rotate on April 14, 2024, and you perform an on-demand rotation on April 10, 2024, the key will automatically rotate, as scheduled, on April 14, 2024 and every 730 days thereafter. You can perform on-demand key rotation a maximum of 25 times per KMS key. You can use the KMS console to view the number of remaining on-demand rotations available for a KMS key. You can use GetKeyRotationStatus to identify any in progress on-demand rotations. You can use ListKeyRotations to identify the date that completed on-demand rotations were performed. You can monitor rotation of the key material for your KMS keys in CloudTrail and Amazon CloudWatch. On-demand key rotation is supported only on symmetric encryption KMS keys. You cannot pe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keys.rotateKeyOnDemand({
    xAmzTarget: XAmzTargetRotateKeyOnDemand.TrentServiceRotateKeyOnDemand,
  });
} catch (err) {
  // TODO: Handle 'err' of type Keys.RotateKeyOnDemandError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .rotateKeyOnDemand({ xAmzTarget: XAmzTargetRotateKeyOnDemand.TrentServiceRotateKeyOnDemand })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRotateKeyOnDemand](src/models/xamz-target-rotate-key-on-demand.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.rotateKeyOnDemand(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keys.RotateKeyOnDemandError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.rotateKeyOnDemand(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keys.RotateKeyOnDemandError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scheduleKeyDeletion(request: Keys.ScheduleKeyDeletionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Keys.ScheduleKeyDeletionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Schedules the deletion of a KMS key. By default, KMS applies a waiting period of 30 days, but you can specify a waiting period of 7-30 days. When this operation is successful, the key state of the KMS key changes to PendingDeletion and the key can't be used in any cryptographic operations. It remains in this state for the duration of the waiting period. Before the waiting period ends, you can use CancelKeyDeletion to cancel the deletion of the KMS key. After the waiting period ends, KMS deletes the KMS key, its key material, and all KMS data associated with it, including all aliases that refer to it. Deleting a KMS key is a destructive and potentially dangerous operation. When a KMS key is deleted, all data that was encrypted under the KMS key is unrecoverable. (The only exception is a multi-Region replica key, or an asymmetric or HMAC KMS key with imported key material.) To prevent the use of a KMS key without deleting it, use DisableKey. You can schedule the deletion of a multi-Region primary key and its replica keys at any time. However, KMS will not delete a multi-Region primary key with existing replica keys. If you schedule the deletion of a primary key with replicas, its key

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.keys.scheduleKeyDeletion({
    xAmzTarget: XAmzTargetScheduleKeyDeletion.TrentServiceScheduleKeyDeletion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Keys.ScheduleKeyDeletionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .scheduleKeyDeletion({ xAmzTarget: XAmzTargetScheduleKeyDeletion.TrentServiceScheduleKeyDeletion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetScheduleKeyDeletion](src/models/xamz-target-schedule-key-deletion.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.scheduleKeyDeletion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Keys.ScheduleKeyDeletionError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.scheduleKeyDeletion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Keys.ScheduleKeyDeletionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>cancelKeyDeletion(request: Operations.CancelKeyDeletionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CancelKeyDeletionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the deletion of a KMS key. When this operation succeeds, the key state of the KMS key is Disabled. To enable the KMS key, use EnableKey. For more information about scheduling and canceling deletion of a KMS key, see Deleting KMS keys in the Key Management Service Developer Guide. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:CancelKeyDeletion (key policy) Related operations: ScheduleKeyDeletion Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.cancelKeyDeletion({
    xAmzTarget: XAmzTargetCancelKeyDeletion.TrentServiceCancelKeyDeletion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CancelKeyDeletionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .cancelKeyDeletion({ xAmzTarget: XAmzTargetCancelKeyDeletion.TrentServiceCancelKeyDeletion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCancelKeyDeletion](src/models/xamz-target-cancel-key-deletion.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.cancelKeyDeletion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CancelKeyDeletionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.cancelKeyDeletion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CancelKeyDeletionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>decapsulate2(request: Operations.Decapsulate2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.Decapsulate2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Recovers the shared secret that was encapsulated with the public key of an ML-KEM KMS key. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. For an example of how two parties establish a shared secret over an insecure channel using ML-KEM, see ML-KEM keys in KMS in the Key Management Service Developer Guide. The Decapsulate operation is not available in China Regions. Decapsulate returns the shared secret as a 32-byte value. You can use it directly as key material, or run it through a key derivation function to derive multiple keys and nonces. Decapsulate returns an InvalidCiphertextException when the length of the SharedSecretCiphertextBlob is inconsistent with the ML-KEM key spec. In all other cases, Decapsulate returns a 32-byte pseudo-random value. This is true even when the SharedSecretCiphertextBlob was created using a different ML-KEM key or altered from its original value. This behavior is a security feature called implicit rejection that helps protect against chosen-ciphertext attacks. Because a response does not indicate that the ciphertext

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.decapsulate2({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi.TrentServiceDecapsulate,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.Decapsulate2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .decapsulate2({
    xAmzTarget: XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi.TrentServiceDecapsulate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi](src/models/xamz-target-aws-key-management-service-cryptographic-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.decapsulate2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.Decapsulate2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.decapsulate2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.Decapsulate2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>decrypt2(request: Operations.Decrypt2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.Decrypt2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Decrypts ciphertext that was encrypted by a KMS key using any of the following operations: Encrypt GenerateDataKey GenerateDataKeyPair GenerateDataKeyWithoutPlaintext GenerateDataKeyPairWithoutPlaintext You can use this operation to decrypt ciphertext that was encrypted under a symmetric encryption KMS key or an asymmetric encryption KMS key. When the KMS key is asymmetric, you must specify the KMS key and the encryption algorithm that was used to encrypt the ciphertext. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. The Decrypt operation also decrypts ciphertext that was encrypted outside of KMS by the public key in an KMS asymmetric KMS key. However, it cannot decrypt symmetric ciphertext produced by other libraries, such as the Amazon Web Services Encryption SDK or Amazon S3 client-side encryption. These libraries return a ciphertext format that is incompatible with KMS. If the ciphertext was encrypted under a symmetric encryption KMS key, the KeyId parameter is optional. KMS can get this information from metadata that it adds to the symmetric ciphertext blob. This feature adds durability to your implementation b

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.decrypt2({ xAmzTarget: XAmzTargetDecrypt.TrentServiceDecrypt });
} catch (err) {
  // TODO: Handle 'err' of type Operations.Decrypt2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .decrypt2({ xAmzTarget: XAmzTargetDecrypt.TrentServiceDecrypt })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDecrypt](src/models/xamz-target-decrypt.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.decrypt2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.Decrypt2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.decrypt2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.Decrypt2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteImportedKeyMaterial(request: Operations.DeleteImportedKeyMaterialRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteImportedKeyMaterialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes key material that was previously imported. This operation makes the specified KMS key temporarily unusable. To restore the usability of the KMS key, reimport the same key material. For more information about importing key material into KMS, see Importing Key Material in the Key Management Service Developer Guide. When the specified KMS key is in the PendingDeletion state, this operation does not change the KMS key's state. Otherwise, it changes the KMS key's state to PendingImport. Considerations for multi-Region symmetric encryption keys When you delete the key material of a primary Region key that is in PENDING_ROTATION or PENDING_MULTI_REGION_IMPORT_AND_ROTATIONstate, you'll also be deleting the key materials for the replica Region keys. If you delete any key material of a replica Region key, the primary Region key and other replica Region keys remain unchanged. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:DeleteIm

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteImportedKeyMaterial({
    xAmzTarget: XAmzTargetDeleteImportedKeyMaterial.TrentServiceDeleteImportedKeyMaterial,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteImportedKeyMaterialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteImportedKeyMaterial({
    xAmzTarget: XAmzTargetDeleteImportedKeyMaterial.TrentServiceDeleteImportedKeyMaterial,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteImportedKeyMaterial](src/models/xamz-target-delete-imported-key-material.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteImportedKeyMaterial(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteImportedKeyMaterialError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteImportedKeyMaterial(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteImportedKeyMaterialError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deriveSharedSecret2(request: Operations.DeriveSharedSecret2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeriveSharedSecret2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Derives a shared secret using a key agreement algorithm. You must use an asymmetric NIST-standard elliptic curve (ECC) or SM2 (China Regions only) KMS key pair with a KeyUsage value of KEY_AGREEMENT to call DeriveSharedSecret. DeriveSharedSecret uses the Elliptic Curve Cryptography Cofactor Diffie-Hellman Primitive (ECDH) to establish a key agreement between two peers by deriving a shared secret from their elliptic curve public-private key pairs. You can use the raw shared secret that DeriveSharedSecret returns to derive a symmetric key that can encrypt and decrypt data that is sent between the two peers, or that can generate and verify HMACs. KMS recommends that you follow NIST recommendations for key derivation when using the raw shared secret to derive a symmetric key. The following workflow demonstrates how to establish key agreement over an insecure communication channel using DeriveSharedSecret. Alice calls CreateKey to create an asymmetric KMS key pair with a KeyUsage value of KEY_AGREEMENT. The asymmetric KMS key must use a NIST-standard elliptic curve (ECC) or SM2 (China Regions only) key spec. Bob creates an elliptic curve key pair. Bob can call CreateKey to create an asy

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deriveSharedSecret2({
    xAmzTarget: XAmzTargetDeriveSharedSecret.TrentServiceDeriveSharedSecret,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeriveSharedSecret2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deriveSharedSecret2({ xAmzTarget: XAmzTargetDeriveSharedSecret.TrentServiceDeriveSharedSecret })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeriveSharedSecret](src/models/xamz-target-derive-shared-secret.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deriveSharedSecret2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeriveSharedSecret2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deriveSharedSecret2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeriveSharedSecret2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>encapsulate2(request: Operations.Encapsulate2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.Encapsulate2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a shared secret and its encapsulated (ciphertext) form using the public key of an ML-KEM KMS key pair. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. For an example of how two parties establish a shared secret over an insecure channel using ML-KEM, see ML-KEM keys in KMS in the Key Management Service Developer Guide. The Encapsulate operation is not available in China Regions. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: Yes. To perform this operation with a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN in the value of the KeyId parameter. Required permissions: kms:Encapsulate (key policy) Related operations: Decapsulate DeriveSharedSecret CreateKey GetPublicKey DescribeKey Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.encapsulate2({ xAmzTarget: XAmzTargetEncapsulate.TrentServiceEncapsulate });
} catch (err) {
  // TODO: Handle 'err' of type Operations.Encapsulate2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .encapsulate2({ xAmzTarget: XAmzTargetEncapsulate.TrentServiceEncapsulate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEncapsulate](src/models/xamz-target-encapsulate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.encapsulate2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.Encapsulate2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.encapsulate2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.Encapsulate2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>encrypt2(request: Operations.Encrypt2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.Encrypt2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Encrypts plaintext of up to 4,096 bytes using a KMS key. You can use a symmetric or asymmetric KMS key with a KeyUsage of ENCRYPT_DECRYPT. You can use this operation to encrypt small amounts of arbitrary data, such as a personal identifier or database password, or other sensitive information. You don't need to use the Encrypt operation to encrypt a data key. The GenerateDataKey and GenerateDataKeyPair operations return a plaintext data key and an encrypted copy of that data key. If you use a symmetric encryption KMS key, you can use an encryption context to add additional security to your encryption operation. If you specify an EncryptionContext when encrypting data, you must specify the same encryption context (a case-sensitive exact match) when decrypting the data. Otherwise, the request to decrypt fails with an InvalidCiphertextException. For more information, see Encryption Context in the Key Management Service Developer Guide. If you specify an asymmetric KMS key, you must also specify the encryption algorithm. The algorithm must be compatible with the KMS key spec. When you use an asymmetric KMS key to encrypt or reencrypt data, be sure to record the KMS key and encryption al

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.encrypt2({ xAmzTarget: XAmzTargetEncrypt.TrentServiceEncrypt });
} catch (err) {
  // TODO: Handle 'err' of type Operations.Encrypt2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .encrypt2({ xAmzTarget: XAmzTargetEncrypt.TrentServiceEncrypt })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEncrypt](src/models/xamz-target-encrypt.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.encrypt2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.Encrypt2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.encrypt2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.Encrypt2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateDataKey2(request: Operations.GenerateDataKey2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GenerateDataKey2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a unique symmetric data key for use outside of KMS. This operation returns a plaintext copy of the data key and a copy that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the plaintext key are random; they are not related to the caller or the KMS key. You can use the plaintext key to encrypt your data outside of KMS and store the encrypted data key with the encrypted data. To generate a data key, specify the symmetric encryption KMS key that will be used to encrypt the data key. You cannot use an asymmetric KMS key to encrypt data keys. To get the type of your KMS key, use the DescribeKey operation. You must also specify the length of the data key. Use either the KeySpec or NumberOfBytes parameters (but not both). For 128-bit and 256-bit data keys, use the KeySpec parameter. To generate a 128-bit SM4 data key (China Regions only), specify a KeySpec value of AES_128 or a NumberOfBytes value of 16. The symmetric encryption key used in China Regions to encrypt your data key is an SM4 encryption key. To get only an encrypted copy of the data key, use GenerateDataKeyWithoutPlaintext. To generate an asymmetric data key pair, use the GenerateDataK

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.generateDataKey2({
    xAmzTarget: XAmzTargetGenerateDataKey.TrentServiceGenerateDataKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateDataKey2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .generateDataKey2({ xAmzTarget: XAmzTargetGenerateDataKey.TrentServiceGenerateDataKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGenerateDataKey](src/models/xamz-target-generate-data-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateDataKey2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GenerateDataKey2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateDataKey2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GenerateDataKey2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateDataKeyPair(request: Operations.GenerateDataKeyPairRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GenerateDataKeyPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a plaintext public key, a plaintext private key, and a copy of the private key that is encrypted under the symmetric encryption KMS key you specify. You can use the data key pair to perform asymmetric cryptography and implement digital signatures outside of KMS. The bytes in the keys are random; they are not related to the caller or to the KMS key that is used to encrypt the private key. You can use the public key that GenerateDataKeyPair returns to encrypt data or verify a signature outside of KMS. Then, store the encrypted private key with the data. When you are ready to decrypt data or sign a message, you can use the Decrypt operation to decrypt the encrypted private key. To generate a data key pair, you must specify a symmetric encryption KMS key to encrypt the private key in a data key pair. You cannot use an asymmetric KMS key or a KMS key in a custom key store. To get the type and origin of your KMS key, use the DescribeKey operation. Use the KeyPairSpec parameter to choose an RSA or Elliptic Curve (ECC) data key pair. In China Regions, you can also choose an SM2 data key pair. KMS recom

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.generateDataKeyPair({
    xAmzTarget: XAmzTargetGenerateDataKeyPair.TrentServiceGenerateDataKeyPair,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateDataKeyPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .generateDataKeyPair({ xAmzTarget: XAmzTargetGenerateDataKeyPair.TrentServiceGenerateDataKeyPair })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGenerateDataKeyPair](src/models/xamz-target-generate-data-key-pair.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateDataKeyPair(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GenerateDataKeyPairError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateDataKeyPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GenerateDataKeyPairError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateDataKeyPairWithoutPlaintext(request: Operations.GenerateDataKeyPairWithoutPlaintextRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GenerateDataKeyPairWithoutPlaintextError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a plaintext public key and a copy of the private key that is encrypted under the symmetric encryption KMS key you specify. Unlike GenerateDataKeyPair, this operation does not return a plaintext private key. The bytes in the keys are random; they are not related to the caller or to the KMS key that is used to encrypt the private key. You can use the public key that GenerateDataKeyPairWithoutPlaintext returns to encrypt data or verify a signature outside of KMS. Then, store the encrypted private key with the data. When you are ready to decrypt data or sign a message, you can use the Decrypt operation to decrypt the encrypted private key. To generate a data key pair, you must specify a symmetric encryption KMS key to encrypt the private key in a data key pair. You cannot use an asymmetric KMS key or a KMS key in a custom key store. To get the type and origin of your KMS key, use the DescribeKey operation. Use the KeyPairSpec parameter to choose an RSA or Elliptic Curve (ECC) data key pair. In China Regions, you can also choose an SM2 data key pair. KMS recommends that you use ECC key pairs for sig

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.generateDataKeyPairWithoutPlaintext({
    xAmzTarget: XAmzTargetGenerateDataKeyPairWithoutPlaintext.TrentServiceGenerateDataKeyPairWithoutPlaintext,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateDataKeyPairWithoutPlaintextError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .generateDataKeyPairWithoutPlaintext({
    xAmzTarget: XAmzTargetGenerateDataKeyPairWithoutPlaintext.TrentServiceGenerateDataKeyPairWithoutPlaintext,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGenerateDataKeyPairWithoutPlaintext](src/models/xamz-target-generate-data-key-pair-without-plaintext.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateDataKeyPairWithoutPlaintext(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GenerateDataKeyPairWithoutPlaintextError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateDataKeyPairWithoutPlaintext(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GenerateDataKeyPairWithoutPlaintextError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateDataKeyWithoutPlaintext(request: Operations.GenerateDataKeyWithoutPlaintextRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GenerateDataKeyWithoutPlaintextError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a unique symmetric data key for use outside of KMS. This operation returns a data key that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the key are random; they are not related to the caller or to the KMS key. GenerateDataKeyWithoutPlaintext is identical to the GenerateDataKey operation except that it does not return a plaintext copy of the data key. This operation is useful for systems that need to encrypt data at some point, but not immediately. When you need to encrypt the data, you call the Decrypt operation on the encrypted copy of the key. It's also useful in distributed systems with different levels of trust. For example, you might store encrypted data in containers. One component of your system creates new containers and stores an encrypted data key with each container. Then, a different component puts the data into the containers. That component first decrypts the data key, uses the plaintext data key to encrypt data, puts the encrypted data into the container, and then destroys the plaintext data key. In this system, the component that creates the containers never sees the plaintext data key. To request an asymmetric data key pa

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.generateDataKeyWithoutPlaintext({
    xAmzTarget: XAmzTargetGenerateDataKeyWithoutPlaintext.TrentServiceGenerateDataKeyWithoutPlaintext,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateDataKeyWithoutPlaintextError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .generateDataKeyWithoutPlaintext({
    xAmzTarget: XAmzTargetGenerateDataKeyWithoutPlaintext.TrentServiceGenerateDataKeyWithoutPlaintext,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGenerateDataKeyWithoutPlaintext](src/models/xamz-target-generate-data-key-without-plaintext.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateDataKeyWithoutPlaintext(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GenerateDataKeyWithoutPlaintextError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateDataKeyWithoutPlaintext(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GenerateDataKeyWithoutPlaintextError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateMac(request: Operations.GenerateMacRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GenerateMacError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a hash-based message authentication code (HMAC) for a message using an HMAC KMS key and a MAC algorithm that the key supports. HMAC KMS keys and the HMAC algorithms that KMS uses conform to industry standards defined in RFC 2104. You can use value that GenerateMac returns in the VerifyMac operation to demonstrate that the original message has not changed. Also, because a secret key is used to create the hash, you can verify that the party that generated the hash has the required secret key. You can also use the raw result to implement HMAC-based algorithms such as key derivation functions. This operation is part of KMS support for HMAC KMS keys. For details, see HMAC keys in KMS in the Key Management Service Developer Guide . Best practices recommend that you limit the time during which any signing mechanism, including an HMAC, is effective. This deters an attack where the actor uses a signed message to establish validity repeatedly or long after the message is superseded. HMAC tags do not include a timestamp, but you can include a timestamp in the token or message to help you detect when its time to refresh the HMAC. The KMS key that you use for this operation must be in

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.generateMac({ xAmzTarget: XAmzTargetGenerateMac.TrentServiceGenerateMac });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateMacError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .generateMac({ xAmzTarget: XAmzTargetGenerateMac.TrentServiceGenerateMac })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGenerateMac](src/models/xamz-target-generate-mac.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateMac(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GenerateMacError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateMac(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GenerateMacError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateRandom(request: Operations.GenerateRandomRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GenerateRandomError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a random byte string that is cryptographically secure. You must use the NumberOfBytes parameter to specify the length of the random byte string. There is no default value for string length. By default, the random byte string is generated in KMS. To generate the byte string in the CloudHSM cluster associated with an CloudHSM key store, use the CustomKeyStoreId parameter. GenerateRandom also supports Amazon Web Services Nitro Enclaves, which provide an isolated compute environment in Amazon EC2. To call GenerateRandom for a Nitro enclave or NitroTPM, use the Amazon Web Services Nitro Enclaves SDK or any Amazon Web Services SDK. Use the Recipient parameter to provide the attestation document for the attested environment. Instead of plaintext bytes, the response includes the plaintext bytes encrypted under the public key from the attestation document (CiphertextForRecipient). For information about the interaction between KMS and Amazon Web Services Nitro Enclaves or Amazon Web Services NitroTPM, see Cryptographic attestation support in KMS in the Key Management Service Developer Guide. For more information about entropy and random number generation, see Entropy and random numbe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.generateRandom({ xAmzTarget: XAmzTargetGenerateRandom.TrentServiceGenerateRandom });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateRandomError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .generateRandom({ xAmzTarget: XAmzTargetGenerateRandom.TrentServiceGenerateRandom })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGenerateRandom](src/models/xamz-target-generate-random.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateRandom(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GenerateRandomError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateRandom(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GenerateRandomError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getKeyLastUsage(request: Operations.GetKeyLastUsageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetKeyLastUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns usage information about the last successful cryptographic operation performed with a specified KMS key, including the operation type, timestamp, and associated CloudTrail event ID. The TrackingStartDate in the GetKeyLastUsage response indicates the date from which KMS began recording cryptographic activity for a given key. Use this value together with KeyCreationDate to understand the key's usage history: If the KeyLastUsage response element is present, the key has been used for a successful cryptographic operation since the TrackingStartDate. The response includes the operation type, timestamp, and associated CloudTrail event ID. If the KeyLastUsage response element is empty and KeyCreationDate is on or after TrackingStartDate, the key has not been used for a successful cryptographic operation since it was created. If the KeyLastUsage response element is empty and KeyCreationDate is before TrackingStartDate, there is no record of the key being used for a successful cryptographic operation since the TrackingStartDate. However, the key may have been used before tracking began. To determine whether the key was used before the TrackingStartDate, examine your past CloudTrail lo

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getKeyLastUsage({
    xAmzTarget: XAmzTargetGetKeyLastUsage.TrentServiceGetKeyLastUsage,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetKeyLastUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getKeyLastUsage({ xAmzTarget: XAmzTargetGetKeyLastUsage.TrentServiceGetKeyLastUsage })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetKeyLastUsage](src/models/xamz-target-get-key-last-usage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getKeyLastUsage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetKeyLastUsageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getKeyLastUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetKeyLastUsageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getKeyRotationStatus(request: Operations.GetKeyRotationStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetKeyRotationStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides detailed information about the rotation status for a KMS key, including whether automatic rotation of the key material is enabled for the specified KMS key, the rotation period, and the next scheduled rotation date. Automatic key rotation is supported only on symmetric encryption KMS keys. You cannot enable automatic rotation of asymmetric KMS keys, HMAC KMS keys, KMS keys with imported key material, or KMS keys in a custom key store. To enable or disable automatic rotation of a set of related multi-Region keys, set the property on the primary key. You can enable (EnableKeyRotation) and disable automatic rotation (DisableKeyRotation) of the key material in customer managed KMS keys. Key material rotation of Amazon Web Services managed KMS keys is not configurable. KMS always rotates the key material in Amazon Web Services managed KMS keys every year. The key rotation status for Amazon Web Services managed KMS keys is always true. You can perform on-demand (RotateKeyOnDemand) rotation of the key material in customer managed KMS keys, regardless of whether or not automatic key rotation is enabled. You can use GetKeyRotationStatus to identify the date and time that an in prog

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getKeyRotationStatus({
    xAmzTarget: XAmzTargetGetKeyRotationStatus.TrentServiceGetKeyRotationStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetKeyRotationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getKeyRotationStatus({ xAmzTarget: XAmzTargetGetKeyRotationStatus.TrentServiceGetKeyRotationStatus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetKeyRotationStatus](src/models/xamz-target-get-key-rotation-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getKeyRotationStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetKeyRotationStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getKeyRotationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetKeyRotationStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getParametersForImport(request: Operations.GetParametersForImportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetParametersForImportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the public key and an import token you need to import or reimport key material for a KMS key. By default, KMS keys are created with key material that KMS generates. This operation supports Importing key material, an advanced feature that lets you generate and import the cryptographic key material for a KMS key. Before calling GetParametersForImport, use the CreateKey operation with an Origin value of EXTERNAL to create a KMS key with no key material. You can import key material for a symmetric encryption KMS key, HMAC KMS key, asymmetric encryption KMS key, or asymmetric signing KMS key. You can also import key material into a multi-Region key of any supported type. However, you can't import key material into a KMS key in a custom key store. You can also use GetParametersForImport to get a public key and import token to reimport the original key material into a KMS key whose key material expired or was deleted. GetParametersForImport returns the items that you need to import your key material. The public key (or "wrapping key") of an RSA key pair that KMS generates. You will use this public key to encrypt ("wrap") your key material while it's in transit to KMS. A import tok

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getParametersForImport({
    xAmzTarget: XAmzTargetGetParametersForImport.TrentServiceGetParametersForImport,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetParametersForImportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getParametersForImport({ xAmzTarget: XAmzTargetGetParametersForImport.TrentServiceGetParametersForImport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetParametersForImport](src/models/xamz-target-get-parameters-for-import.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getParametersForImport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetParametersForImportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getParametersForImport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetParametersForImportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPublicKey(request: Operations.GetPublicKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetPublicKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the public key of an asymmetric KMS key. Unlike the private key of a asymmetric KMS key, which never leaves KMS unencrypted, callers with kms:GetPublicKey permission can download the public key of an asymmetric KMS key. You can share the public key to allow others to encrypt messages and verify signatures outside of KMS. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. You do not need to download the public key. Instead, you can use the public key within KMS by calling the Encrypt, ReEncrypt, or Verify operations with the identifier of an asymmetric KMS key. When you use the public key within KMS, you benefit from the authentication, authorization, and logging that are part of every KMS operation. You also reduce of risk of encrypting data that cannot be decrypted. These features are not effective outside of KMS. To help you use the public key safely outside of KMS, GetPublicKey returns important information about the public key in the response, including: KeySpec: The type of key material in the public key, such as RSA_4096 or ECC_NIST_P521. KeyUsage: Whether the key is used for encryption, signing, or derivi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getPublicKey({ xAmzTarget: XAmzTargetGetPublicKey.TrentServiceGetPublicKey });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPublicKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPublicKey({ xAmzTarget: XAmzTargetGetPublicKey.TrentServiceGetPublicKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPublicKey](src/models/xamz-target-get-public-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPublicKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetPublicKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPublicKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetPublicKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importKeyMaterial(request: Operations.ImportKeyMaterialRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ImportKeyMaterialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports or reimports key material into an existing KMS key that was created without key material. You can also use this operation to set or update the expiration model and expiration date of the imported key material. By default, KMS creates KMS keys with key material that it generates. You can also generate and import your own key material. For more information about importing key material, see Importing key material. For asymmetric and HMAC keys, you cannot change the key material after the initial import. You can import multiple key materials into symmetric encryption keys and rotate the key material on demand using RotateKeyOnDemand. You can import new key materials into multi-Region symmetric encryption keys. To do so, you must import the new key material into the primary Region key. Then you can import the same key materials into the replica Region keys. You cannot directly import new key material into the replica Region keys. To import new key material for a multi-Region symmetric key, you’ll need to complete the following: Call ImportKeyMaterial on the primary Region key with the ImportTypeset to NEW_KEY_MATERIAL. Call ImportKeyMaterial on the replica Region key with the Im

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.importKeyMaterial({
    xAmzTarget: XAmzTargetImportKeyMaterial.TrentServiceImportKeyMaterial,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ImportKeyMaterialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .importKeyMaterial({ xAmzTarget: XAmzTargetImportKeyMaterial.TrentServiceImportKeyMaterial })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetImportKeyMaterial](src/models/xamz-target-import-key-material.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.importKeyMaterial(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ImportKeyMaterialError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.importKeyMaterial(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ImportKeyMaterialError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAliases(request: Operations.ListAliasesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAliasesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of aliases in the caller's Amazon Web Services account and region. For more information about aliases, see CreateAlias. By default, the ListAliases operation returns all aliases in the account and region. To get only the aliases associated with a particular KMS key, use the KeyId parameter. The ListAliases response can include aliases that you created and associated with your customer managed keys, and aliases that Amazon Web Services created and associated with Amazon Web Services managed keys in your account. You can recognize Amazon Web Services aliases because their names have the format aws/, such as aws/dynamodb. The response might also include aliases that have no TargetKeyId field. These are predefined aliases that Amazon Web Services has created but has not yet associated with a KMS key. Aliases that Amazon Web Services creates in your account, including predefined aliases, do not count against your KMS aliases quota. Cross-account use: No. ListAliases does not return aliases in other Amazon Web Services accounts. Required permissions: kms:ListAliases (IAM policy) For details, see Controlling access to aliases in the Key Management Service Developer Guide. Rela

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAliases({ xAmzTarget: XAmzTargetListAliases.TrentServiceListAliases });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAliasesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAliases({ xAmzTarget: XAmzTargetListAliases.TrentServiceListAliases })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAliases](src/models/xamz-target-list-aliases.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAliases(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAliasesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAliases(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAliasesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceTags(request: Operations.ListResourceTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListResourceTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all tags on the specified KMS key. For general information about tags, including the format and syntax, see Tagging Amazon Web Services resources in the Amazon Web Services General Reference. For information about using tags in KMS, see Tags in KMS. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:ListResourceTags (key policy) Related operations: CreateKey ReplicateKey TagResource UntagResource Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listResourceTags({
    xAmzTarget: XAmzTargetListResourceTags.TrentServiceListResourceTags,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListResourceTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listResourceTags({ xAmzTarget: XAmzTargetListResourceTags.TrentServiceListResourceTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListResourceTags](src/models/xamz-target-list-resource-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listResourceTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListResourceTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listResourceTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListResourceTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRetirableGrants(request: Operations.ListRetirableGrantsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRetirableGrantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all grants in the Amazon Web Services account and Region that have the specified retiring principal or retiring service principal. You can specify any principal in your Amazon Web Services account. The grants that are returned include grants for KMS keys in your Amazon Web Services account and other Amazon Web Services accounts. You might use this operation to determine which grants you may retire. To retire a grant, use the RetireGrant operation. For detailed information about grants, including grant terminology, see Grants in KMS in the Key Management Service Developer Guide . For examples of creating grants in several programming languages, see Use CreateGrant with an Amazon Web Services SDK or CLI. Cross-account use: You must specify a principal in your Amazon Web Services account. This operation returns a list of grants where the retiring principal specified in the ListRetirableGrants request is the same retiring principal on the grant. This can include grants on KMS keys owned by other Amazon Web Services accounts, but you do not need kms:ListRetirableGrants permission (or any other additional permission) in any Amazon Web Services account other than

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRetirableGrants({
    xAmzTarget: XAmzTargetListRetirableGrants.TrentServiceListRetirableGrants,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRetirableGrantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRetirableGrants({ xAmzTarget: XAmzTargetListRetirableGrants.TrentServiceListRetirableGrants })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRetirableGrants](src/models/xamz-target-list-retirable-grants.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRetirableGrants(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRetirableGrantsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRetirableGrants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRetirableGrantsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reEncrypt2(request: Operations.ReEncrypt2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ReEncrypt2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Decrypts ciphertext and then reencrypts it entirely within KMS. You can use this operation to change the KMS key under which data is encrypted, such as when you manually rotate a KMS key or change the KMS key that protects a ciphertext. You can also use it to reencrypt ciphertext under the same KMS key, such as to change the encryption context of a ciphertext. The ReEncrypt operation can decrypt ciphertext that was encrypted by using a KMS key in an KMS operation, such as Encrypt or GenerateDataKey. It can also decrypt ciphertext that was encrypted by using the public key of an asymmetric KMS key outside of KMS. However, it cannot decrypt ciphertext produced by other libraries, such as the Amazon Web Services Encryption SDK or Amazon S3 client-side encryption. These libraries return a ciphertext format that is incompatible with KMS. When you use the ReEncrypt operation, you need to provide information for the decrypt operation and the subsequent encrypt operation. If your ciphertext was encrypted under an asymmetric KMS key, you must use the SourceKeyId parameter to identify the KMS key that encrypted the ciphertext. You must also supply the encryption algorithm that was used. This

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.reEncrypt2({ xAmzTarget: XAmzTargetReEncrypt.TrentServiceReEncrypt });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ReEncrypt2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .reEncrypt2({ xAmzTarget: XAmzTargetReEncrypt.TrentServiceReEncrypt })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReEncrypt](src/models/xamz-target-re-encrypt.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.reEncrypt2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ReEncrypt2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.reEncrypt2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ReEncrypt2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scheduleKeyDeletion2(request: Operations.ScheduleKeyDeletion2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ScheduleKeyDeletion2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Schedules the deletion of a KMS key. By default, KMS applies a waiting period of 30 days, but you can specify a waiting period of 7-30 days. When this operation is successful, the key state of the KMS key changes to PendingDeletion and the key can't be used in any cryptographic operations. It remains in this state for the duration of the waiting period. Before the waiting period ends, you can use CancelKeyDeletion to cancel the deletion of the KMS key. After the waiting period ends, KMS deletes the KMS key, its key material, and all KMS data associated with it, including all aliases that refer to it. Deleting a KMS key is a destructive and potentially dangerous operation. When a KMS key is deleted, all data that was encrypted under the KMS key is unrecoverable. (The only exception is a multi-Region replica key, or an asymmetric or HMAC KMS key with imported key material.) To prevent the use of a KMS key without deleting it, use DisableKey. You can schedule the deletion of a multi-Region primary key and its replica keys at any time. However, KMS will not delete a multi-Region primary key with existing replica keys. If you schedule the deletion of a primary key with replicas, its key

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.scheduleKeyDeletion2({
    xAmzTarget: XAmzTargetScheduleKeyDeletion.TrentServiceScheduleKeyDeletion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ScheduleKeyDeletion2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .scheduleKeyDeletion2({ xAmzTarget: XAmzTargetScheduleKeyDeletion.TrentServiceScheduleKeyDeletion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetScheduleKeyDeletion](src/models/xamz-target-schedule-key-deletion.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.scheduleKeyDeletion2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ScheduleKeyDeletion2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.scheduleKeyDeletion2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ScheduleKeyDeletion2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sign2(request: Operations.Sign2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.Sign2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a digital signature for a message or message digest by using the private key in an asymmetric signing KMS key. To verify the signature, use the Verify operation, or use the public key in the same asymmetric KMS key outside of KMS. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. Digital signatures are generated and verified by using asymmetric key pair, such as an RSA, ECC, or ML-DSA pair that is represented by an asymmetric KMS key. The key owner (or an authorized user) uses their private key to sign a message. Anyone with the public key can verify that the message was signed with that particular private key and that the message hasn't changed since it was signed. To use the Sign operation, provide the following information: Use the KeyId parameter to identify an asymmetric KMS key with a KeyUsage value of SIGN_VERIFY. To get the KeyUsage value of a KMS key, use the DescribeKey operation. The caller must have kms:Sign permission on the KMS key. Use the Message parameter to specify the message or message digest to sign. You can submit messages of up to 4096 bytes. To sign a larger message, generate a hash dige

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.sign2({ xAmzTarget: XAmzTargetSign.TrentServiceSign });
} catch (err) {
  // TODO: Handle 'err' of type Operations.Sign2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.sign2({ xAmzTarget: XAmzTargetSign.TrentServiceSign }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSign](src/models/xamz-target-sign.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.sign2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.Sign2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.sign2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.Sign2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or edits tags on a customer managed key. Tagging or untagging a KMS key can allow or deny permission to the KMS key. For details, see ABAC for KMS in the Key Management Service Developer Guide. Each tag consists of a tag key and a tag value, both of which are case-sensitive strings. The tag value can be an empty (null) string. To add a tag, specify a new tag key and a tag value. To edit a tag, specify an existing tag key and a new tag value. You can use this operation to tag a customer managed key, but you cannot tag an Amazon Web Services managed key, an Amazon Web Services owned key, a custom key store, or an alias. You can also add tags to a KMS key while creating it (CreateKey) or replicating it (ReplicateKey). For information about using tags in KMS, see Tagging keys. For general information about tags, including the format and syntax, see Tagging Amazon Web Services resources in the Amazon Web Services General Reference. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Ama

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({ xAmzTarget: XAmzTargetTagResource.TrentServiceTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.TrentServiceTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes tags from a customer managed key. To delete a tag, specify the tag key and the KMS key. Tagging or untagging a KMS key can allow or deny permission to the KMS key. For details, see ABAC for KMS in the Key Management Service Developer Guide. When it succeeds, the UntagResource operation doesn't return any output. Also, if the specified tag key isn't found on the KMS key, it doesn't throw an exception or return a response. To confirm that the operation worked, use the ListResourceTags operation. For information about using tags in KMS, see Tagging keys. For general information about tags, including the format and syntax, see Tagging Amazon Web Services resources in the Amazon Web Services General Reference. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:UntagResource (key policy) Related operations CreateKey ListResourceTags ReplicateKey TagResource Eventual consistency: The KMS API follows an eventual consistency model. 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({ xAmzTarget: XAmzTargetUntagResource.TrentServiceUntagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.TrentServiceUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateKeyDescription(request: Operations.UpdateKeyDescriptionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateKeyDescriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the description of a KMS key. To see the description of a KMS key, use DescribeKey. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. Required permissions: kms:UpdateKeyDescription (key policy) Related operations CreateKey DescribeKey Eventual consistency: The KMS API follows an eventual consistency model. For more information, see KMS eventual consistency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateKeyDescription({
    xAmzTarget: XAmzTargetUpdateKeyDescription.TrentServiceUpdateKeyDescription,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateKeyDescriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateKeyDescription({ xAmzTarget: XAmzTargetUpdateKeyDescription.TrentServiceUpdateKeyDescription })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateKeyDescription](src/models/xamz-target-update-key-description.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateKeyDescription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateKeyDescriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateKeyDescription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateKeyDescriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePrimaryRegion(request: Operations.UpdatePrimaryRegionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdatePrimaryRegionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the primary key of a multi-Region key. This operation changes the replica key in the specified Region to a primary key and changes the former primary key to a replica key. For example, suppose you have a primary key in us-east-1 and a replica key in eu-west-2. If you run UpdatePrimaryRegion with a PrimaryRegion value of eu-west-2, the primary key is now the key in eu-west-2, and the key in us-east-1 becomes a replica key. For details, see Change the primary key in a set of multi-Region keys in the Key Management Service Developer Guide. This operation supports multi-Region keys, an KMS feature that lets you create multiple interoperable KMS keys in different Amazon Web Services Regions. Because these KMS keys have the same key ID, key material, and other metadata, you can use them interchangeably to encrypt data in one Amazon Web Services Region and decrypt it in a different Amazon Web Services Region without re-encrypting the data or making a cross-Region call. For more information about multi-Region keys, see Multi-Region keys in KMS in the Key Management Service Developer Guide. The primary key of a multi-Region key is the source for properties that are always shared by 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updatePrimaryRegion({
    xAmzTarget: XAmzTargetUpdatePrimaryRegion.TrentServiceUpdatePrimaryRegion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePrimaryRegionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updatePrimaryRegion({ xAmzTarget: XAmzTargetUpdatePrimaryRegion.TrentServiceUpdatePrimaryRegion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePrimaryRegion](src/models/xamz-target-update-primary-region.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePrimaryRegion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdatePrimaryRegionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePrimaryRegion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdatePrimaryRegionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verify2(request: Operations.Verify2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.Verify2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verifies a digital signature that was generated by the Sign operation. Verification confirms that an authorized user signed the message with the specified KMS key and signing algorithm, and the message hasn't changed since it was signed. If the signature is verified, the value of the SignatureValid field in the response is True. If the signature verification fails, the Verify operation fails with an KMSInvalidSignatureException exception. A digital signature is generated by using the private key in an asymmetric KMS key. The signature is verified by using the public key in the same asymmetric KMS key. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. To use the Verify operation, specify the same asymmetric KMS key, message, and signing algorithm that were used to produce the signature. The message type does not need to be the same as the one used for signing, but it must indicate whether the value of the Message parameter should be hashed as part of the verification process. You can also verify the digital signature by using the public key of the KMS key outside of KMS. Use the GetPublicKey operation to download the pu

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.verify2({ xAmzTarget: XAmzTargetVerify.TrentServiceVerify });
} catch (err) {
  // TODO: Handle 'err' of type Operations.Verify2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .verify2({ xAmzTarget: XAmzTargetVerify.TrentServiceVerify })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerify](src/models/xamz-target-verify.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.verify2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.Verify2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.verify2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.Verify2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyMac2(request: Operations.VerifyMac2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.VerifyMac2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verifies the hash-based message authentication code (HMAC) for a specified message, HMAC KMS key, and MAC algorithm. To verify the HMAC, VerifyMac computes an HMAC using the message, HMAC KMS key, and MAC algorithm that you specify, and compares the computed HMAC to the HMAC that you specify. If the HMACs are identical, the verification succeeds; otherwise, it fails. Verification indicates that the message hasn't changed since the HMAC was calculated, and the specified key was used to generate and verify the HMAC. HMAC KMS keys and the HMAC algorithms that KMS uses conform to industry standards defined in RFC 2104. This operation is part of KMS support for HMAC KMS keys. For details, see HMAC keys in KMS in the Key Management Service Developer Guide. The KMS key that you use for this operation must be in a compatible key state. For details, see Key states of KMS keys in the Key Management Service Developer Guide. Cross-account use: Yes. To perform this operation with a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN in the value of the KeyId parameter. Required permissions: kms:VerifyMac (key policy) Related operations: GenerateMac Eventual cons

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.verifyMac2({ xAmzTarget: XAmzTargetVerifyMac.TrentServiceVerifyMac });
} catch (err) {
  // TODO: Handle 'err' of type Operations.VerifyMac2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .verifyMac2({ xAmzTarget: XAmzTargetVerifyMac.TrentServiceVerifyMac })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerifyMac](src/models/xamz-target-verify-mac.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.verifyMac2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.VerifyMac2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.verifyMac2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.VerifyMac2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

