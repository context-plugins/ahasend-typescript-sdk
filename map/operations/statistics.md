<!-- Generated file — do not edit; regenerated with the SDK. -->

# Statistics — operations

Accessor: `client.statistics` · Source: `src/resources/statistics.ts` · 3 operations · Request and error types: namespace `Statistics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBounceStatistics

- **Signature**: `getBounceStatistics(request: Statistics.GetBounceStatisticsRequest, options?: RequestOptions): ApiPromise<BounceStatisticsResponse, Statistics.GetBounceStatisticsError>`
- **Wire**: `GET /v2/accounts/{account_id}/statistics/transactional/bounce`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BounceStatisticsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Statistics.GetBounceStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Statistics.GetBounceStatisticsRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `fromTime` | `query` | `from_time` | `Date` (date-time) | no | — |
| `toTime` | `query` | `to_time` | `Date` (date-time) | no | — |
| `senderDomain` | `query` | `sender_domain` | `string` | no | — |
| `recipientDomains` | `query` | `recipient_domains` | `string` | no | — |
| `tags` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group_by` | `GroupBy` | no | `GroupBy.Day` |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupBy` | `groupBySchema` | `src/models/group-by.ts` |
| `BounceStatisticsResponse` | `bounceStatisticsResponseSchema` | `src/models/bounce-statistics-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getDeliverabilityStatistics

- **Signature**: `getDeliverabilityStatistics(request: Statistics.GetDeliverabilityStatisticsRequest, options?: RequestOptions): ApiPromise<DeliverabilityStatisticsResponse, Statistics.GetDeliverabilityStatisticsError>`
- **Wire**: `GET /v2/accounts/{account_id}/statistics/transactional/deliverability`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DeliverabilityStatisticsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Statistics.GetDeliverabilityStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Statistics.GetDeliverabilityStatisticsRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `fromTime` | `query` | `from_time` | `Date` (date-time) | no | — |
| `toTime` | `query` | `to_time` | `Date` (date-time) | no | — |
| `senderDomain` | `query` | `sender_domain` | `string` | no | — |
| `recipientDomains` | `query` | `recipient_domains` | `string` | no | — |
| `tags` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group_by` | `GroupBy` | no | `GroupBy.Day` |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupBy` | `groupBySchema` | `src/models/group-by.ts` |
| `DeliverabilityStatisticsResponse` | `deliverabilityStatisticsResponseSchema` | `src/models/deliverability-statistics-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getDeliveryTimeStatistics

- **Signature**: `getDeliveryTimeStatistics(request: Statistics.GetDeliveryTimeStatisticsRequest, options?: RequestOptions): ApiPromise<DeliveryTimeStatisticsResponse, Statistics.GetDeliveryTimeStatisticsError>`
- **Wire**: `GET /v2/accounts/{account_id}/statistics/transactional/delivery-time`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DeliveryTimeStatisticsResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Statistics.GetDeliveryTimeStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Statistics.GetDeliveryTimeStatisticsRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `fromTime` | `query` | `from_time` | `Date` (date-time) | no | — |
| `toTime` | `query` | `to_time` | `Date` (date-time) | no | — |
| `senderDomain` | `query` | `sender_domain` | `string` | no | — |
| `recipientDomains` | `query` | `recipient_domains` | `string` | no | — |
| `tags` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group_by` | `GroupBy` | no | `GroupBy.Day` |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupBy` | `groupBySchema` | `src/models/group-by.ts` |
| `DeliveryTimeStatisticsResponse` | `deliveryTimeStatisticsResponseSchema` | `src/models/delivery-time-statistics-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

