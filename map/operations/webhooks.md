<!-- Generated file — do not edit; regenerated with the SDK. -->

# Webhooks — operations

Accessor: `client.webhooks` · Source: `src/resources/webhooks.ts` · 5 operations · Request and error types: namespace `Webhooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWebhook

- **Signature**: `createWebhook(request: Webhooks.CreateWebhookRequestParams, options?: RequestOptions): ApiPromise<CreatedWebhook, Webhooks.CreateWebhookError>`
- **Wire**: `POST /v2/accounts/{account_id}/webhooks`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `CreatedWebhook`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Webhooks.CreateWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.CreateWebhookRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateWebhookRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateWebhookRequest` | `createWebhookRequestSchema` | `src/models/create-webhook-request.ts` |
| `CreatedWebhook` | `createdWebhookSchema` | `src/models/created-webhook.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteWebhook

- **Signature**: `deleteWebhook(request: Webhooks.DeleteWebhookRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Webhooks.DeleteWebhookError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/webhooks/{webhook_id}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Webhooks.DeleteWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.DeleteWebhookRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `webhookId` | `path` | `webhook_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getWebhook

- **Signature**: `getWebhook(request: Webhooks.GetWebhookRequest, options?: RequestOptions): ApiPromise<Webhook, Webhooks.GetWebhookError>`
- **Wire**: `GET /v2/accounts/{account_id}/webhooks/{webhook_id}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Webhook`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Webhooks.GetWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.GetWebhookRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `webhookId` | `path` | `webhook_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Webhook` | `webhookSchema` | `src/models/webhook.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getWebhooks

- **Signature**: `getWebhooks(request: Webhooks.GetWebhooksRequest, options?: RequestOptions): ApiPromise<PaginatedWebhooksResponse, Webhooks.GetWebhooksError>`
- **Wire**: `GET /v2/accounts/{account_id}/webhooks`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedWebhooksResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Webhooks.GetWebhooksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.GetWebhooksRequest` (15):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `enabled` | `query` | — | `boolean` | no | — |
| `onReception` | `query` | `on_reception` | `boolean` | no | — |
| `onDelivered` | `query` | `on_delivered` | `boolean` | no | — |
| `onTransientError` | `query` | `on_transient_error` | `boolean` | no | — |
| `onFailed` | `query` | `on_failed` | `boolean` | no | — |
| `onBounced` | `query` | `on_bounced` | `boolean` | no | — |
| `onSuppressed` | `query` | `on_suppressed` | `boolean` | no | — |
| `onOpened` | `query` | `on_opened` | `boolean` | no | — |
| `onClicked` | `query` | `on_clicked` | `boolean` | no | — |
| `onSuppressionCreated` | `query` | `on_suppression_created` | `boolean` | no | — |
| `onDnsError` | `query` | `on_dns_error` | `boolean` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedWebhooksResponse` | `paginatedWebhooksResponseSchema` | `src/models/paginated-webhooks-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateWebhook

- **Signature**: `updateWebhook(request: Webhooks.UpdateWebhookRequestParams, options?: RequestOptions): ApiPromise<Webhook, Webhooks.UpdateWebhookError>`
- **Wire**: `PUT /v2/accounts/{account_id}/webhooks/{webhook_id}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Webhook`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Webhooks.UpdateWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.UpdateWebhookRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `webhookId` | `path` | `webhook_id` | `string` | yes |
| `body` | `body` | — | `UpdateWebhookRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateWebhookRequest` | `updateWebhookRequestSchema` | `src/models/update-webhook-request.ts` |
| `Webhook` | `webhookSchema` | `src/models/webhook.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

