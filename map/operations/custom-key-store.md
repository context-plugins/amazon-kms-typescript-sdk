<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomKeyStore — operations

Accessor: `client.customKeyStore` · Source: `src/resources/custom-key-store.ts` · 6 operations · Request and error types: namespace `CustomKeyStore`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### connectCustomKeyStore

- **Signature**: `connectCustomKeyStore(request: CustomKeyStore.ConnectCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, CustomKeyStore.ConnectCustomKeyStoreError>`
- **Wire**: `POST /#ConnectCustomKeyStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CustomKeyStore.ConnectCustomKeyStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomKeyStore.ConnectCustomKeyStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi` | `xAmzTargetAwsKeyManagementServiceCustomKeyStoreApiSchema` | `src/models/xamz-target-aws-key-management-service-custom-key-store-api.ts` |

### createCustomKeyStore

- **Signature**: `createCustomKeyStore(request: CustomKeyStore.CreateCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, CustomKeyStore.CreateCustomKeyStoreError>`
- **Wire**: `POST /#CreateCustomKeyStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CustomKeyStore.CreateCustomKeyStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomKeyStore.CreateCustomKeyStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCustomKeyStore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCustomKeyStore` | `xAmzTargetCreateCustomKeyStoreSchema` | `src/models/xamz-target-create-custom-key-store.ts` |

### deleteCustomKeyStore

- **Signature**: `deleteCustomKeyStore(request: CustomKeyStore.DeleteCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, CustomKeyStore.DeleteCustomKeyStoreError>`
- **Wire**: `POST /#DeleteCustomKeyStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CustomKeyStore.DeleteCustomKeyStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomKeyStore.DeleteCustomKeyStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCustomKeyStore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCustomKeyStore` | `xAmzTargetDeleteCustomKeyStoreSchema` | `src/models/xamz-target-delete-custom-key-store.ts` |

### describeCustomKeyStores

- **Signature**: `describeCustomKeyStores(request: CustomKeyStore.DescribeCustomKeyStoresRequestParams, options?: RequestOptions): ApiPromise<undefined, CustomKeyStore.DescribeCustomKeyStoresError>`
- **Wire**: `POST /#DescribeCustomKeyStores`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CustomKeyStore.DescribeCustomKeyStoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomKeyStore.DescribeCustomKeyStoresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeCustomKeyStores` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeCustomKeyStores` | `xAmzTargetDescribeCustomKeyStoresSchema` | `src/models/xamz-target-describe-custom-key-stores.ts` |

### disconnectCustomKeyStore

- **Signature**: `disconnectCustomKeyStore(request: CustomKeyStore.DisconnectCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, CustomKeyStore.DisconnectCustomKeyStoreError>`
- **Wire**: `POST /#DisconnectCustomKeyStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CustomKeyStore.DisconnectCustomKeyStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomKeyStore.DisconnectCustomKeyStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisconnectCustomKeyStore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisconnectCustomKeyStore` | `xAmzTargetDisconnectCustomKeyStoreSchema` | `src/models/xamz-target-disconnect-custom-key-store.ts` |

### updateCustomKeyStore

- **Signature**: `updateCustomKeyStore(request: CustomKeyStore.UpdateCustomKeyStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, CustomKeyStore.UpdateCustomKeyStoreError>`
- **Wire**: `POST /#UpdateCustomKeyStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `CustomKeyStore.UpdateCustomKeyStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomKeyStore.UpdateCustomKeyStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCustomKeyStore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCustomKeyStore` | `xAmzTargetUpdateCustomKeyStoreSchema` | `src/models/xamz-target-update-custom-key-store.ts` |

