<!-- Generated file — do not edit; regenerated with the SDK. -->

# Grant — operations

Accessor: `client.grant` · Source: `src/resources/grant.ts` · 4 operations · Request and error types: namespace `Grant`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGrant

- **Signature**: `createGrant(request: Grant.CreateGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, Grant.CreateGrantError>`
- **Wire**: `POST /#CreateGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Grant.CreateGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error409"` [409] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Grant.CreateGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKeyManagementServiceGrantApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKeyManagementServiceGrantApi` | `xAmzTargetAwsKeyManagementServiceGrantApiSchema` | `src/models/xamz-target-aws-key-management-service-grant-api.ts` |

### listGrants

- **Signature**: `listGrants(request: Grant.ListGrantsRequestParams, options?: RequestOptions): ApiPromise<undefined, Grant.ListGrantsError>`
- **Wire**: `POST /#ListGrants`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Grant.ListGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Grant.ListGrantsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGrants` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGrants` | `xAmzTargetListGrantsSchema` | `src/models/xamz-target-list-grants.ts` |

### retireGrant

- **Signature**: `retireGrant(request: Grant.RetireGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, Grant.RetireGrantError>`
- **Wire**: `POST /#RetireGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Grant.RetireGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Grant.RetireGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRetireGrant` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRetireGrant` | `xAmzTargetRetireGrantSchema` | `src/models/xamz-target-retire-grant.ts` |

### revokeGrant

- **Signature**: `revokeGrant(request: Grant.RevokeGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, Grant.RevokeGrantError>`
- **Wire**: `POST /#RevokeGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `Grant.RevokeGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error412"` [412] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Grant.RevokeGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRevokeGrant` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRevokeGrant` | `xAmzTargetRevokeGrantSchema` | `src/models/xamz-target-revoke-grant.ts` |

