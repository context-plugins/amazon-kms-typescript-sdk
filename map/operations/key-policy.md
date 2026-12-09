<!-- Generated file — do not edit; regenerated with the SDK. -->

# KeyPolicy — operations

Accessor: `client.keyPolicy` · Source: `src/resources/key-policy.ts` · 3 operations · Request and error types: namespace `KeyPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getKeyPolicy

- **Signature**: `getKeyPolicy(request: KeyPolicy.GetKeyPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, KeyPolicy.GetKeyPolicyError>`
- **Wire**: `POST /#GetKeyPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `KeyPolicy.GetKeyPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KeyPolicy.GetKeyPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKeyManagementServiceKeyPolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKeyManagementServiceKeyPolicyApi` | `xAmzTargetAwsKeyManagementServiceKeyPolicyApiSchema` | `src/models/xamz-target-aws-key-management-service-key-policy-api.ts` |

### listKeyPolicies

- **Signature**: `listKeyPolicies(request: KeyPolicy.ListKeyPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, KeyPolicy.ListKeyPoliciesError>`
- **Wire**: `POST /#ListKeyPolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `KeyPolicy.ListKeyPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KeyPolicy.ListKeyPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListKeyPolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListKeyPolicies` | `xAmzTargetListKeyPoliciesSchema` | `src/models/xamz-target-list-key-policies.ts` |

### putKeyPolicy

- **Signature**: `putKeyPolicy(request: KeyPolicy.PutKeyPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, KeyPolicy.PutKeyPolicyError>`
- **Wire**: `POST /#PutKeyPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKmsError` with `kind: "api"`, an instance of `KeyPolicy.PutKeyPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KeyPolicy.PutKeyPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutKeyPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutKeyPolicy` | `xAmzTargetPutKeyPolicySchema` | `src/models/xamz-target-put-key-policy.ts` |

