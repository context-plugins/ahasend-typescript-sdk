<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApiKeys — operations

Accessor: `client.apiKeys` · Source: `src/resources/api-keys.ts` · 5 operations · Request and error types: namespace `ApiKeys`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApiKey

- **Signature**: `createApiKey(request: ApiKeys.CreateApiKeyRequestParams, options?: RequestOptions): ApiPromise<V2AccountsApiKeysResponse, ApiKeys.CreateApiKeyError>`
- **Wire**: `POST /v2/accounts/{account_id}/api-keys`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `V2AccountsApiKeysResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `ApiKeys.CreateApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeys.CreateApiKeyRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateApiKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateApiKeyRequest` | `createApiKeyRequestSchema` | `src/models/create-api-key-request.ts` |
| `V2AccountsApiKeysResponse` | `v2AccountsApiKeysResponseSchema` | `src/models/v2-accounts-api-keys-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteApiKey

- **Signature**: `deleteApiKey(request: ApiKeys.DeleteApiKeyRequest, options?: RequestOptions): ApiPromise<SuccessResponse, ApiKeys.DeleteApiKeyError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/api-keys/{key_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `ApiKeys.DeleteApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeys.DeleteApiKeyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `keyId` | `path` | `key_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getApiKey

- **Signature**: `getApiKey(request: ApiKeys.GetApiKeyRequest, options?: RequestOptions): ApiPromise<ApiKey, ApiKeys.GetApiKeyError>`
- **Wire**: `GET /v2/accounts/{account_id}/api-keys/{key_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiKey`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `ApiKeys.GetApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeys.GetApiKeyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `keyId` | `path` | `key_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiKey` | `apiKeySchema` | `src/models/api-key.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getApiKeys

- **Signature**: `getApiKeys(request: ApiKeys.GetApiKeysRequest, options?: RequestOptions): ApiPromise<PaginatedApiKeysResponse, ApiKeys.GetApiKeysError>`
- **Wire**: `GET /v2/accounts/{account_id}/api-keys`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedApiKeysResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `ApiKeys.GetApiKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeys.GetApiKeysRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedApiKeysResponse` | `paginatedApiKeysResponseSchema` | `src/models/paginated-api-keys-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateApiKey

- **Signature**: `updateApiKey(request: ApiKeys.UpdateApiKeyRequestParams, options?: RequestOptions): ApiPromise<ApiKey, ApiKeys.UpdateApiKeyError>`
- **Wire**: `PUT /v2/accounts/{account_id}/api-keys/{key_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiKey`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `ApiKeys.UpdateApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeys.UpdateApiKeyRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `keyId` | `path` | `key_id` | `string` | yes |
| `body` | `body` | — | `UpdateApiKeyRequestUpdateApiKeyAnyOf` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateApiKeyRequestUpdateApiKeyAnyOf` | `updateApiKeyRequestUpdateApiKeyAnyOfSchema` | `src/models/unions/update-api-key-request-update-api-key-any-of.ts` |
| `ApiKey` | `apiKeySchema` | `src/models/api-key.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

