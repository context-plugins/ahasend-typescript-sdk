<!-- Generated file — do not edit; regenerated with the SDK. -->

# CampaignTemplates — operations

Accessor: `client.campaignTemplates` · Source: `src/resources/campaign-templates.ts` · 5 operations · Request and error types: namespace `CampaignTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCampaignTemplate

- **Signature**: `createCampaignTemplate(request: CampaignTemplates.CreateCampaignTemplateRequestParams, options?: RequestOptions): ApiPromise<CampaignTemplate, CampaignTemplates.CreateCampaignTemplateError>`
- **Wire**: `POST /v2/accounts/{account_id}/campaign-templates`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `CampaignTemplate`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `CampaignTemplates.CreateCampaignTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CampaignTemplates.CreateCampaignTemplateRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateCampaignTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateCampaignTemplateRequest` | `createCampaignTemplateRequestSchema` | `src/models/create-campaign-template-request.ts` |
| `CampaignTemplate` | `campaignTemplateSchema` | `src/models/campaign-template.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteCampaignTemplate

- **Signature**: `deleteCampaignTemplate(request: CampaignTemplates.DeleteCampaignTemplateRequest, options?: RequestOptions): ApiPromise<SuccessResponse, CampaignTemplates.DeleteCampaignTemplateError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/campaign-templates/{template_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `CampaignTemplates.DeleteCampaignTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CampaignTemplates.DeleteCampaignTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCampaignTemplate

- **Signature**: `getCampaignTemplate(request: CampaignTemplates.GetCampaignTemplateRequest, options?: RequestOptions): ApiPromise<CampaignTemplate, CampaignTemplates.GetCampaignTemplateError>`
- **Wire**: `GET /v2/accounts/{account_id}/campaign-templates/{template_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CampaignTemplate`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `CampaignTemplates.GetCampaignTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CampaignTemplates.GetCampaignTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignTemplate` | `campaignTemplateSchema` | `src/models/campaign-template.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listCampaignTemplates

- **Signature**: `listCampaignTemplates(request: CampaignTemplates.ListCampaignTemplatesRequest, options?: RequestOptions): ApiPromise<PaginatedCampaignTemplatesResponse, CampaignTemplates.ListCampaignTemplatesError>`
- **Wire**: `GET /v2/accounts/{account_id}/campaign-templates`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedCampaignTemplatesResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `CampaignTemplates.ListCampaignTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CampaignTemplates.ListCampaignTemplatesRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedCampaignTemplatesResponse` | `paginatedCampaignTemplatesResponseSchema` | `src/models/paginated-campaign-templates-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateCampaignTemplate

- **Signature**: `updateCampaignTemplate(request: CampaignTemplates.UpdateCampaignTemplateRequestParams, options?: RequestOptions): ApiPromise<CampaignTemplate, CampaignTemplates.UpdateCampaignTemplateError>`
- **Wire**: `PUT /v2/accounts/{account_id}/campaign-templates/{template_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `CampaignTemplate`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `CampaignTemplates.UpdateCampaignTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [429] `ErrorResponse` · `"errorResponse8"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CampaignTemplates.UpdateCampaignTemplateRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `UpdateCampaignTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateCampaignTemplateRequest` | `updateCampaignTemplateRequestSchema` | `src/models/update-campaign-template-request.ts` |
| `CampaignTemplate` | `campaignTemplateSchema` | `src/models/campaign-template.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

