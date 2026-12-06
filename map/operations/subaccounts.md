<!-- Generated file — do not edit; regenerated with the SDK. -->

# Subaccounts — operations

Accessor: `client.subaccounts` · Source: `src/resources/subaccounts.ts` · 14 operations · Request and error types: namespace `Subaccounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSubAccount

- **Signature**: `createSubAccount(request: Subaccounts.CreateSubAccountRequestParams, options?: RequestOptions): ApiPromise<SubAccount, Subaccounts.CreateSubAccountError>`
- **Wire**: `POST /v2/accounts/{account_id}/sub-accounts`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `SubAccount`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.CreateSubAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.CreateSubAccountRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateSubAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSubAccountRequest` | `createSubAccountRequestSchema` | `src/models/create-sub-account-request.ts` |
| `SubAccount` | `subAccountSchema` | `src/models/sub-account.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### createSubAccountApiKey

- **Signature**: `createSubAccountApiKey(request: Subaccounts.CreateSubAccountApiKeyRequest, options?: RequestOptions): ApiPromise<V2AccountsSubAccountsApiKeysResponse, Subaccounts.CreateSubAccountApiKeyError>`
- **Wire**: `POST /v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `V2AccountsSubAccountsApiKeysResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.CreateSubAccountApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.CreateSubAccountApiKeyRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateApiKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateApiKeyRequest` | `createApiKeyRequestSchema` | `src/models/create-api-key-request.ts` |
| `V2AccountsSubAccountsApiKeysResponse` | `v2AccountsSubAccountsApiKeysResponseSchema` | `src/models/v2-accounts-sub-accounts-api-keys-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteSubAccount

- **Signature**: `deleteSubAccount(request: Subaccounts.DeleteSubAccountRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Subaccounts.DeleteSubAccountError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/sub-accounts/{sub_account_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.DeleteSubAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.DeleteSubAccountRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteSubAccountApiKey

- **Signature**: `deleteSubAccountApiKey(request: Subaccounts.DeleteSubAccountApiKeyRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Subaccounts.DeleteSubAccountApiKeyError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys/{key_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.DeleteSubAccountApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.DeleteSubAccountApiKeyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |
| `keyId` | `path` | `key_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSubAccount

- **Signature**: `getSubAccount(request: Subaccounts.GetSubAccountRequest, options?: RequestOptions): ApiPromise<SubAccount, Subaccounts.GetSubAccountError>`
- **Wire**: `GET /v2/accounts/{account_id}/sub-accounts/{sub_account_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubAccount`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.GetSubAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.GetSubAccountRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubAccount` | `subAccountSchema` | `src/models/sub-account.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSubAccountApiKey

- **Signature**: `getSubAccountApiKey(request: Subaccounts.GetSubAccountApiKeyRequest, options?: RequestOptions): ApiPromise<ApiKey, Subaccounts.GetSubAccountApiKeyError>`
- **Wire**: `GET /v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys/{key_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiKey`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.GetSubAccountApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.GetSubAccountApiKeyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |
| `keyId` | `path` | `key_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiKey` | `apiKeySchema` | `src/models/api-key.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSubAccountsUsage

- **Signature**: `getSubAccountsUsage(request: Subaccounts.GetSubAccountsUsageRequest, options?: RequestOptions): ApiPromise<SubAccountUsageResponse, Subaccounts.GetSubAccountsUsageError>`
- **Wire**: `GET /v2/accounts/{account_id}/sub-accounts/usage`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubAccountUsageResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.GetSubAccountsUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.GetSubAccountsUsageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubAccountUsageResponse` | `subAccountUsageResponseSchema` | `src/models/sub-account-usage-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listSubAccountApiKeys

- **Signature**: `listSubAccountApiKeys(request: Subaccounts.ListSubAccountApiKeysRequest, options?: RequestOptions): ApiPromise<PaginatedApiKeysResponse, Subaccounts.ListSubAccountApiKeysError>`
- **Wire**: `GET /v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedApiKeysResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.ListSubAccountApiKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.ListSubAccountApiKeysRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedApiKeysResponse` | `paginatedApiKeysResponseSchema` | `src/models/paginated-api-keys-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listSubAccounts

- **Signature**: `listSubAccounts(request: Subaccounts.ListSubAccountsRequest, options?: RequestOptions): ApiPromise<PaginatedSubAccountsResponse, Subaccounts.ListSubAccountsError>`
- **Wire**: `GET /v2/accounts/{account_id}/sub-accounts`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedSubAccountsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.ListSubAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.ListSubAccountsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedSubAccountsResponse` | `paginatedSubAccountsResponseSchema` | `src/models/paginated-sub-accounts-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### suspendSubAccount

- **Signature**: `suspendSubAccount(request: Subaccounts.SuspendSubAccountRequestParams, options?: RequestOptions): ApiPromise<SubAccount, Subaccounts.SuspendSubAccountError>`
- **Wire**: `POST /v2/accounts/{account_id}/sub-accounts/{sub_account_id}/suspend`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubAccount`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.SuspendSubAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.SuspendSubAccountRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |
| `body` | `body` | — | `SuspendSubAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuspendSubAccountRequest` | `suspendSubAccountRequestSchema` | `src/models/suspend-sub-account-request.ts` |
| `SubAccount` | `subAccountSchema` | `src/models/sub-account.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### unpauseSubAccountDomain

- **Signature**: `unpauseSubAccountDomain(request: Subaccounts.UnpauseSubAccountDomainRequest, options?: RequestOptions): ApiPromise<Domain, Subaccounts.UnpauseSubAccountDomainError>`
- **Wire**: `POST /v2/accounts/{account_id}/sub-accounts/{sub_account_id}/domains/{domain}/unpause`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Domain`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.UnpauseSubAccountDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.UnpauseSubAccountDomainRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |
| `domain` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Domain` | `domainSchema` | `src/models/domain.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### unsuspendSubAccount

- **Signature**: `unsuspendSubAccount(request: Subaccounts.UnsuspendSubAccountRequest, options?: RequestOptions): ApiPromise<SubAccount, Subaccounts.UnsuspendSubAccountError>`
- **Wire**: `POST /v2/accounts/{account_id}/sub-accounts/{sub_account_id}/unsuspend`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubAccount`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.UnsuspendSubAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.UnsuspendSubAccountRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubAccount` | `subAccountSchema` | `src/models/sub-account.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateSubAccount

- **Signature**: `updateSubAccount(request: Subaccounts.UpdateSubAccountRequestParams, options?: RequestOptions): ApiPromise<SubAccount, Subaccounts.UpdateSubAccountError>`
- **Wire**: `PUT /v2/accounts/{account_id}/sub-accounts/{sub_account_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubAccount`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.UpdateSubAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.UpdateSubAccountRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |
| `body` | `body` | — | `UpdateSubAccountRequestUpdateSubAccountAnyOf` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateSubAccountRequestUpdateSubAccountAnyOf` | `updateSubAccountRequestUpdateSubAccountAnyOfSchema` | `src/models/unions/update-sub-account-request-update-sub-account-any-of.ts` |
| `SubAccount` | `subAccountSchema` | `src/models/sub-account.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateSubAccountApiKey

- **Signature**: `updateSubAccountApiKey(request: Subaccounts.UpdateSubAccountApiKeyRequest, options?: RequestOptions): ApiPromise<ApiKey, Subaccounts.UpdateSubAccountApiKeyError>`
- **Wire**: `PUT /v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys/{key_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiKey`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Subaccounts.UpdateSubAccountApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subaccounts.UpdateSubAccountApiKeyRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `subAccountId` | `path` | `sub_account_id` | `string` | yes |
| `keyId` | `path` | `key_id` | `string` | yes |
| `body` | `body` | — | `UpdateApiKeyRequestUpdateApiKeyAnyOf` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateApiKeyRequestUpdateApiKeyAnyOf` | `updateApiKeyRequestUpdateApiKeyAnyOfSchema` | `src/models/unions/update-api-key-request-update-api-key-any-of.ts` |
| `ApiKey` | `apiKeySchema` | `src/models/api-key.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

