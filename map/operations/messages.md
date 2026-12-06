<!-- Generated file — do not edit; regenerated with the SDK. -->

# Messages — operations

Accessor: `client.messages` · Source: `src/resources/messages.ts` · 6 operations · Request and error types: namespace `Messages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelMessage

- **Signature**: `cancelMessage(request: Messages.CancelMessageRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Messages.CancelMessageError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/messages/{message_id}/cancel`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Messages.CancelMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.CancelMessageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `messageId` | `path` | `message_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### createConversationMessage

- **Signature**: `createConversationMessage(request: Messages.CreateConversationMessageRequestParams, options?: RequestOptions): ApiPromise<CreateMessageResponse, Messages.CreateConversationMessageError>`
- **Wire**: `POST /v2/accounts/{account_id}/messages/conversation`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `CreateMessageResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Messages.CreateConversationMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.CreateConversationMessageRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateConversationMessageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateConversationMessageRequest` | `createConversationMessageRequestSchema` | `src/models/create-conversation-message-request.ts` |
| `CreateMessageResponse` | `createMessageResponseSchema` | `src/models/create-message-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### createMessage

- **Signature**: `createMessage(request: Messages.CreateMessageRequestParams, options?: RequestOptions): ApiPromise<CreateMessageResponse, Messages.CreateMessageError>`
- **Wire**: `POST /v2/accounts/{account_id}/messages`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `CreateMessageResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Messages.CreateMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.CreateMessageRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateMessageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateMessageRequest` | `createMessageRequestSchema` | `src/models/create-message-request.ts` |
| `CreateMessageResponse` | `createMessageResponseSchema` | `src/models/create-message-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### createTemplateMessage

- **Signature**: `createTemplateMessage(request: Messages.CreateTemplateMessageRequestParams, options?: RequestOptions): ApiPromise<CreateMessageResponse, Messages.CreateTemplateMessageError>`
- **Wire**: `POST /v2/accounts/{account_id}/messages/template`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `CreateMessageResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Messages.CreateTemplateMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"errorResponse8"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.CreateTemplateMessageRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateTemplateMessageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateTemplateMessageRequest` | `createTemplateMessageRequestSchema` | `src/models/create-template-message-request.ts` |
| `CreateMessageResponse` | `createMessageResponseSchema` | `src/models/create-message-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getMessage

- **Signature**: `getMessage(request: Messages.GetMessageRequest, options?: RequestOptions): ApiPromise<Message, Messages.GetMessageError>`
- **Wire**: `GET /v2/accounts/{account_id}/messages/{message_id}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Message`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Messages.GetMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.GetMessageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `messageId` | `path` | `message_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Message` | `messageSchema` | `src/models/message.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getMessages

- **Signature**: `getMessages(request: Messages.GetMessagesRequest, options?: RequestOptions): ApiPromise<PaginatedMessagesResponse, Messages.GetMessagesError>`
- **Wire**: `GET /v2/accounts/{account_id}/messages`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedMessagesResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Messages.GetMessagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.GetMessagesRequest` (12):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `status` | `query` | — | `string` | no | — |
| `sender` | `query` | — | `string` | no | — |
| `recipient` | `query` | — | `string` | no | — |
| `subject` | `query` | — | `string` | no | — |
| `messageIdHeader` | `query` | `message_id_header` | `string` | no | — |
| `tags` | `query` | — | `string` | no | — |
| `fromTime` | `query` | `from_time` | `Date` (date-time) | no | — |
| `toTime` | `query` | `to_time` | `Date` (date-time) | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedMessagesResponse` | `paginatedMessagesResponseSchema` | `src/models/paginated-messages-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

