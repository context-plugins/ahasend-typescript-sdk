<!-- Generated file — do not edit; regenerated with the SDK. -->

# Routes — operations

Accessor: `client.routes` · Source: `src/resources/routes.ts` · 5 operations · Request and error types: namespace `Routes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `ahasend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRoute

- **Signature**: `createRoute(request: Routes.CreateRouteRequestParams, options?: RequestOptions): ApiPromise<CreatedRoute, Routes.CreateRouteError>`
- **Wire**: `POST /v2/accounts/{account_id}/routes`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `CreatedRoute`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Routes.CreateRouteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [422] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.CreateRouteRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateRouteRequest` | `createRouteRequestSchema` | `src/models/create-route-request.ts` |
| `CreatedRoute` | `createdRouteSchema` | `src/models/created-route.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteRoute

- **Signature**: `deleteRoute(request: Routes.DeleteRouteRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Routes.DeleteRouteError>`
- **Wire**: `DELETE /v2/accounts/{account_id}/routes/{route_id}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Routes.DeleteRouteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.DeleteRouteRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `routeId` | `path` | `route_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRoute

- **Signature**: `getRoute(request: Routes.GetRouteRequest, options?: RequestOptions): ApiPromise<Route, Routes.GetRouteError>`
- **Wire**: `GET /v2/accounts/{account_id}/routes/{route_id}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Route`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Routes.GetRouteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.GetRouteRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `routeId` | `path` | `route_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Route` | `routeSchema` | `src/models/route.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRoutes

- **Signature**: `getRoutes(request: Routes.GetRoutesRequest, options?: RequestOptions): ApiPromise<PaginatedRoutesResponse, Routes.GetRoutesError>`
- **Wire**: `GET /v2/accounts/{account_id}/routes`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedRoutesResponse`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Routes.GetRoutesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.GetRoutesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes | — |
| `domain` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `after` | `query` | — | `string` | no | — |
| `before` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedRoutesResponse` | `paginatedRoutesResponseSchema` | `src/models/paginated-routes-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateRoute

- **Signature**: `updateRoute(request: Routes.UpdateRouteRequestParams, options?: RequestOptions): ApiPromise<Route, Routes.UpdateRouteError>`
- **Wire**: `PUT /v2/accounts/{account_id}/routes/{route_id}`
- **Auth**: any of `bearerAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Route`
- **Error**: `AhasendError` with `kind: "api"`, an instance of `Routes.UpdateRouteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.UpdateRouteRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `account_id` | `string` | yes |
| `routeId` | `path` | `route_id` | `string` | yes |
| `body` | `body` | — | `UpdateRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateRouteRequest` | `updateRouteRequestSchema` | `src/models/update-route-request.ts` |
| `Route` | `routeSchema` | `src/models/route.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

