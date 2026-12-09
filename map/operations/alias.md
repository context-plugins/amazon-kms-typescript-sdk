<!-- Generated file — do not edit; regenerated with the SDK. -->

# Alias — operations

Accessor: `client.alias` · Source: `src/resources/alias.ts` · 3 operations · Request and error types: namespace `Alias`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAlias

- **Signature**: `createAlias(request: Alias.CreateAliasRequestParams, options?: RequestOptions): ApiPromise<undefined, Alias.CreateAliasError>`
- **Wire**: `POST /#CreateAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Alias.CreateAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.CreateAliasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteAlias

- **Signature**: `deleteAlias(request: Alias.DeleteAliasRequestParams, options?: RequestOptions): ApiPromise<undefined, Alias.DeleteAliasError>`
- **Wire**: `POST /#DeleteAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Alias.DeleteAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.DeleteAliasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAlias` | `xAmzTargetDeleteAliasSchema` | `src/models/xamz-target-delete-alias.ts` |

### updateAlias

- **Signature**: `updateAlias(request: Alias.UpdateAliasRequestParams, options?: RequestOptions): ApiPromise<undefined, Alias.UpdateAliasError>`
- **Wire**: `POST /#UpdateAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Alias.UpdateAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.UpdateAliasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAlias` | `xAmzTargetUpdateAliasSchema` | `src/models/xamz-target-update-alias.ts` |

