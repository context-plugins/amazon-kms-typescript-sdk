<!-- Generated file — do not edit; regenerated with the SDK. -->

# CryptographicOperations — operations

Accessor: `client.cryptographicOperations` · Source: `src/resources/cryptographic-operations.ts` · 10 operations · Request and error types: namespace `CryptographicOperations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### decapsulate

- **Signature**: `decapsulate(request: CryptographicOperations.DecapsulateRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.DecapsulateError>`
- **Wire**: `POST /#Decapsulate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.DecapsulateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.DecapsulateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi` | `xAmzTargetAwsKeyManagementServiceCryptographicOperationsApiSchema` | `src/models/xamz-target-aws-key-management-service-cryptographic-operations-api.ts` |

### decrypt

- **Signature**: `decrypt(request: CryptographicOperations.DecryptRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.DecryptError>`
- **Wire**: `POST /#Decrypt`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.DecryptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.DecryptRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDecrypt` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDecrypt` | `xAmzTargetDecryptSchema` | `src/models/xamz-target-decrypt.ts` |

### deriveSharedSecret

- **Signature**: `deriveSharedSecret(request: CryptographicOperations.DeriveSharedSecretRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.DeriveSharedSecretError>`
- **Wire**: `POST /#DeriveSharedSecret`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.DeriveSharedSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.DeriveSharedSecretRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeriveSharedSecret` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeriveSharedSecret` | `xAmzTargetDeriveSharedSecretSchema` | `src/models/xamz-target-derive-shared-secret.ts` |

### encapsulate

- **Signature**: `encapsulate(request: CryptographicOperations.EncapsulateRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.EncapsulateError>`
- **Wire**: `POST /#Encapsulate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.EncapsulateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.EncapsulateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEncapsulate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEncapsulate` | `xAmzTargetEncapsulateSchema` | `src/models/xamz-target-encapsulate.ts` |

### encrypt

- **Signature**: `encrypt(request: CryptographicOperations.EncryptRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.EncryptError>`
- **Wire**: `POST /#Encrypt`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.EncryptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.EncryptRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEncrypt` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEncrypt` | `xAmzTargetEncryptSchema` | `src/models/xamz-target-encrypt.ts` |

### generateDataKey

- **Signature**: `generateDataKey(request: CryptographicOperations.GenerateDataKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.GenerateDataKeyError>`
- **Wire**: `POST /#GenerateDataKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.GenerateDataKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.GenerateDataKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGenerateDataKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGenerateDataKey` | `xAmzTargetGenerateDataKeySchema` | `src/models/xamz-target-generate-data-key.ts` |

### reEncrypt

- **Signature**: `reEncrypt(request: CryptographicOperations.ReEncryptRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.ReEncryptError>`
- **Wire**: `POST /#ReEncrypt`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.ReEncryptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.ReEncryptRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReEncrypt` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReEncrypt` | `xAmzTargetReEncryptSchema` | `src/models/xamz-target-re-encrypt.ts` |

### sign

- **Signature**: `sign(request: CryptographicOperations.SignRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.SignError>`
- **Wire**: `POST /#Sign`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.SignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.SignRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSign` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSign` | `xAmzTargetSignSchema` | `src/models/xamz-target-sign.ts` |

### verify

- **Signature**: `verify(request: CryptographicOperations.VerifyRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.VerifyError>`
- **Wire**: `POST /#Verify`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.VerifyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.VerifyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerify` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerify` | `xAmzTargetVerifySchema` | `src/models/xamz-target-verify.ts` |

### verifyMac

- **Signature**: `verifyMac(request: CryptographicOperations.VerifyMacRequestParams, options?: RequestOptions): ApiPromise<undefined, CryptographicOperations.VerifyMacError>`
- **Wire**: `POST /#VerifyMac`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CryptographicOperations.VerifyMacError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CryptographicOperations.VerifyMacRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerifyMac` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerifyMac` | `xAmzTargetVerifyMacSchema` | `src/models/xamz-target-verify-mac.ts` |

