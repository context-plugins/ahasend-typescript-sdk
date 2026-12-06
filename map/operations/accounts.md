<!-- Generated file — do not edit; regenerated with the SDK. -->

# Accounts — operations

Accessor: `client.accounts` · Source: `src/resources/accounts.ts` · 5 operations · Request and error types: namespace `Accounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addAccountMember

- **Signature**: `addAccountMember(request: Accounts.AddAccountMemberRequest, options?: RequestOptions): ApiPromise<UserAccount, Accounts.AddAccountMemberError>`
- **Wire**: `POST /v2/accounts/{account_id}/members`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `UserAccount`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Accounts.AddAccountMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.AddAccountMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `AddMemberRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AddMemberRequest` | `addMemberRequestSchema` | `src/models/add-member-request.ts` |
| `UserAccount` | `userAccountSchema` | `src/models/user-account.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getAccount

- **Signature**: `getAccount(request: Accounts.GetAccountRequest, options?: RequestOptions): ApiPromise<Account, Accounts.GetAccountError>`
- **Wire**: `GET /v2/accounts/{account_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Account`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Accounts.GetAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.GetAccountRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Account` | `accountSchema` | `src/models/account.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getAccountMembers

- **Signature**: `getAccountMembers(request: Accounts.GetAccountMembersRequest, options?: RequestOptions): ApiPromise<AccountMembersResponse, Accounts.GetAccountMembersError>`
- **Wire**: `GET /v2/accounts/{account_id}/members`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountMembersResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Accounts.GetAccountMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.GetAccountMembersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountMembersResponse` | `accountMembersResponseSchema` | `src/models/account-members-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### removeAccountMember

- **Signature**: `removeAccountMember(request: Accounts.RemoveAccountMemberRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Accounts.RemoveAccountMemberError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/members/{user_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Accounts.RemoveAccountMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.RemoveAccountMemberRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `userId` | `path` | `user_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateAccount

- **Signature**: `updateAccount(request: Accounts.UpdateAccountRequestParams, options?: RequestOptions): ApiPromise<Account, Accounts.UpdateAccountError>`
- **Wire**: `PUT /v2/accounts/{account_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Account`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Accounts.UpdateAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.UpdateAccountRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `body` | `body` | — | `UpdateAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateAccountRequest` | `updateAccountRequestSchema` | `src/models/update-account-request.ts` |
| `Account` | `accountSchema` | `src/models/account.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

