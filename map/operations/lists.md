<!-- Generated file — do not edit; regenerated with the SDK. -->

# Lists — operations

Accessor: `client.lists` · Source: `src/resources/lists.ts` · 10 operations · Request and error types: namespace `Lists`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchAddListContacts

- **Signature**: `batchAddListContacts(request: Lists.BatchAddListContactsRequestParams, options?: RequestOptions): ApiPromise<BatchAddListContactsResponse, Lists.BatchAddListContactsError>`
- **Wire**: `POST /v2/accounts/{account_id}/lists/{list_id}/contacts/batch`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `BatchAddListContactsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.BatchAddListContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [429] `ErrorResponse` · `"errorResponse8"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.BatchAddListContactsRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `listId` | `path` | `list_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `BatchAddListContactsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchAddListContactsRequest` | `batchAddListContactsRequestSchema` | `src/models/batch-add-list-contacts-request.ts` |
| `BatchAddListContactsResponse` | `batchAddListContactsResponseSchema` | `src/models/batch-add-list-contacts-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### createList

- **Signature**: `createList(request: Lists.CreateListRequest, options?: RequestOptions): ApiPromise<ContactList, Lists.CreateListError>`
- **Wire**: `POST /v2/accounts/{account_id}/lists`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `ContactList`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.CreateListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.CreateListRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateContactListRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateContactListRequest` | `createContactListRequestSchema` | `src/models/create-contact-list-request.ts` |
| `ContactList` | `contactListSchema` | `src/models/contact-list.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteList

- **Signature**: `deleteList(request: Lists.DeleteListRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Lists.DeleteListError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/lists/{list_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.DeleteListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.DeleteListRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `listId` | `path` | `list_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteListContact

- **Signature**: `deleteListContact(request: Lists.DeleteListContactRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Lists.DeleteListContactError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/lists/{list_id}/contacts/{id_or_email}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.DeleteListContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.DeleteListContactRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `listId` | `path` | `list_id` | `string` | yes |
| `idOrEmail` | `path` | `id_or_email` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getContactLists

- **Signature**: `getContactLists(request: Lists.GetContactListsRequest, options?: RequestOptions): ApiPromise<PaginatedListContactsResponse, Lists.GetContactListsError>`
- **Wire**: `GET /v2/accounts/{account_id}/contacts/{id_or_email}/lists`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedListContactsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.GetContactListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.GetContactListsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `idOrEmail` | `path` | `id_or_email` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |
| `subscriptionStatus` | `query` | `subscription_status` | `SubscriptionStatusVariantIvzoyb` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionStatusVariantIvzoyb` | `subscriptionStatusVariantIvzoybSchema` | `src/models/subscription-status-variant-ivzoyb.ts` |
| `PaginatedListContactsResponse` | `paginatedListContactsResponseSchema` | `src/models/paginated-list-contacts-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getList

- **Signature**: `getList(request: Lists.GetListRequest, options?: RequestOptions): ApiPromise<ContactList, Lists.GetListError>`
- **Wire**: `GET /v2/accounts/{account_id}/lists/{list_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactList`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.GetListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.GetListRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `listId` | `path` | `list_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactList` | `contactListSchema` | `src/models/contact-list.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getListContacts

- **Signature**: `getListContacts(request: Lists.GetListContactsRequest, options?: RequestOptions): ApiPromise<PaginatedListContactsResponse, Lists.GetListContactsError>`
- **Wire**: `GET /v2/accounts/{account_id}/lists/{list_id}/contacts`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedListContactsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.GetListContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.GetListContactsRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `listId` | `path` | `list_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |
| `subscriptionStatus` | `query` | `subscription_status` | `SubscriptionStatusVariantIvzoyb` | no | — |
| `email` | `query` | — | `string` | no | — |
| `includeContacts` | `query` | `include_contacts` | `boolean` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionStatusVariantIvzoyb` | `subscriptionStatusVariantIvzoybSchema` | `src/models/subscription-status-variant-ivzoyb.ts` |
| `PaginatedListContactsResponse` | `paginatedListContactsResponseSchema` | `src/models/paginated-list-contacts-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getLists

- **Signature**: `getLists(request: Lists.GetListsRequest, options?: RequestOptions): ApiPromise<PaginatedContactListsResponse, Lists.GetListsError>`
- **Wire**: `GET /v2/accounts/{account_id}/lists`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedContactListsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.GetListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.GetListsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |
| `name` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedContactListsResponse` | `paginatedContactListsResponseSchema` | `src/models/paginated-contact-lists-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateList

- **Signature**: `updateList(request: Lists.UpdateListRequest, options?: RequestOptions): ApiPromise<ContactList, Lists.UpdateListError>`
- **Wire**: `PUT /v2/accounts/{account_id}/lists/{list_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactList`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.UpdateListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.UpdateListRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `listId` | `path` | `list_id` | `string` | yes |
| `body` | `body` | — | `UpdateContactListRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateContactListRequest` | `updateContactListRequestSchema` | `src/models/update-contact-list-request.ts` |
| `ContactList` | `contactListSchema` | `src/models/contact-list.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### upsertListContact

- **Signature**: `upsertListContact(request: Lists.UpsertListContactRequestParams, options?: RequestOptions): ApiPromise<ListContact, Lists.UpsertListContactError>`
- **Wire**: `PUT /v2/accounts/{account_id}/lists/{list_id}/contacts/{id_or_email}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListContact`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Lists.UpsertListContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.UpsertListContactRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `listId` | `path` | `list_id` | `string` | yes |
| `idOrEmail` | `path` | `id_or_email` | `string` | yes |
| `body` | `body` | — | `UpsertListContactRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpsertListContactRequest` | `upsertListContactRequestSchema` | `src/models/upsert-list-contact-request.ts` |
| `ListContact` | `listContactSchema` | `src/models/list-contact.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

