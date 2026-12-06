<!-- Generated file — do not edit; regenerated with the SDK. -->

# Domains — operations

Accessor: `client.domains` · Source: `src/resources/domains.ts` · 6 operations · Request and error types: namespace `Domains`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### checkDomainDns

- **Signature**: `checkDomainDns(request: Domains.CheckDomainDnsRequest, options?: RequestOptions): ApiPromise<Domain, Domains.CheckDomainDnsError>`
- **Wire**: `POST /v2/accounts/{account_id}/domains/{domain}/check-dns`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Domain`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Domains.CheckDomainDnsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [403] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.CheckDomainDnsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `domain` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Domain` | `domainSchema` | `src/models/domain.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### createDomain

- **Signature**: `createDomain(request: Domains.CreateDomainRequestParams, options?: RequestOptions): ApiPromise<Domain, Domains.CreateDomainError>`
- **Wire**: `POST /v2/accounts/{account_id}/domains`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `Domain`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Domains.CreateDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.CreateDomainRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateDomainRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateDomainRequest` | `createDomainRequestSchema` | `src/models/create-domain-request.ts` |
| `Domain` | `domainSchema` | `src/models/domain.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteDomain

- **Signature**: `deleteDomain(request: Domains.DeleteDomainRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Domains.DeleteDomainError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/domains/{domain}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Domains.DeleteDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.DeleteDomainRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `domain` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getDomain

- **Signature**: `getDomain(request: Domains.GetDomainRequest, options?: RequestOptions): ApiPromise<Domain, Domains.GetDomainError>`
- **Wire**: `GET /v2/accounts/{account_id}/domains/{domain}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Domain`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Domains.GetDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.GetDomainRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `domain` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Domain` | `domainSchema` | `src/models/domain.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getDomains

- **Signature**: `getDomains(request: Domains.GetDomainsRequest, options?: RequestOptions): ApiPromise<PaginatedDomainsResponse, Domains.GetDomainsError>`
- **Wire**: `GET /v2/accounts/{account_id}/domains`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedDomainsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Domains.GetDomainsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.GetDomainsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `dnsValid` | `query` | `dns_valid` | `boolean` | no | — |
| `sendingType` | `query` | `sending_type` | `SendingTypeGetDomains` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SendingTypeGetDomains` | `sendingTypeGetDomainsSchema` | `src/models/sending-type-get-domains.ts` |
| `PaginatedDomainsResponse` | `paginatedDomainsResponseSchema` | `src/models/paginated-domains-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateDomain

- **Signature**: `updateDomain(request: Domains.UpdateDomainRequestParams, options?: RequestOptions): ApiPromise<Domain, Domains.UpdateDomainError>`
- **Wire**: `PUT /v2/accounts/{account_id}/domains/{domain}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Domain`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Domains.UpdateDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.UpdateDomainRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `domain` | `path` | — | `string` | yes |
| `body` | `body` | — | `UpdateDomainRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateDomainRequest` | `updateDomainRequestSchema` | `src/models/update-domain-request.ts` |
| `Domain` | `domainSchema` | `src/models/domain.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

