import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiKeySchema, type ApiKey } from "../models/api-key.js";
import {
  createApiKeyRequestInternalSchema,
  createApiKeyRequestSchema,
  type CreateApiKeyRequest,
} from "../models/create-api-key-request.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedApiKeysResponseSchema,
  type PaginatedApiKeysResponse,
} from "../models/paginated-api-keys-response.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import {
  updateApiKeyRequestUpdateApiKeyAnyOfSchema,
  type UpdateApiKeyRequestUpdateApiKeyAnyOf,
} from "../models/unions/update-api-key-request-update-api-key-any-of.js";
import {
  v2AccountsApiKeysResponseSchema,
  type V2AccountsApiKeysResponse,
} from "../models/v2-accounts-api-keys-response.js";
import type { Servers } from "../servers.js";

/**
 * Manage API keys for authentication and access control
 */
export class ApiKeys {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create API Key
   *
   * @remarks
   * Creates a new API key with the specified scopes
   *
   * @returns API key created successfully
   *
   * @throws {@link ApiKeys.CreateApiKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApiKey(
    request: ApiKeys.CreateApiKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<V2AccountsApiKeysResponse, ApiKeys.CreateApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/api-keys"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createApiKeyRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: v2AccountsApiKeysResponseSchema },
        errorFactory: ApiKeys.CreateApiKeyError,
      },
      options,
    );
  }

  /**
   * Delete API Key
   *
   * @remarks
   * Deletes an API key
   *
   * @returns API key deleted successfully
   *
   * @throws {@link ApiKeys.DeleteApiKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApiKey(
    request: ApiKeys.DeleteApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, ApiKeys.DeleteApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/api-keys/{key_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "key_id", value: request.keyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: ApiKeys.DeleteApiKeyError,
      },
      options,
    );
  }

  /**
   * Get API Key
   *
   * @remarks
   * Returns a specific API key by ID
   *
   * @returns API key details
   *
   * @throws {@link ApiKeys.GetApiKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiKey(
    request: ApiKeys.GetApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiKey, ApiKeys.GetApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/api-keys/{key_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "key_id", value: request.keyId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiKeySchema },
        errorFactory: ApiKeys.GetApiKeyError,
      },
      options,
    );
  }

  /**
   * Get API Keys
   *
   * @remarks
   * Returns a list of API keys for the account
   *
   * @returns List of API keys
   *
   * @throws {@link ApiKeys.GetApiKeysError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiKeys(
    request: ApiKeys.GetApiKeysRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedApiKeysResponse, ApiKeys.GetApiKeysError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/api-keys"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedApiKeysResponseSchema },
        errorFactory: ApiKeys.GetApiKeysError,
      },
      options,
    );
  }

  /**
   * Update API Key
   *
   * @remarks
   * Updates an existing API key's label and scopes
   *
   * @returns API key updated successfully
   *
   * @throws {@link ApiKeys.UpdateApiKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApiKey(
    request: ApiKeys.UpdateApiKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ApiKey, ApiKeys.UpdateApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/api-keys/{key_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "key_id", value: request.keyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateApiKeyRequestUpdateApiKeyAnyOfSchema },
      },
      {
        success: { kind: "json", schema: apiKeySchema },
        errorFactory: ApiKeys.UpdateApiKeyError,
      },
      options,
    );
  }
}

export namespace ApiKeys {
  export type CreateApiKeyRequestParams = {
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
    body: CreateApiKeyRequest;
  };

  export const createApiKeyRequestParamsSchema: Schema<CreateApiKeyRequestParams> = s.lazySchema(() =>
    s.object<CreateApiKeyRequestParams>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createApiKeyRequestSchema,
    }),
  );

  export class CreateApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApiKeyError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteApiKeyRequest = {
    /** Account ID */
    accountId: string;
    /** API Key ID */
    keyId: string;
  };

  export class DeleteApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiKeyError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetApiKeyRequest = {
    /** Account ID */
    accountId: string;
    /** API Key ID */
    keyId: string;
  };

  export class GetApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiKeyError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetApiKeysRequest = {
    /** Account ID */
    accountId: string;
    /** Maximum number of items to return @default 100 */
    limit?: number;
    /**
     * Pagination cursor for the next page. Provide the value provided in `next_cursor` from the
     * response.
     */
    after?: string;
    /** Pagination cursor for the previous page. */
    before?: string;
  };

  export const getApiKeysRequestSchema: Schema<GetApiKeysRequest> = s.lazySchema(() =>
    s.object<GetApiKeysRequest>({
      accountId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class GetApiKeysError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiKeysError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateApiKeyRequestParams = {
    /** Account ID */
    accountId: string;
    /** API Key ID */
    keyId: string;
    body: UpdateApiKeyRequestUpdateApiKeyAnyOf;
  };

  export class UpdateApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApiKeyError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
