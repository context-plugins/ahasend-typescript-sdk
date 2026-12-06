import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  createRouteRequestInternalSchema,
  createRouteRequestSchema,
  type CreateRouteRequest,
} from "../models/create-route-request.js";
import { createdRouteInternalSchema, type CreatedRoute } from "../models/created-route.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedRoutesResponseInternalSchema,
  type PaginatedRoutesResponse,
} from "../models/paginated-routes-response.js";
import { routeInternalSchema, type Route } from "../models/route.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import { updateRouteRequestInternalSchema, type UpdateRouteRequest } from "../models/update-route-request.js";
import type { Servers } from "../servers.js";

/**
 * Manage inbound email routing
 */
export class Routes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Route
   *
   * @remarks
   * Creates a new route for inbound email routing. Authorization uses the domain in `recipient`:
   * the global write role or its matching domain-specific write role is sufficient.
   *
   * @returns Route created successfully
   *
   * @throws {@link Routes.CreateRouteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRoute(
    request: Routes.CreateRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreatedRoute, Routes.CreateRouteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/routes"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createRouteRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createdRouteInternalSchema },
        errorFactory: Routes.CreateRouteError,
      },
      options,
    );
  }

  /**
   * Delete Route
   *
   * @remarks
   * Deletes a route. Access requires the global delete role or a delete role matching the route's
   * recipient domain.
   *
   * @returns Route deleted successfully
   *
   * @throws {@link Routes.DeleteRouteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRoute(
    request: Routes.DeleteRouteRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Routes.DeleteRouteError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/routes/{route_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "route_id", value: request.routeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Routes.DeleteRouteError,
      },
      options,
    );
  }

  /**
   * Get Route
   *
   * @remarks
   * Returns a specific route by ID. Access requires the global read role or a read role matching
   * the route's recipient domain.
   *
   * @returns Route details
   *
   * @throws {@link Routes.GetRouteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRoute(
    request: Routes.GetRouteRequest,
    options?: RequestOptions,
  ): ApiPromise<Route, Routes.GetRouteError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/routes/{route_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "route_id", value: request.routeId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: routeInternalSchema },
        errorFactory: Routes.GetRouteError,
      },
      options,
    );
  }

  /**
   * Get Routes
   *
   * @remarks
   * Returns a list of routes for the account. A domain-scoped key must provide the matching
   * `domain` query parameter; the global read role can list without that filter.
   *
   * @returns List of routes
   *
   * @throws {@link Routes.GetRoutesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRoutes(
    request: Routes.GetRoutesRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedRoutesResponse, Routes.GetRoutesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/routes"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "domain", value: request.domain, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedRoutesResponseInternalSchema },
        errorFactory: Routes.GetRoutesError,
      },
      options,
    );
  }

  /**
   * Update Route
   *
   * @remarks
   * Updates an existing route. A domain-scoped key must authorize the existing recipient domain
   * and, when `recipient` changes, the new domain; `routes:write:all` satisfies both checks.
   *
   * @returns Route updated successfully
   *
   * @throws {@link Routes.UpdateRouteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRoute(
    request: Routes.UpdateRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Route, Routes.UpdateRouteError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/routes/{route_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "route_id", value: request.routeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateRouteRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: routeInternalSchema },
        errorFactory: Routes.UpdateRouteError,
      },
      options,
    );
  }
}

export namespace Routes {
  export type CreateRouteRequestParams = {
    /** Account ID */
    accountId: string;
    /**
     * Optional idempotency key for safe request retries. Must be a unique string for each logical
     * request. An identical request with a completed stored outcome returns the original status and
     * body. An in-progress execution returns 409, a changed method/path/body returns 422, and a
     * released 5xx execution may run again. Keys for non-secret responses expire after 24 hours.
     * API-key create responses include a one-time `secret_key`, so successful encrypted replay
     * responses for those operations expire after 5 minutes.
     */
    idempotencyKey?: string;
    body: CreateRouteRequest;
  };

  export const createRouteRequestParamsSchema: Schema<CreateRouteRequestParams> = s.lazySchema(() =>
    s.object<CreateRouteRequestParams>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createRouteRequestSchema,
    }),
  );

  export class CreateRouteError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRouteError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteRouteRequest = {
    /** Account ID */
    accountId: string;
    /** Route ID */
    routeId: string;
  };

  export class DeleteRouteError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRouteError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRouteRequest = {
    /** Account ID */
    accountId: string;
    /** Route ID */
    routeId: string;
  };

  export class GetRouteError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRouteError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRoutesRequest = {
    /** Account ID */
    accountId: string;
    /**
     * Domain to filter routes by. Required when using a domain-scoped routes:read:{domain} API key.
     */
    domain?: string;
    /** Maximum number of items to return (1-100) @default 100 */
    limit?: number;
    /**
     * Pagination cursor for the next page. Provide the value provided in `next_cursor` from the
     * response.
     */
    after?: string;
    /** Pagination cursor for the previous page. */
    before?: string;
  };

  export const getRoutesRequestSchema: Schema<GetRoutesRequest> = s.lazySchema(() =>
    s.object<GetRoutesRequest>({
      accountId: s.string(),
      domain: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class GetRoutesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoutesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateRouteRequestParams = {
    /** Account ID */
    accountId: string;
    /** Route ID */
    routeId: string;
    body: UpdateRouteRequest;
  };

  export class UpdateRouteError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRouteError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
