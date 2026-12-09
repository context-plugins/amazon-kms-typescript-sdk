<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 30 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelKeyDeletion

- **Signature**: `cancelKeyDeletion(request: Operations.CancelKeyDeletionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CancelKeyDeletionError>`
- **Wire**: `POST /#CancelKeyDeletion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.CancelKeyDeletionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CancelKeyDeletionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCancelKeyDeletion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCancelKeyDeletion` | `xAmzTargetCancelKeyDeletionSchema` | `src/models/xamz-target-cancel-key-deletion.ts` |

### decapsulate2

- **Signature**: `decapsulate2(request: Operations.Decapsulate2Request, options?: RequestOptions): ApiPromise<undefined, Operations.Decapsulate2Error>`
- **Wire**: `POST /#Decapsulate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.Decapsulate2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.Decapsulate2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi` | `xAmzTargetAwsKeyManagementServiceCryptographicOperationsApiSchema` | `src/models/xamz-target-aws-key-management-service-cryptographic-operations-api.ts` |

### decrypt2

- **Signature**: `decrypt2(request: Operations.Decrypt2Request, options?: RequestOptions): ApiPromise<undefined, Operations.Decrypt2Error>`
- **Wire**: `POST /#Decrypt`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.Decrypt2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.Decrypt2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDecrypt` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDecrypt` | `xAmzTargetDecryptSchema` | `src/models/xamz-target-decrypt.ts` |

### deleteImportedKeyMaterial

- **Signature**: `deleteImportedKeyMaterial(request: Operations.DeleteImportedKeyMaterialRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteImportedKeyMaterialError>`
- **Wire**: `POST /#DeleteImportedKeyMaterial`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.DeleteImportedKeyMaterialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteImportedKeyMaterialRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteImportedKeyMaterial` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteImportedKeyMaterial` | `xAmzTargetDeleteImportedKeyMaterialSchema` | `src/models/xamz-target-delete-imported-key-material.ts` |

### deriveSharedSecret2

- **Signature**: `deriveSharedSecret2(request: Operations.DeriveSharedSecret2Request, options?: RequestOptions): ApiPromise<undefined, Operations.DeriveSharedSecret2Error>`
- **Wire**: `POST /#DeriveSharedSecret`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.DeriveSharedSecret2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeriveSharedSecret2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeriveSharedSecret` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeriveSharedSecret` | `xAmzTargetDeriveSharedSecretSchema` | `src/models/xamz-target-derive-shared-secret.ts` |

### encapsulate2

- **Signature**: `encapsulate2(request: Operations.Encapsulate2Request, options?: RequestOptions): ApiPromise<undefined, Operations.Encapsulate2Error>`
- **Wire**: `POST /#Encapsulate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.Encapsulate2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.Encapsulate2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEncapsulate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEncapsulate` | `xAmzTargetEncapsulateSchema` | `src/models/xamz-target-encapsulate.ts` |

### encrypt2

- **Signature**: `encrypt2(request: Operations.Encrypt2Request, options?: RequestOptions): ApiPromise<undefined, Operations.Encrypt2Error>`
- **Wire**: `POST /#Encrypt`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.Encrypt2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.Encrypt2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEncrypt` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEncrypt` | `xAmzTargetEncryptSchema` | `src/models/xamz-target-encrypt.ts` |

### generateDataKey2

- **Signature**: `generateDataKey2(request: Operations.GenerateDataKey2Request, options?: RequestOptions): ApiPromise<undefined, Operations.GenerateDataKey2Error>`
- **Wire**: `POST /#GenerateDataKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GenerateDataKey2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateDataKey2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGenerateDataKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGenerateDataKey` | `xAmzTargetGenerateDataKeySchema` | `src/models/xamz-target-generate-data-key.ts` |

### generateDataKeyPair

- **Signature**: `generateDataKeyPair(request: Operations.GenerateDataKeyPairRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GenerateDataKeyPairError>`
- **Wire**: `POST /#GenerateDataKeyPair`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GenerateDataKeyPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateDataKeyPairRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGenerateDataKeyPair` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGenerateDataKeyPair` | `xAmzTargetGenerateDataKeyPairSchema` | `src/models/xamz-target-generate-data-key-pair.ts` |

### generateDataKeyPairWithoutPlaintext

- **Signature**: `generateDataKeyPairWithoutPlaintext(request: Operations.GenerateDataKeyPairWithoutPlaintextRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GenerateDataKeyPairWithoutPlaintextError>`
- **Wire**: `POST /#GenerateDataKeyPairWithoutPlaintext`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GenerateDataKeyPairWithoutPlaintextError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateDataKeyPairWithoutPlaintextRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGenerateDataKeyPairWithoutPlaintext` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGenerateDataKeyPairWithoutPlaintext` | `xAmzTargetGenerateDataKeyPairWithoutPlaintextSchema` | `src/models/xamz-target-generate-data-key-pair-without-plaintext.ts` |

### generateDataKeyWithoutPlaintext

- **Signature**: `generateDataKeyWithoutPlaintext(request: Operations.GenerateDataKeyWithoutPlaintextRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GenerateDataKeyWithoutPlaintextError>`
- **Wire**: `POST /#GenerateDataKeyWithoutPlaintext`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GenerateDataKeyWithoutPlaintextError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateDataKeyWithoutPlaintextRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGenerateDataKeyWithoutPlaintext` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGenerateDataKeyWithoutPlaintext` | `xAmzTargetGenerateDataKeyWithoutPlaintextSchema` | `src/models/xamz-target-generate-data-key-without-plaintext.ts` |

### generateMac

- **Signature**: `generateMac(request: Operations.GenerateMacRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GenerateMacError>`
- **Wire**: `POST /#GenerateMac`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GenerateMacError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateMacRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGenerateMac` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGenerateMac` | `xAmzTargetGenerateMacSchema` | `src/models/xamz-target-generate-mac.ts` |

### generateRandom

- **Signature**: `generateRandom(request: Operations.GenerateRandomRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GenerateRandomError>`
- **Wire**: `POST /#GenerateRandom`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GenerateRandomError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error503"` [503] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateRandomRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGenerateRandom` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGenerateRandom` | `xAmzTargetGenerateRandomSchema` | `src/models/xamz-target-generate-random.ts` |

### getKeyLastUsage

- **Signature**: `getKeyLastUsage(request: Operations.GetKeyLastUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetKeyLastUsageError>`
- **Wire**: `POST /#GetKeyLastUsage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GetKeyLastUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetKeyLastUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetKeyLastUsage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetKeyLastUsage` | `xAmzTargetGetKeyLastUsageSchema` | `src/models/xamz-target-get-key-last-usage.ts` |

### getKeyRotationStatus

- **Signature**: `getKeyRotationStatus(request: Operations.GetKeyRotationStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetKeyRotationStatusError>`
- **Wire**: `POST /#GetKeyRotationStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GetKeyRotationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetKeyRotationStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetKeyRotationStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetKeyRotationStatus` | `xAmzTargetGetKeyRotationStatusSchema` | `src/models/xamz-target-get-key-rotation-status.ts` |

### getParametersForImport

- **Signature**: `getParametersForImport(request: Operations.GetParametersForImportRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetParametersForImportError>`
- **Wire**: `POST /#GetParametersForImport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GetParametersForImportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetParametersForImportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetParametersForImport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetParametersForImport` | `xAmzTargetGetParametersForImportSchema` | `src/models/xamz-target-get-parameters-for-import.ts` |

### getPublicKey

- **Signature**: `getPublicKey(request: Operations.GetPublicKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetPublicKeyError>`
- **Wire**: `POST /#GetPublicKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.GetPublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPublicKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPublicKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPublicKey` | `xAmzTargetGetPublicKeySchema` | `src/models/xamz-target-get-public-key.ts` |

### importKeyMaterial

- **Signature**: `importKeyMaterial(request: Operations.ImportKeyMaterialRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ImportKeyMaterialError>`
- **Wire**: `POST /#ImportKeyMaterial`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.ImportKeyMaterialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ImportKeyMaterialRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetImportKeyMaterial` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetImportKeyMaterial` | `xAmzTargetImportKeyMaterialSchema` | `src/models/xamz-target-import-key-material.ts` |

### listAliases

- **Signature**: `listAliases(request: Operations.ListAliasesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAliasesError>`
- **Wire**: `POST /#ListAliases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.ListAliasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAliasesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAliases` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAliases` | `xAmzTargetListAliasesSchema` | `src/models/xamz-target-list-aliases.ts` |

### listResourceTags

- **Signature**: `listResourceTags(request: Operations.ListResourceTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListResourceTagsError>`
- **Wire**: `POST /#ListResourceTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.ListResourceTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListResourceTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListResourceTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListResourceTags` | `xAmzTargetListResourceTagsSchema` | `src/models/xamz-target-list-resource-tags.ts` |

### listRetirableGrants

- **Signature**: `listRetirableGrants(request: Operations.ListRetirableGrantsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListRetirableGrantsError>`
- **Wire**: `POST /#ListRetirableGrants`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.ListRetirableGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRetirableGrantsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRetirableGrants` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRetirableGrants` | `xAmzTargetListRetirableGrantsSchema` | `src/models/xamz-target-list-retirable-grants.ts` |

### reEncrypt2

- **Signature**: `reEncrypt2(request: Operations.ReEncrypt2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ReEncrypt2Error>`
- **Wire**: `POST /#ReEncrypt`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.ReEncrypt2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ReEncrypt2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReEncrypt` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReEncrypt` | `xAmzTargetReEncryptSchema` | `src/models/xamz-target-re-encrypt.ts` |

### scheduleKeyDeletion2

- **Signature**: `scheduleKeyDeletion2(request: Operations.ScheduleKeyDeletion2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ScheduleKeyDeletion2Error>`
- **Wire**: `POST /#ScheduleKeyDeletion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.ScheduleKeyDeletion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ScheduleKeyDeletion2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetScheduleKeyDeletion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetScheduleKeyDeletion` | `xAmzTargetScheduleKeyDeletionSchema` | `src/models/xamz-target-schedule-key-deletion.ts` |

### sign2

- **Signature**: `sign2(request: Operations.Sign2Request, options?: RequestOptions): ApiPromise<undefined, Operations.Sign2Error>`
- **Wire**: `POST /#Sign`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.Sign2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.Sign2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSign` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSign` | `xAmzTargetSignSchema` | `src/models/xamz-target-sign.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateKeyDescription

- **Signature**: `updateKeyDescription(request: Operations.UpdateKeyDescriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateKeyDescriptionError>`
- **Wire**: `POST /#UpdateKeyDescription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.UpdateKeyDescriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateKeyDescriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateKeyDescription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateKeyDescription` | `xAmzTargetUpdateKeyDescriptionSchema` | `src/models/xamz-target-update-key-description.ts` |

### updatePrimaryRegion

- **Signature**: `updatePrimaryRegion(request: Operations.UpdatePrimaryRegionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdatePrimaryRegionError>`
- **Wire**: `POST /#UpdatePrimaryRegion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.UpdatePrimaryRegionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePrimaryRegionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePrimaryRegion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePrimaryRegion` | `xAmzTargetUpdatePrimaryRegionSchema` | `src/models/xamz-target-update-primary-region.ts` |

### verify2

- **Signature**: `verify2(request: Operations.Verify2Request, options?: RequestOptions): ApiPromise<undefined, Operations.Verify2Error>`
- **Wire**: `POST /#Verify`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.Verify2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.Verify2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerify` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerify` | `xAmzTargetVerifySchema` | `src/models/xamz-target-verify.ts` |

### verifyMac2

- **Signature**: `verifyMac2(request: Operations.VerifyMac2Request, options?: RequestOptions): ApiPromise<undefined, Operations.VerifyMac2Error>`
- **Wire**: `POST /#VerifyMac`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Operations.VerifyMac2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.VerifyMac2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerifyMac` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerifyMac` | `xAmzTargetVerifyMacSchema` | `src/models/xamz-target-verify-mac.ts` |

