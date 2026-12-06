import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { campaignTemplateSchema, type CampaignTemplate } from "../models/campaign-template.js";
import {
  createCampaignTemplateRequestInternalSchema,
  createCampaignTemplateRequestSchema,
  type CreateCampaignTemplateRequest,
} from "../models/create-campaign-template-request.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedCampaignTemplatesResponseSchema,
  type PaginatedCampaignTemplatesResponse,
} from "../models/paginated-campaign-templates-response.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import {
  updateCampaignTemplateRequestInternalSchema,
  updateCampaignTemplateRequestSchema,
  type UpdateCampaignTemplateRequest,
} from "../models/update-campaign-template-request.js";
import type { Servers } from "../servers.js";

/**
 * Create, change, read and delete the account's campaign templates, the designs a campaign copies
 * when it is made from one
 */
export class CampaignTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Campaign Template
   *
   * @remarks
   * Creates a campaign template. A campaign template has no draft: what the request sets is what a
   * campaign made from the template copies.
   *
   * `content.mjml` makes an `advanced` campaign template and `content.html` an `html` one. A
   * campaign template with neither must name its `editor`; without `content` it is created with an
   * empty design, which the dashboard's editor opens. The editor never changes after create.
   *
   * MJML is compiled in strict mode, and HTML must use full `https://` URLs for its images and
   * stylesheets: the API cannot upload files.
   *
   * @returns Campaign template created
   *
   * @throws {@link CampaignTemplates.CreateCampaignTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCampaignTemplate(
    request: CampaignTemplates.CreateCampaignTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CampaignTemplate, CampaignTemplates.CreateCampaignTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaign-templates"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createCampaignTemplateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: campaignTemplateSchema },
        errorFactory: CampaignTemplates.CreateCampaignTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Campaign Template
   *
   * @remarks
   * Deletes a campaign template, as the dashboard does. Campaigns made from it keep their own
   * copies, and a second delete answers 404.
   *
   * @returns Campaign template deleted
   *
   * @throws {@link CampaignTemplates.DeleteCampaignTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCampaignTemplate(
    request: CampaignTemplates.DeleteCampaignTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, CampaignTemplates.DeleteCampaignTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaign-templates/{template_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "template_id", value: request.templateId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: CampaignTemplates.DeleteCampaignTemplateError,
      },
      options,
    );
  }

  /**
   * Get Campaign Template
   *
   * @remarks
   * Returns one of the account's campaign templates with its content. A transactional template's ID
   * is not addressable here and answers 404.
   *
   * @returns Campaign template
   *
   * @throws {@link CampaignTemplates.GetCampaignTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCampaignTemplate(
    request: CampaignTemplates.GetCampaignTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<CampaignTemplate, CampaignTemplates.GetCampaignTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaign-templates/{template_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "template_id", value: request.templateId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignTemplateSchema },
        errorFactory: CampaignTemplates.GetCampaignTemplateError,
      },
      options,
    );
  }

  /**
   * List Campaign Templates
   *
   * @remarks
   * Returns a cursor-paginated list of the account's campaign templates, newest first.
   * Transactional templates are a different resource and never appear here. Each campaign template
   * is listed without its `content`; Get Campaign Template returns it.
   *
   * @returns Paginated campaign templates
   *
   * @throws {@link CampaignTemplates.ListCampaignTemplatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCampaignTemplates(
    request: CampaignTemplates.ListCampaignTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedCampaignTemplatesResponse, CampaignTemplates.ListCampaignTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaign-templates"),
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
        success: { kind: "json", schema: paginatedCampaignTemplatesResponseSchema },
        errorFactory: CampaignTemplates.ListCampaignTemplatesError,
      },
      options,
    );
  }

  /**
   * Update Campaign Template
   *
   * @remarks
   * Changes a campaign template's name, its content, or both. A field the request leaves out is
   * neither changed nor checked. The change applies at once; campaigns already made from the
   * template keep their own copies. A name or content equal to the stored one changes nothing, so
   * the same request can be repeated safely. The editor never changes.
   *
   * The design of a `simple` campaign template can be changed only in the dashboard: send only
   * `content.text` for one. A design saved later in the dashboard, also from an editor opened
   * before this request, replaces the design this request wrote.
   *
   * @returns Campaign template updated
   *
   * @throws {@link CampaignTemplates.UpdateCampaignTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignTemplate(
    request: CampaignTemplates.UpdateCampaignTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CampaignTemplate, CampaignTemplates.UpdateCampaignTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaign-templates/{template_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "template_id", value: request.templateId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: updateCampaignTemplateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: campaignTemplateSchema },
        errorFactory: CampaignTemplates.UpdateCampaignTemplateError,
      },
      options,
    );
  }
}

export namespace CampaignTemplates {
  export type CreateCampaignTemplateRequestParams = {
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
    body: CreateCampaignTemplateRequest;
  };

  export const createCampaignTemplateRequestParamsSchema: Schema<CreateCampaignTemplateRequestParams> =
    s.lazySchema(() =>
      s.object<CreateCampaignTemplateRequestParams>({
        accountId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: createCampaignTemplateRequestSchema,
      }),
    );

  export class CreateCampaignTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCampaignTemplateError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteCampaignTemplateRequest = {
    /** Account ID */
    accountId: string;
    /** Campaign template ID */
    templateId: string;
  };

  export class DeleteCampaignTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCampaignTemplateError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCampaignTemplateRequest = {
    /** Account ID */
    accountId: string;
    /** Campaign template ID */
    templateId: string;
  };

  export class GetCampaignTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCampaignTemplateError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListCampaignTemplatesRequest = {
    /** Account ID */
    accountId: string;
    /** Maximum number of items to return (1-100) @default 100 */
    limit?: number;
    /**
     * Pagination cursor for the next page. Provide the value from `next_cursor` in the response.
     */
    after?: string;
    /**
     * Pagination cursor for the previous page. Provide the value from `previous_cursor` in the
     * response.
     */
    before?: string;
  };

  export const listCampaignTemplatesRequestSchema: Schema<ListCampaignTemplatesRequest> = s.lazySchema(() =>
    s.object<ListCampaignTemplatesRequest>({
      accountId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class ListCampaignTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCampaignTemplatesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateCampaignTemplateRequestParams = {
    /** Account ID */
    accountId: string;
    /** Campaign template ID */
    templateId: string;
    /**
     * Optional idempotency key for safe request retries. Must be a unique string for each logical
     * request. An identical request with a completed stored outcome returns the original status and
     * body. An in-progress execution returns 409, a changed method/path/body returns 422, and a
     * released 5xx execution may run again. Keys for non-secret responses expire after 24 hours.
     * API-key create responses include a one-time `secret_key`, so successful encrypted replay
     * responses for those operations expire after 5 minutes.
     */
    idempotencyKey?: string;
    body: UpdateCampaignTemplateRequest;
  };

  export const updateCampaignTemplateRequestParamsSchema: Schema<UpdateCampaignTemplateRequestParams> =
    s.lazySchema(() =>
      s.object<UpdateCampaignTemplateRequestParams>({
        accountId: s.string(),
        templateId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: updateCampaignTemplateRequestSchema,
      }),
    );

  export class UpdateCampaignTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Declared<"errorResponse8", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignTemplateError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse8", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
