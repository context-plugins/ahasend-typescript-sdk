<!-- Generated file — do not edit; regenerated with the SDK. -->

# Templates — operations

Accessor: `client.templates` · Source: `src/resources/templates.ts` · 11 operations · Request and error types: namespace `Templates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTemplate

- **Signature**: `createTemplate(request: Templates.CreateTemplateRequestParams, options?: RequestOptions): ApiPromise<Template, Templates.CreateTemplateError>`
- **Wire**: `POST /v2/accounts/{account_id}/templates`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `Template`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.CreateTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.CreateTemplateRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateTemplateRequest` | `createTemplateRequestSchema` | `src/models/create-template-request.ts` |
| `Template` | `templateSchema` | `src/models/template.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteTemplate

- **Signature**: `deleteTemplate(request: Templates.DeleteTemplateRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Templates.DeleteTemplateError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/templates/{template_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.DeleteTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.DeleteTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### discardTemplateDraft

- **Signature**: `discardTemplateDraft(request: Templates.DiscardTemplateDraftRequest, options?: RequestOptions): ApiPromise<Template, Templates.DiscardTemplateDraftError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/templates/{template_id}/draft`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Template`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.DiscardTemplateDraftError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.DiscardTemplateDraftRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Template` | `templateSchema` | `src/models/template.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getTemplate

- **Signature**: `getTemplate(request: Templates.GetTemplateRequest, options?: RequestOptions): ApiPromise<Template, Templates.GetTemplateError>`
- **Wire**: `GET /v2/accounts/{account_id}/templates/{template_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Template`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.GetTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.GetTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Template` | `templateSchema` | `src/models/template.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getTemplateDraft

- **Signature**: `getTemplateDraft(request: Templates.GetTemplateDraftRequest, options?: RequestOptions): ApiPromise<TemplateDraft, Templates.GetTemplateDraftError>`
- **Wire**: `GET /v2/accounts/{account_id}/templates/{template_id}/draft`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TemplateDraft`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.GetTemplateDraftError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.GetTemplateDraftRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TemplateDraft` | `templateDraftSchema` | `src/models/template-draft.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getTemplateVersion

- **Signature**: `getTemplateVersion(request: Templates.GetTemplateVersionRequest, options?: RequestOptions): ApiPromise<TemplateVersionDetail, Templates.GetTemplateVersionError>`
- **Wire**: `GET /v2/accounts/{account_id}/templates/{template_id}/versions/{version_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TemplateVersionDetail`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.GetTemplateVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.GetTemplateVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |
| `versionId` | `path` | `version_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TemplateVersionDetail` | `templateVersionDetailSchema` | `src/models/template-version-detail.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listTemplateVersions

- **Signature**: `listTemplateVersions(request: Templates.ListTemplateVersionsRequest, options?: RequestOptions): ApiPromise<TemplateVersionsResponse, Templates.ListTemplateVersionsError>`
- **Wire**: `GET /v2/accounts/{account_id}/templates/{template_id}/versions`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TemplateVersionsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.ListTemplateVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.ListTemplateVersionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TemplateVersionsResponse` | `templateVersionsResponseSchema` | `src/models/template-versions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listTemplates

- **Signature**: `listTemplates(request: Templates.ListTemplatesRequest, options?: RequestOptions): ApiPromise<PaginatedTemplatesResponse, Templates.ListTemplatesError>`
- **Wire**: `GET /v2/accounts/{account_id}/templates`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedTemplatesResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.ListTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.ListTemplatesRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedTemplatesResponse` | `paginatedTemplatesResponseSchema` | `src/models/paginated-templates-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### publishTemplate

- **Signature**: `publishTemplate(request: Templates.PublishTemplateRequest, options?: RequestOptions): ApiPromise<Template, Templates.PublishTemplateError>`
- **Wire**: `POST /v2/accounts/{account_id}/templates/{template_id}/publish`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Template`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.PublishTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [429] `ErrorResponse` · `"errorResponse8"` [500] `ErrorResponse` · `"errorResponse9"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.PublishTemplateRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Template` | `templateSchema` | `src/models/template.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### restoreTemplateVersion

- **Signature**: `restoreTemplateVersion(request: Templates.RestoreTemplateVersionRequestParams, options?: RequestOptions): ApiPromise<Template, Templates.RestoreTemplateVersionError>`
- **Wire**: `POST /v2/accounts/{account_id}/templates/{template_id}/versions/{version_id}/restore`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **Returns**: `Template`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.RestoreTemplateVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [429] `ErrorResponse` · `"errorResponse8"` [500] `ErrorResponse` · `"errorResponse9"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.RestoreTemplateVersionRequestParams` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |
| `versionId` | `path` | `version_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `RestoreTemplateVersionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestoreTemplateVersionRequest` | `restoreTemplateVersionRequestSchema` | `src/models/restore-template-version-request.ts` |
| `Template` | `templateSchema` | `src/models/template.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateTemplate

- **Signature**: `updateTemplate(request: Templates.UpdateTemplateRequestParams, options?: RequestOptions): ApiPromise<Template, Templates.UpdateTemplateError>`
- **Wire**: `PUT /v2/accounts/{account_id}/templates/{template_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `Template`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Templates.UpdateTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [429] `ErrorResponse` · `"errorResponse8"` [500] `ErrorResponse` · `"errorResponse9"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.UpdateTemplateRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `templateId` | `path` | `template_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `UpdateTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateTemplateRequest` | `updateTemplateRequestSchema` | `src/models/update-template-request.ts` |
| `Template` | `templateSchema` | `src/models/template.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

