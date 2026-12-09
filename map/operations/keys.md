<!-- Generated file — do not edit; regenerated with the SDK. -->

# Keys — operations

Accessor: `client.keys` · Source: `src/resources/keys.ts` · 8 operations · Request and error types: namespace `Keys`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createKey

- **Signature**: `createKey(request: Keys.CreateKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Keys.CreateKeyError>`
- **Wire**: `POST /#CreateKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Keys.CreateKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error503"` [503] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.CreateKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKeyManagementServiceKeysApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKeyManagementServiceKeysApi` | `xAmzTargetAwsKeyManagementServiceKeysApiSchema` | `src/models/xamz-target-aws-key-management-service-keys-api.ts` |

### describeKey

- **Signature**: `describeKey(request: Keys.DescribeKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Keys.DescribeKeyError>`
- **Wire**: `POST /#DescribeKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Keys.DescribeKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.DescribeKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeKey` | `xAmzTargetDescribeKeySchema` | `src/models/xamz-target-describe-key.ts` |

### disableKey

- **Signature**: `disableKey(request: Keys.DisableKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Keys.DisableKeyError>`
- **Wire**: `POST /#DisableKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Keys.DisableKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.DisableKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableKey` | `xAmzTargetDisableKeySchema` | `src/models/xamz-target-disable-key.ts` |

### enableKey

- **Signature**: `enableKey(request: Keys.EnableKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Keys.EnableKeyError>`
- **Wire**: `POST /#EnableKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Keys.EnableKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.EnableKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableKey` | `xAmzTargetEnableKeySchema` | `src/models/xamz-target-enable-key.ts` |

### listKeys

- **Signature**: `listKeys(request: Keys.ListKeysRequestParams, options?: RequestOptions): ApiPromise<undefined, Keys.ListKeysError>`
- **Wire**: `POST /#ListKeys`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Keys.ListKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.ListKeysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListKeys` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListKeys` | `xAmzTargetListKeysSchema` | `src/models/xamz-target-list-keys.ts` |

### replicateKey

- **Signature**: `replicateKey(request: Keys.ReplicateKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Keys.ReplicateKeyError>`
- **Wire**: `POST /#ReplicateKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Keys.ReplicateKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.ReplicateKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReplicateKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReplicateKey` | `xAmzTargetReplicateKeySchema` | `src/models/xamz-target-replicate-key.ts` |

### rotateKeyOnDemand

- **Signature**: `rotateKeyOnDemand(request: Keys.RotateKeyOnDemandRequestParams, options?: RequestOptions): ApiPromise<undefined, Keys.RotateKeyOnDemandError>`
- **Wire**: `POST /#RotateKeyOnDemand`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Keys.RotateKeyOnDemandError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.RotateKeyOnDemandRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRotateKeyOnDemand` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRotateKeyOnDemand` | `xAmzTargetRotateKeyOnDemandSchema` | `src/models/xamz-target-rotate-key-on-demand.ts` |

### scheduleKeyDeletion

- **Signature**: `scheduleKeyDeletion(request: Keys.ScheduleKeyDeletionRequestParams, options?: RequestOptions): ApiPromise<undefined, Keys.ScheduleKeyDeletionError>`
- **Wire**: `POST /#ScheduleKeyDeletion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Keys.ScheduleKeyDeletionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.ScheduleKeyDeletionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetScheduleKeyDeletion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetScheduleKeyDeletion` | `xAmzTargetScheduleKeyDeletionSchema` | `src/models/xamz-target-schedule-key-deletion.ts` |

