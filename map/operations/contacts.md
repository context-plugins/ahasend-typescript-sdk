<!-- Generated file — do not edit; regenerated with the SDK. -->

# Contacts — operations

Accessor: `client.contacts` · Source: `src/resources/contacts.ts` · 6 operations · Request and error types: namespace `Contacts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchUpsertContacts

- **Signature**: `batchUpsertContacts(request: Contacts.BatchUpsertContactsRequestParams, options?: RequestOptions): ApiPromise<BatchUpsertContactsResponse, Contacts.BatchUpsertContactsError>`
- **Wire**: `POST /v2/accounts/{account_id}/contacts/batch`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `BatchUpsertContactsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Contacts.BatchUpsertContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.BatchUpsertContactsRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `BatchUpsertContactsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchUpsertContactsRequest` | `batchUpsertContactsRequestSchema` | `src/models/batch-upsert-contacts-request.ts` |
| `BatchUpsertContactsResponse` | `batchUpsertContactsResponseSchema` | `src/models/batch-upsert-contacts-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### createContact

- **Signature**: `createContact(request: Contacts.CreateContactRequestParams, options?: RequestOptions): ApiPromise<Contact, Contacts.CreateContactError>`
- **Wire**: `POST /v2/accounts/{account_id}/contacts`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `Contact`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Contacts.CreateContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.CreateContactRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateContactRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateContactRequest` | `createContactRequestSchema` | `src/models/create-contact-request.ts` |
| `Contact` | `contactSchema` | `src/models/contact.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteContact

- **Signature**: `deleteContact(request: Contacts.DeleteContactRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Contacts.DeleteContactError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/contacts/{id_or_email}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Contacts.DeleteContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [403] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.DeleteContactRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idOrEmail` | `path` | `id_or_email` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getContact

- **Signature**: `getContact(request: Contacts.GetContactRequest, options?: RequestOptions): ApiPromise<Contact, Contacts.GetContactError>`
- **Wire**: `GET /v2/accounts/{account_id}/contacts/{id_or_email}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Contact`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Contacts.GetContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [403] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.GetContactRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idOrEmail` | `path` | `id_or_email` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Contact` | `contactSchema` | `src/models/contact.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getContacts

- **Signature**: `getContacts(request: Contacts.GetContactsRequest, options?: RequestOptions): ApiPromise<PaginatedContactsResponse, Contacts.GetContactsError>`
- **Wire**: `GET /v2/accounts/{account_id}/contacts`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedContactsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Contacts.GetContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.GetContactsRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |
| `email` | `query` | — | `string` | no | — |
| `status` | `query` | — | `Status` | no | — |
| `subscribed` | `query` | — | `boolean` | no | — |
| `fromTime` | `query` | `from_time` | `Date` (date-time) | no | — |
| `toTime` | `query` | `to_time` | `Date` (date-time) | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status` | `statusSchema` | `src/models/status.ts` |
| `PaginatedContactsResponse` | `paginatedContactsResponseSchema` | `src/models/paginated-contacts-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateContact

- **Signature**: `updateContact(request: Contacts.UpdateContactRequestParams, options?: RequestOptions): ApiPromise<Contact, Contacts.UpdateContactError>`
- **Wire**: `PUT /v2/accounts/{account_id}/contacts/{id_or_email}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Contact`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Contacts.UpdateContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateContactRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idOrEmail` | `path` | `id_or_email` | `string` | yes |
| `body` | `body` | — | `UpdateContactRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateContactRequest` | `updateContactRequestSchema` | `src/models/update-contact-request.ts` |
| `Contact` | `contactSchema` | `src/models/contact.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

