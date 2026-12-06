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
  createWebhookRequestInternalSchema,
  createWebhookRequestSchema,
  type CreateWebhookRequest,
} from "../models/create-webhook-request.js";
import { createdWebhookInternalSchema, type CreatedWebhook } from "../models/created-webhook.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedWebhooksResponseInternalSchema,
  type PaginatedWebhooksResponse,
} from "../models/paginated-webhooks-response.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import {
  updateWebhookRequestInternalSchema,
  type UpdateWebhookRequest,
} from "../models/update-webhook-request.js";
import { webhookInternalSchema, type Webhook } from "../models/webhook.js";
import type { Servers } from "../servers.js";

/**
 * Manage webhook notifications
 */
export class Webhooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Webhook
   *
   * @remarks
   * Creates a new webhook for event notifications. A `scoped` webhook requires at least one domain
   * and the key must have write permission for every supplied domain. A `global` webhook requires
   * `webhooks:write:all`; supplied domains are accepted but ignored, and the response contains
   * `domains: []`.
   *
   * @returns Webhook created successfully
   *
   * @throws {@link Webhooks.CreateWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWebhook(
    request: Webhooks.CreateWebhookRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreatedWebhook, Webhooks.CreateWebhookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/webhooks"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createWebhookRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createdWebhookInternalSchema },
        errorFactory: Webhooks.CreateWebhookError,
      },
      options,
    );
  }

  /**
   * Delete Webhook
   *
   * @remarks
   * Deletes a webhook. Access requires the global delete role or a delete role matching at least
   * one associated domain.
   *
   * @returns Webhook deleted successfully
   *
   * @throws {@link Webhooks.DeleteWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWebhook(
    request: Webhooks.DeleteWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Webhooks.DeleteWebhookError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/webhooks/{webhook_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "webhook_id", value: request.webhookId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Webhooks.DeleteWebhookError,
      },
      options,
    );
  }

  /**
   * Get Webhook
   *
   * @remarks
   * Returns a specific webhook by ID. Access requires the global read role or a read role matching
   * at least one associated domain.
   *
   * @returns Webhook details
   *
   * @throws {@link Webhooks.GetWebhookError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWebhook(
    request: Webhooks.GetWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<Webhook, Webhooks.GetWebhookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/webhooks/{webhook_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "webhook_id", value: request.webhookId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookInternalSchema },
        errorFactory: Webhooks.GetWebhookError,
      },
      options,
    );
  }

  /**
   * Get Webhooks
   *
   * @remarks
   * Returns a list of webhooks for the account
   *
   * The global read role sees all webhooks. Domain-scoped read roles return only webhooks
   * associated with at least one authorized domain.
   *
   * **Query Parameters:**
   * - `enabled`: Filter by enabled status
   * - Event filters: `on_reception`, `on_delivered`, `on_transient_error`, `on_failed`,
   *   `on_bounced`, `on_suppressed`, `on_opened`, `on_clicked`, `on_suppression_created`,
   *   `on_dns_error`
   * - `limit`: Maximum number of items to return (1-100, default: 100)
   * - `after`: Pagination cursor for the next page
   * - `before`: Pagination cursor for the previous page
   *
   * @returns List of webhooks
   *
   * @throws {@link Webhooks.GetWebhooksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWebhooks(
    request: Webhooks.GetWebhooksRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedWebhooksResponse, Webhooks.GetWebhooksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/webhooks"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "enabled", value: request.enabled, schema: s.optional(s.boolean()) },
          { name: "on_reception", value: request.onReception, schema: s.optional(s.boolean()) },
          { name: "on_delivered", value: request.onDelivered, schema: s.optional(s.boolean()) },
          { name: "on_transient_error", value: request.onTransientError, schema: s.optional(s.boolean()) },
          { name: "on_failed", value: request.onFailed, schema: s.optional(s.boolean()) },
          { name: "on_bounced", value: request.onBounced, schema: s.optional(s.boolean()) },
          { name: "on_suppressed", value: request.onSuppressed, schema: s.optional(s.boolean()) },
          { name: "on_opened", value: request.onOpened, schema: s.optional(s.boolean()) },
          { name: "on_clicked", value: request.onClicked, schema: s.optional(s.boolean()) },
          {
            name: "on_suppression_created",
            value: request.onSuppressionCreated,
            schema: s.optional(s.boolean()),
          },
          { name: "on_dns_error", value: request.onDnsError, schema: s.optional(s.boolean()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedWebhooksResponseInternalSchema },
        errorFactory: Webhooks.GetWebhooksError,
      },
      options,
    );
  }

  /**
   * Update Webhook
   *
   * @remarks
   * Updates an existing webhook. Omitted or null fields are unchanged. Omitted/null `domains`
   * preserves associations, while `[]` clears the associations of a resulting-scoped webhook.
   * Moving from global to scoped requires a non-empty `domains` array in the same request. Moving
   * to global clears associations and ignores supplied domains.
   *
   * A domain-scoped key must be authorized for the existing webhook and every newly supplied
   * domain; changing to global requires `webhooks:write:all`.
   *
   * **Note:** The webhook secret is not updatable
   *
   * @returns Webhook updated successfully
   *
   * @throws {@link Webhooks.UpdateWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWebhook(
    request: Webhooks.UpdateWebhookRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Webhook, Webhooks.UpdateWebhookError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/webhooks/{webhook_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "webhook_id", value: request.webhookId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateWebhookRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: webhookInternalSchema },
        errorFactory: Webhooks.UpdateWebhookError,
      },
      options,
    );
  }
}

export namespace Webhooks {
  export type CreateWebhookRequestParams = {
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
    body: CreateWebhookRequest;
  };

  export const createWebhookRequestParamsSchema: Schema<CreateWebhookRequestParams> = s.lazySchema(() =>
    s.object<CreateWebhookRequestParams>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createWebhookRequestSchema,
    }),
  );

  export class CreateWebhookError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWebhookError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteWebhookRequest = {
    /** Account ID */
    accountId: string;
    /** Webhook ID */
    webhookId: string;
  };

  export class DeleteWebhookError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWebhookError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetWebhookRequest = {
    /** Account ID */
    accountId: string;
    /** Webhook ID */
    webhookId: string;
  };

  export class GetWebhookError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWebhookError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetWebhooksRequest = {
    /** Account ID */
    accountId: string;
    /** Filter by enabled status */
    enabled?: boolean;
    /** Filter by reception event trigger */
    onReception?: boolean;
    /** Filter by delivery event trigger */
    onDelivered?: boolean;
    /** Filter by transient error event trigger */
    onTransientError?: boolean;
    /** Filter by failure event trigger */
    onFailed?: boolean;
    /** Filter by bounce event trigger */
    onBounced?: boolean;
    /** Filter by suppression event trigger */
    onSuppressed?: boolean;
    /** Filter by open event trigger */
    onOpened?: boolean;
    /** Filter by click event trigger */
    onClicked?: boolean;
    /** Filter by suppression creation event trigger */
    onSuppressionCreated?: boolean;
    /** Filter by DNS error event trigger */
    onDnsError?: boolean;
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

  export const getWebhooksRequestSchema: Schema<GetWebhooksRequest> = s.lazySchema(() =>
    s.object<GetWebhooksRequest>({
      accountId: s.string(),
      enabled: s.optional(s.boolean()),
      onReception: s.optional(s.boolean()),
      onDelivered: s.optional(s.boolean()),
      onTransientError: s.optional(s.boolean()),
      onFailed: s.optional(s.boolean()),
      onBounced: s.optional(s.boolean()),
      onSuppressed: s.optional(s.boolean()),
      onOpened: s.optional(s.boolean()),
      onClicked: s.optional(s.boolean()),
      onSuppressionCreated: s.optional(s.boolean()),
      onDnsError: s.optional(s.boolean()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class GetWebhooksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWebhooksError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateWebhookRequestParams = {
    /** Account ID */
    accountId: string;
    /** Webhook ID */
    webhookId: string;
    body: UpdateWebhookRequest;
  };

  export class UpdateWebhookError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWebhookError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
