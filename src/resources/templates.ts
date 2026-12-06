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
  createTemplateRequestInternalSchema,
  createTemplateRequestSchema,
  type CreateTemplateRequest,
} from "../models/create-template-request.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedTemplatesResponseInternalSchema,
  type PaginatedTemplatesResponse,
} from "../models/paginated-templates-response.js";
import {
  restoreTemplateVersionRequestSchema,
  type RestoreTemplateVersionRequest,
} from "../models/restore-template-version-request.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import { templateDraftInternalSchema, type TemplateDraft } from "../models/template-draft.js";
import {
  templateVersionDetailInternalSchema,
  type TemplateVersionDetail,
} from "../models/template-version-detail.js";
import {
  templateVersionsResponseSchema,
  type TemplateVersionsResponse,
} from "../models/template-versions-response.js";
import { templateInternalSchema, type Template } from "../models/template.js";
import {
  updateTemplateRequestInternalSchema,
  updateTemplateRequestSchema,
  type UpdateTemplateRequest,
} from "../models/update-template-request.js";
import type { Servers } from "../servers.js";

/**
 * Create, change, publish and delete the account's transactional templates, and read them with
 * their drafts, their published versions and the variables a send must supply
 */
export class Templates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Template
   *
   * @remarks
   * Creates a transactional template. Its fields go to its draft, as a dashboard save does, so
   * sends keep failing until it is published: pass `publish: true` to publish it in the same
   * request, or call Publish Template.
   *
   * `content.mjml` makes an `advanced` template and `content.html` an `html` template. A template
   * with neither must name its `editor`. The editor never changes after create.
   *
   * MJML is compiled in strict mode, and HTML must use full `https://` URLs for its images and
   * stylesheets: the API cannot upload files.
   *
   * A create with `publish: true` and nothing to publish is refused and creates nothing.
   *
   * @returns Template created. The Template object is the published copy; `has_draft` says whether
   * the request left a draft.
   *
   * @throws {@link Templates.CreateTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTemplate(
    request: Templates.CreateTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Template, Templates.CreateTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/templates"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createTemplateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: templateInternalSchema },
        errorFactory: Templates.CreateTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Template
   *
   * @remarks
   * Deletes a transactional template, as the dashboard does. Sends of it fail from then on, and a
   * second delete answers 404.
   *
   * @returns Template deleted
   *
   * @throws {@link Templates.DeleteTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTemplate(
    request: Templates.DeleteTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Templates.DeleteTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/templates/{template_id}"),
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
        errorFactory: Templates.DeleteTemplateError,
      },
      options,
    );
  }

  /**
   * Discard Template Draft
   *
   * @remarks
   * Discards a template's draft, the changes saved in the dashboard or through the API that are not
   * published yet. A template with no draft is answered as it is, so the request can be repeated
   * safely.
   *
   * @returns The template, with `has_draft` false
   *
   * @throws {@link Templates.DiscardTemplateDraftError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  discardTemplateDraft(
    request: Templates.DiscardTemplateDraftRequest,
    options?: RequestOptions,
  ): ApiPromise<Template, Templates.DiscardTemplateDraftError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/templates/{template_id}/draft"),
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
        success: { kind: "json", schema: templateInternalSchema },
        errorFactory: Templates.DiscardTemplateDraftError,
      },
      options,
    );
  }

  /**
   * Get Template
   *
   * @remarks
   * Returns one of the account's transactional templates: its published copy, which is what a send
   * uses, with its content and the variable list a send has to satisfy. `has_draft` says whether
   * changes are waiting to be published; Get Template Draft returns them. A campaign design's ID is
   * not addressable here and answers 404.
   *
   * @returns Template
   *
   * @throws {@link Templates.GetTemplateError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTemplate(
    request: Templates.GetTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Template, Templates.GetTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/templates/{template_id}"),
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
        success: { kind: "json", schema: templateInternalSchema },
        errorFactory: Templates.GetTemplateError,
      },
      options,
    );
  }

  /**
   * Get Template Draft
   *
   * @remarks
   * Returns a template's draft: the changes saved in the dashboard or through the API that are not
   * published yet. Sends use the published copy, which Get Template returns, until the draft is
   * published.
   *
   * A template with no draft answers 404 `template has no draft`; its `has_draft` is false.
   *
   * @returns Template draft
   *
   * @throws {@link Templates.GetTemplateDraftError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTemplateDraft(
    request: Templates.GetTemplateDraftRequest,
    options?: RequestOptions,
  ): ApiPromise<TemplateDraft, Templates.GetTemplateDraftError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/templates/{template_id}/draft"),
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
        success: { kind: "json", schema: templateDraftInternalSchema },
        errorFactory: Templates.GetTemplateDraftError,
      },
      options,
    );
  }

  /**
   * Get Template Version
   *
   * @remarks
   * Returns one published version of a template with its content.
   *
   * @returns Template version
   *
   * @throws {@link Templates.GetTemplateVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTemplateVersion(
    request: Templates.GetTemplateVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<TemplateVersionDetail, Templates.GetTemplateVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/templates/{template_id}/versions/{version_id}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "template_id", value: request.templateId, schema: s.string() },
          { name: "version_id", value: request.versionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: templateVersionDetailInternalSchema },
        errorFactory: Templates.GetTemplateVersionError,
      },
      options,
    );
  }

  /**
   * List Template Versions
   *
   * @remarks
   * Returns a template's published versions, newest first, without their content. Every publish of
   * a draft makes a version. A template keeps its 50 most recent versions, so the list is not
   * paginated. Get Template Version returns one version with its content.
   *
   * @returns Template versions
   *
   * @throws {@link Templates.ListTemplateVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTemplateVersions(
    request: Templates.ListTemplateVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<TemplateVersionsResponse, Templates.ListTemplateVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/templates/{template_id}/versions"),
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
        success: { kind: "json", schema: templateVersionsResponseSchema },
        errorFactory: Templates.ListTemplateVersionsError,
      },
      options,
    );
  }

  /**
   * List Templates
   *
   * @remarks
   * Returns a cursor-paginated list of the account's transactional templates, newest first.
   * Campaign designs are a different resource and never appear here. Each template is listed
   * without its `content`; Get Template returns it.
   *
   * A template with no design yet is listed like any other; whether it can be sent is the send's
   * answer, not this one.
   *
   * @returns Paginated templates
   *
   * @throws {@link Templates.ListTemplatesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTemplates(
    request: Templates.ListTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedTemplatesResponse, Templates.ListTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/templates"),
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
        success: { kind: "json", schema: paginatedTemplatesResponseInternalSchema },
        errorFactory: Templates.ListTemplatesError,
      },
      options,
    );
  }

  /**
   * Publish Template
   *
   * @remarks
   * Publishes a template's draft, so sends use it, and keeps it as a new version. The whole draft
   * is published, including changes made in the dashboard. A template with no draft has nothing to
   * publish and is answered as it is when its published copy has a body, so the request can be
   * repeated safely.
   *
   * The operation takes no request body; one sent is ignored.
   *
   * @returns Template published
   *
   * @throws {@link Templates.PublishTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  publishTemplate(
    request: Templates.PublishTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Template, Templates.PublishTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/templates/{template_id}/publish"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "template_id", value: request.templateId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: templateInternalSchema },
        errorFactory: Templates.PublishTemplateError,
      },
      options,
    );
  }

  /**
   * Restore Template Version
   *
   * @remarks
   * Restores a published version into the template's draft. With `publish: true` the draft is then
   * published, as Publish Template does; a version the publish checks refuse is refused before the
   * restore, and the draft is left as it was.
   *
   * @returns Version restored. The Template object is the published copy; `has_draft` says whether
   * a draft is left.
   *
   * @throws {@link Templates.RestoreTemplateVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreTemplateVersion(
    request: Templates.RestoreTemplateVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Template, Templates.RestoreTemplateVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/templates/{template_id}/versions/{version_id}/restore",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "template_id", value: request.templateId, schema: s.string() },
          { name: "version_id", value: request.versionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => restoreTemplateVersionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: templateInternalSchema },
        errorFactory: Templates.RestoreTemplateVersionError,
      },
      options,
    );
  }

  /**
   * Update Template
   *
   * @remarks
   * Changes a transactional template. Every field but `name` goes to the template's draft, the same
   * draft the dashboard edits, and sends use the published copy until the draft is published: pass
   * `publish: true`, or call Publish Template. A publish publishes the whole draft, including
   * changes made in the dashboard. A draft that ends up equal to the published copy is not kept,
   * and a request that changes nothing changes nothing, so the same request can be repeated safely.
   *
   * `name` is not drafted: it changes when the request succeeds, as its last step. A field the
   * request leaves out is neither changed nor checked, apart from a custom text kept beside a new
   * design (see `TemplateContentInput`).
   *
   * When the template changes in the dashboard or through another request while this one writes it,
   * the request applies its fields again over the new draft. It answers 503 when that keeps
   * happening; retry it.
   *
   * @returns Template updated. The Template object is the published copy; `has_draft` says whether
   * a draft is left.
   *
   * @throws {@link Templates.UpdateTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTemplate(
    request: Templates.UpdateTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Template, Templates.UpdateTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/templates/{template_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "template_id", value: request.templateId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: updateTemplateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: templateInternalSchema },
        errorFactory: Templates.UpdateTemplateError,
      },
      options,
    );
  }
}

export namespace Templates {
  export type CreateTemplateRequestParams = {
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
    body: CreateTemplateRequest;
  };

  export const createTemplateRequestParamsSchema: Schema<CreateTemplateRequestParams> = s.lazySchema(() =>
    s.object<CreateTemplateRequestParams>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createTemplateRequestSchema,
    }),
  );

  export class CreateTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTemplateError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteTemplateRequest = {
    /** Account ID */
    accountId: string;
    /** Template ID */
    templateId: string;
  };

  export class DeleteTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTemplateError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DiscardTemplateDraftRequest = {
    /** Account ID */
    accountId: string;
    /** Template ID */
    templateId: string;
  };

  export class DiscardTemplateDraftError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DiscardTemplateDraftError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetTemplateRequest = {
    /** Account ID */
    accountId: string;
    /** Template ID */
    templateId: string;
  };

  export class GetTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTemplateError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetTemplateDraftRequest = {
    /** Account ID */
    accountId: string;
    /** Template ID */
    templateId: string;
  };

  export class GetTemplateDraftError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTemplateDraftError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetTemplateVersionRequest = {
    /** Account ID */
    accountId: string;
    /** Template ID */
    templateId: string;
    /** Version ID */
    versionId: string;
  };

  export class GetTemplateVersionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTemplateVersionError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListTemplateVersionsRequest = {
    /** Account ID */
    accountId: string;
    /** Template ID */
    templateId: string;
  };

  export class ListTemplateVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTemplateVersionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListTemplatesRequest = {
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

  export const listTemplatesRequestSchema: Schema<ListTemplatesRequest> = s.lazySchema(() =>
    s.object<ListTemplatesRequest>({
      accountId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class ListTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTemplatesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type PublishTemplateRequest = {
    /** Account ID */
    accountId: string;
    /** Template ID */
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
  };

  export const publishTemplateRequestSchema: Schema<PublishTemplateRequest> = s.lazySchema(() =>
    s.object<PublishTemplateRequest>({
      accountId: s.string(),
      templateId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
    }),
  );

  export class PublishTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Declared<"errorResponse8", ErrorResponse>
      | Declared<"errorResponse9", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PublishTemplateError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse8", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 503, kind: "errorResponse9", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type RestoreTemplateVersionRequestParams = {
    /** Account ID */
    accountId: string;
    /** Template ID */
    templateId: string;
    /** Version ID */
    versionId: string;
    /**
     * Optional idempotency key for safe request retries. Must be a unique string for each logical
     * request. An identical request with a completed stored outcome returns the original status and
     * body. An in-progress execution returns 409, a changed method/path/body returns 422, and a
     * released 5xx execution may run again. Keys for non-secret responses expire after 24 hours.
     * API-key create responses include a one-time `secret_key`, so successful encrypted replay
     * responses for those operations expire after 5 minutes.
     */
    idempotencyKey?: string;
    body?: RestoreTemplateVersionRequest;
  };

  export const restoreTemplateVersionRequestParamsSchema: Schema<RestoreTemplateVersionRequestParams> =
    s.lazySchema(() =>
      s.object<RestoreTemplateVersionRequestParams>({
        accountId: s.string(),
        templateId: s.string(),
        versionId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: s.optional(s.lazy(() => restoreTemplateVersionRequestSchema)),
      }),
    );

  export class RestoreTemplateVersionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Declared<"errorResponse8", ErrorResponse>
      | Declared<"errorResponse9", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreTemplateVersionError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse8", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 503, kind: "errorResponse9", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateTemplateRequestParams = {
    /** Account ID */
    accountId: string;
    /** Template ID */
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
    body: UpdateTemplateRequest;
  };

  export const updateTemplateRequestParamsSchema: Schema<UpdateTemplateRequestParams> = s.lazySchema(() =>
    s.object<UpdateTemplateRequestParams>({
      accountId: s.string(),
      templateId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: updateTemplateRequestSchema,
    }),
  );

  export class UpdateTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Declared<"errorResponse8", ErrorResponse>
      | Declared<"errorResponse9", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTemplateError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse8", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 503, kind: "errorResponse9", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
