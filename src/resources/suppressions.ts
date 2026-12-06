import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  createSuppressionRequestInternalSchema,
  createSuppressionRequestSchema,
  type CreateSuppressionRequest,
} from "../models/create-suppression-request.js";
import {
  createSuppressionResponseInternalSchema,
  type CreateSuppressionResponse,
} from "../models/create-suppression-response.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedSuppressionsResponseInternalSchema,
  type PaginatedSuppressionsResponse,
} from "../models/paginated-suppressions-response.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import type { Servers } from "../servers.js";

/**
 * Manage email suppressions
 */
export class Suppressions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Suppression
   *
   * @remarks
   * Creates a new suppression for an email address
   *
   * **Validation Requirements:**
   * - `email` must be a valid email address
   * - `expires_at` must be in RFC3339 format
   * - `domain` is optional - if not provided, applies to all account domains
   *
   * @returns Suppression created successfully
   *
   * @throws {@link Suppressions.CreateSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSuppression(
    request: Suppressions.CreateSuppressionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreateSuppressionResponse, Suppressions.CreateSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/suppressions"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createSuppressionRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createSuppressionResponseInternalSchema },
        errorFactory: Suppressions.CreateSuppressionError,
      },
      options,
    );
  }

  /**
   * Delete All Suppressions
   *
   * @remarks
   * Deletes the account's suppressions, except protected ones. A suppression is protected when the
   * recipient made the decision themselves, by unsubscribing or by reporting the message as spam;
   * those are kept. The response message reports how many were kept when any were.
   *
   * **Query Parameters:**
   * - `domain`: Optional domain filter to delete suppressions for specific domain only
   *
   * @returns Suppressions deleted successfully, protected ones kept
   *
   * @throws {@link Suppressions.DeleteAllSuppressionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAllSuppressions(
    request: Suppressions.DeleteAllSuppressionsRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Suppressions.DeleteAllSuppressionsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/suppressions/all"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [{ name: "domain", value: request.domain, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Suppressions.DeleteAllSuppressionsError,
      },
      options,
    );
  }

  /**
   * Delete Suppression
   *
   * @remarks
   * Deletes suppressions for an email address
   *
   * **Query Parameters:**
   * - `email`: Required email address to delete from suppression list
   * - `domain`: Optional domain filter to delete suppressions for specific domain only
   *
   * @returns Suppression deleted successfully
   *
   * @throws {@link Suppressions.DeleteSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSuppression(
    request: Suppressions.DeleteSuppressionRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Suppressions.DeleteSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/suppressions"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "email", value: request.email, schema: s.string() },
          { name: "domain", value: request.domain, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Suppressions.DeleteSuppressionError,
      },
      options,
    );
  }

  /**
   * Get Suppressions
   *
   * @remarks
   * Returns a list of suppressions for the account
   *
   * **Query Parameters:**
   * - `domain`: Filter by domain (optional)
   * - `email`: Filter by email (optional)
   * - `from_time`: Filter suppressions created after this time (RFC3339 format, optional)
   * - `to_time`: Filter suppressions created before this time (RFC3339 format, optional)
   * - `limit`: Maximum number of items to return (1-100, default: 100)
   * - `after`: Pagination cursor for the next page
   * - `before`: Pagination cursor for the previous page
   *
   * @returns List of suppressions
   *
   * @throws {@link Suppressions.GetSuppressionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSuppressions(
    request: Suppressions.GetSuppressionsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedSuppressionsResponse, Suppressions.GetSuppressionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/suppressions"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "domain", value: request.domain, schema: s.optional(s.string()) },
          { name: "email", value: request.email, schema: s.optional(s.string()) },
          { name: "from_time", value: request.fromTime, schema: s.optional(s.dateTime()) },
          { name: "to_time", value: request.toTime, schema: s.optional(s.dateTime()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedSuppressionsResponseInternalSchema },
        errorFactory: Suppressions.GetSuppressionsError,
      },
      options,
    );
  }
}

export namespace Suppressions {
  export type CreateSuppressionRequestParams = {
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
    body: CreateSuppressionRequest;
  };

  export const createSuppressionRequestParamsSchema: Schema<CreateSuppressionRequestParams> = s.lazySchema(
    () =>
      s.object<CreateSuppressionRequestParams>({
        accountId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: createSuppressionRequestSchema,
      }),
  );

  export class CreateSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSuppressionError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteAllSuppressionsRequest = {
    /** Account ID */
    accountId: string;
    /** Optional domain filter */
    domain?: string;
  };

  export class DeleteAllSuppressionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAllSuppressionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteSuppressionRequest = {
    /** Account ID */
    accountId: string;
    /** Email address */
    email: string;
    /** Optional domain filter */
    domain?: string;
  };

  export const deleteSuppressionRequestSchema: Schema<DeleteSuppressionRequest> = s.lazySchema(() =>
    s.object<DeleteSuppressionRequest>({
      accountId: s.string(),
      email: s.string().check(s.email()),
      domain: s.optional(s.string()),
    }),
  );

  export class DeleteSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSuppressionError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetSuppressionsRequest = {
    /** Account ID */
    accountId: string;
    /** Filter by domain */
    domain?: string;
    /** Email address */
    email?: string;
    /** Filter suppressions created after this time (RFC3339 format) */
    fromTime?: Date;
    /** Filter suppressions created before this time (RFC3339 format) */
    toTime?: Date;
    /** Maximum number of items to return (1-100) @default 100 */
    limit?: number;
    /**
     * Pagination cursor for the next page. Provide the value provided in `next_cursor` from the
     * response.
     */
    after?: string;
    /**
     * Pagination cursor for the previous page. Provide the value provided in `previous_cursor` from
     * the response.
     */
    before?: string;
  };

  export const getSuppressionsRequestSchema: Schema<GetSuppressionsRequest> = s.lazySchema(() =>
    s.object<GetSuppressionsRequest>({
      accountId: s.string(),
      domain: s.optional(s.string()),
      email: s.optional(s.string().check(s.email())),
      fromTime: s.optional(s.dateTime()),
      toTime: s.optional(s.dateTime()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class GetSuppressionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSuppressionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
