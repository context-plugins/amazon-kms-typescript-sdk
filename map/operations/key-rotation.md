<!-- Generated file — do not edit; regenerated with the SDK. -->

# KeyRotation — operations

Accessor: `client.keyRotation` · Source: `src/resources/key-rotation.ts` · 3 operations · Request and error types: namespace `KeyRotation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disableKeyRotation

- **Signature**: `disableKeyRotation(request: KeyRotation.DisableKeyRotationRequestParams, options?: RequestOptions): ApiPromise<undefined, KeyRotation.DisableKeyRotationError>`
- **Wire**: `POST /#DisableKeyRotation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `KeyRotation.DisableKeyRotationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KeyRotation.DisableKeyRotationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKeyManagementServiceKeyRotationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKeyManagementServiceKeyRotationApi` | `xAmzTargetAwsKeyManagementServiceKeyRotationApiSchema` | `src/models/xamz-target-aws-key-management-service-key-rotation-api.ts` |

### enableKeyRotation

- **Signature**: `enableKeyRotation(request: KeyRotation.EnableKeyRotationRequestParams, options?: RequestOptions): ApiPromise<undefined, KeyRotation.EnableKeyRotationError>`
- **Wire**: `POST /#EnableKeyRotation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `KeyRotation.EnableKeyRotationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KeyRotation.EnableKeyRotationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableKeyRotation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableKeyRotation` | `xAmzTargetEnableKeyRotationSchema` | `src/models/xamz-target-enable-key-rotation.ts` |

### listKeyRotations

- **Signature**: `listKeyRotations(request: KeyRotation.ListKeyRotationsRequestParams, options?: RequestOptions): ApiPromise<undefined, KeyRotation.ListKeyRotationsError>`
- **Wire**: `POST /#ListKeyRotations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `KeyRotation.ListKeyRotationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KeyRotation.ListKeyRotationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListKeyRotations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListKeyRotations` | `xAmzTargetListKeyRotationsSchema` | `src/models/xamz-target-list-key-rotations.ts` |

