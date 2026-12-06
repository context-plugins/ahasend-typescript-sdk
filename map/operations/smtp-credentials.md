<!-- Generated file — do not edit; regenerated with the SDK. -->

# SmtpCredentials — operations

Accessor: `client.smtpCredentials` · Source: `src/resources/smtp-credentials.ts` · 4 operations · Request and error types: namespace `SmtpCredentials`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSmtpCredential

- **Signature**: `createSmtpCredential(request: SmtpCredentials.CreateSmtpCredentialRequestParams, options?: RequestOptions): ApiPromise<CreatedSmtpCredential, SmtpCredentials.CreateSmtpCredentialError>`
- **Wire**: `POST /v2/accounts/{account_id}/smtp-credentials`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `CreatedSmtpCredential`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `SmtpCredentials.CreateSmtpCredentialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SmtpCredentials.CreateSmtpCredentialRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateSmtpCredentialRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSmtpCredentialRequest` | `createSmtpCredentialRequestSchema` | `src/models/create-smtp-credential-request.ts` |
| `CreatedSmtpCredential` | `createdSmtpCredentialSchema` | `src/models/created-smtp-credential.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteSmtpCredential

- **Signature**: `deleteSmtpCredential(request: SmtpCredentials.DeleteSmtpCredentialRequest, options?: RequestOptions): ApiPromise<SuccessResponse, SmtpCredentials.DeleteSmtpCredentialError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/smtp-credentials/{smtp_credential_id}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `SmtpCredentials.DeleteSmtpCredentialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SmtpCredentials.DeleteSmtpCredentialRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `smtpCredentialId` | `path` | `smtp_credential_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSmtpCredential

- **Signature**: `getSmtpCredential(request: SmtpCredentials.GetSmtpCredentialRequest, options?: RequestOptions): ApiPromise<SmtpCredential, SmtpCredentials.GetSmtpCredentialError>`
- **Wire**: `GET /v2/accounts/{account_id}/smtp-credentials/{smtp_credential_id}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SmtpCredential`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `SmtpCredentials.GetSmtpCredentialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SmtpCredentials.GetSmtpCredentialRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `smtpCredentialId` | `path` | `smtp_credential_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SmtpCredential` | `smtpCredentialSchema` | `src/models/smtp-credential.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSmtpCredentials

- **Signature**: `getSmtpCredentials(request: SmtpCredentials.GetSmtpCredentialsRequest, options?: RequestOptions): ApiPromise<PaginatedSmtpCredentialsResponse, SmtpCredentials.GetSmtpCredentialsError>`
- **Wire**: `GET /v2/accounts/{account_id}/smtp-credentials`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedSmtpCredentialsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `SmtpCredentials.GetSmtpCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SmtpCredentials.GetSmtpCredentialsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedSmtpCredentialsResponse` | `paginatedSmtpCredentialsResponseSchema` | `src/models/paginated-smtp-credentials-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

