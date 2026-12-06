<!-- Generated file — do not edit; regenerated with the SDK. -->

# Suppressions — operations

Accessor: `client.suppressions` · Source: `src/resources/suppressions.ts` · 4 operations · Request and error types: namespace `Suppressions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSuppression

- **Signature**: `createSuppression(request: Suppressions.CreateSuppressionRequestParams, options?: RequestOptions): ApiPromise<CreateSuppressionResponse, Suppressions.CreateSuppressionError>`
- **Wire**: `POST /v2/accounts/{account_id}/suppressions`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `CreateSuppressionResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Suppressions.CreateSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suppressions.CreateSuppressionRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateSuppressionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSuppressionRequest` | `createSuppressionRequestSchema` | `src/models/create-suppression-request.ts` |
| `CreateSuppressionResponse` | `createSuppressionResponseSchema` | `src/models/create-suppression-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteAllSuppressions

- **Signature**: `deleteAllSuppressions(request: Suppressions.DeleteAllSuppressionsRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Suppressions.DeleteAllSuppressionsError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/suppressions/all`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Suppressions.DeleteAllSuppressionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suppressions.DeleteAllSuppressionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `domain` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteSuppression

- **Signature**: `deleteSuppression(request: Suppressions.DeleteSuppressionRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Suppressions.DeleteSuppressionError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/suppressions`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Suppressions.DeleteSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suppressions.DeleteSuppressionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `email` | `query` | — | `string` | yes |
| `domain` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSuppressions

- **Signature**: `getSuppressions(request: Suppressions.GetSuppressionsRequest, options?: RequestOptions): ApiPromise<PaginatedSuppressionsResponse, Suppressions.GetSuppressionsError>`
- **Wire**: `GET /v2/accounts/{account_id}/suppressions`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedSuppressionsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Suppressions.GetSuppressionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suppressions.GetSuppressionsRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `domain` | `query` | — | `string` | no | — |
| `email` | `query` | — | `string` | no | — |
| `fromTime` | `query` | `from_time` | `Date` (date-time) | no | — |
| `toTime` | `query` | `to_time` | `Date` (date-time) | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedSuppressionsResponse` | `paginatedSuppressionsResponseSchema` | `src/models/paginated-suppressions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

