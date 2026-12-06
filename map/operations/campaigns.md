<!-- Generated file — do not edit; regenerated with the SDK. -->

# Campaigns — operations

Accessor: `client.campaigns` · Source: `src/resources/campaigns.ts` · 11 operations · Request and error types: namespace `Campaigns`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCampaign

- **Signature**: `createCampaign(request: Campaigns.CreateCampaignRequestParams, options?: RequestOptions): ApiPromise<Campaign, Campaigns.CreateCampaignError>`
- **Wire**: `POST /v2/accounts/{account_id}/campaigns`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `Campaign`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.CreateCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.CreateCampaignRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateCampaignRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateCampaignRequest` | `createCampaignRequestSchema` | `src/models/create-campaign-request.ts` |
| `Campaign` | `campaignSchema` | `src/models/campaign.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteCampaign

- **Signature**: `deleteCampaign(request: Campaigns.DeleteCampaignRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Campaigns.DeleteCampaignError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/campaigns/{campaign_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.DeleteCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.DeleteCampaignRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `campaignId` | `path` | `campaign_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### duplicateCampaign

- **Signature**: `duplicateCampaign(request: Campaigns.DuplicateCampaignRequestParams, options?: RequestOptions): ApiPromise<Campaign, Campaigns.DuplicateCampaignError>`
- **Wire**: `POST /v2/accounts/{account_id}/campaigns/{campaign_id}/duplicate`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **Returns**: `Campaign`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.DuplicateCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [429] `ErrorResponse` · `"errorResponse8"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.DuplicateCampaignRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `campaignId` | `path` | `campaign_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `DuplicateCampaignRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DuplicateCampaignRequest` | `duplicateCampaignRequestSchema` | `src/models/duplicate-campaign-request.ts` |
| `Campaign` | `campaignSchema` | `src/models/campaign.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCampaign

- **Signature**: `getCampaign(request: Campaigns.GetCampaignRequest, options?: RequestOptions): ApiPromise<Campaign, Campaigns.GetCampaignError>`
- **Wire**: `GET /v2/accounts/{account_id}/campaigns/{campaign_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Campaign`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.GetCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.GetCampaignRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `campaignId` | `path` | `campaign_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Campaign` | `campaignSchema` | `src/models/campaign.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCampaignStats

- **Signature**: `getCampaignStats(request: Campaigns.GetCampaignStatsRequest, options?: RequestOptions): ApiPromise<CampaignStats, Campaigns.GetCampaignStatsError>`
- **Wire**: `GET /v2/accounts/{account_id}/campaigns/{campaign_id}/stats`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CampaignStats`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.GetCampaignStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.GetCampaignStatsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `campaignId` | `path` | `campaign_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignStats` | `campaignStatsSchema` | `src/models/campaign-stats.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listCampaignRecipients

- **Signature**: `listCampaignRecipients(request: Campaigns.ListCampaignRecipientsRequest, options?: RequestOptions): ApiPromise<PaginatedCampaignRecipientsResponse, Campaigns.ListCampaignRecipientsError>`
- **Wire**: `GET /v2/accounts/{account_id}/campaigns/{campaign_id}/recipients`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedCampaignRecipientsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.ListCampaignRecipientsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.ListCampaignRecipientsRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `campaignId` | `path` | `campaign_id` | `string` | yes | — |
| `status` | `query` | — | `string` | no | — |
| `bounceClassification` | `query` | `bounce_classification` | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedCampaignRecipientsResponse` | `paginatedCampaignRecipientsResponseSchema` | `src/models/paginated-campaign-recipients-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listCampaigns

- **Signature**: `listCampaigns(request: Campaigns.ListCampaignsRequest, options?: RequestOptions): ApiPromise<PaginatedCampaignsResponse, Campaigns.ListCampaignsError>`
- **Wire**: `GET /v2/accounts/{account_id}/campaigns`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedCampaignsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.ListCampaignsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.ListCampaignsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `status` | `query` | — | `CampaignStatus` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignStatus` | `campaignStatusSchema` | `src/models/campaign-status.ts` |
| `PaginatedCampaignsResponse` | `paginatedCampaignsResponseSchema` | `src/models/paginated-campaigns-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### sendCampaign

- **Signature**: `sendCampaign(request: Campaigns.SendCampaignRequestParams, options?: RequestOptions): ApiPromise<CampaignSend, Campaigns.SendCampaignError>`
- **Wire**: `POST /v2/accounts/{account_id}/campaigns/{campaign_id}/send`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **Returns**: `CampaignSend`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.SendCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"campaignNotReady"` [400] `CampaignNotReady` · `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [403] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.SendCampaignRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `campaignId` | `path` | `campaign_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `SendCampaignRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SendCampaignRequest` | `sendCampaignRequestSchema` | `src/models/send-campaign-request.ts` |
| `CampaignSend` | `campaignSendSchema` | `src/models/campaign-send.ts` |
| `CampaignNotReady` | `campaignNotReadySchema` | `src/models/campaign-not-ready.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### testCampaign

- **Signature**: `testCampaign(request: Campaigns.TestCampaignRequestParams, options?: RequestOptions): ApiPromise<CampaignTest, Campaigns.TestCampaignError>`
- **Wire**: `POST /v2/accounts/{account_id}/campaigns/{campaign_id}/test`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `CampaignTest`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.TestCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"campaignNotReady"` [400] `CampaignNotReady` · `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [403] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [500] `ErrorResponse` · `"errorResponse8"` [502] `ErrorResponse` · `"errorResponse9"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.TestCampaignRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `campaignId` | `path` | `campaign_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `TestCampaignRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TestCampaignRequest` | `testCampaignRequestSchema` | `src/models/test-campaign-request.ts` |
| `CampaignTest` | `campaignTestSchema` | `src/models/campaign-test.ts` |
| `CampaignNotReady` | `campaignNotReadySchema` | `src/models/campaign-not-ready.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### unscheduleCampaign

- **Signature**: `unscheduleCampaign(request: Campaigns.UnscheduleCampaignRequest, options?: RequestOptions): ApiPromise<Campaign, Campaigns.UnscheduleCampaignError>`
- **Wire**: `POST /v2/accounts/{account_id}/campaigns/{campaign_id}/unschedule`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Campaign`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.UnscheduleCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [429] `ErrorResponse` · `"errorResponse8"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.UnscheduleCampaignRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `campaignId` | `path` | `campaign_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Campaign` | `campaignSchema` | `src/models/campaign.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateCampaign

- **Signature**: `updateCampaign(request: Campaigns.UpdateCampaignRequestParams, options?: RequestOptions): ApiPromise<Campaign, Campaigns.UpdateCampaignError>`
- **Wire**: `PUT /v2/accounts/{account_id}/campaigns/{campaign_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `Campaign`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Campaigns.UpdateCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [422] `ErrorResponse` · `"errorResponse7"` [429] `ErrorResponse` · `"errorResponse8"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.UpdateCampaignRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `campaignId` | `path` | `campaign_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `UpdateCampaignRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateCampaignRequest` | `updateCampaignRequestSchema` | `src/models/update-campaign-request.ts` |
| `Campaign` | `campaignSchema` | `src/models/campaign.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

