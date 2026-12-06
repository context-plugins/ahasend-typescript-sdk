import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { campaignNotReadySchema, type CampaignNotReady } from "../models/campaign-not-ready.js";
import { campaignSendInternalSchema, type CampaignSend } from "../models/campaign-send.js";
import { campaignStatsSchema, type CampaignStats } from "../models/campaign-stats.js";
import { campaignStatusSchema, type CampaignStatus } from "../models/campaign-status.js";
import { campaignTestSchema, type CampaignTest } from "../models/campaign-test.js";
import { campaignInternalSchema, type Campaign } from "../models/campaign.js";
import {
  createCampaignRequestInternalSchema,
  createCampaignRequestSchema,
  type CreateCampaignRequest,
} from "../models/create-campaign-request.js";
import {
  duplicateCampaignRequestInternalSchema,
  duplicateCampaignRequestSchema,
  type DuplicateCampaignRequest,
} from "../models/duplicate-campaign-request.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedCampaignRecipientsResponseSchema,
  type PaginatedCampaignRecipientsResponse,
} from "../models/paginated-campaign-recipients-response.js";
import {
  paginatedCampaignsResponseInternalSchema,
  type PaginatedCampaignsResponse,
} from "../models/paginated-campaigns-response.js";
import { sendCampaignRequestSchema, type SendCampaignRequest } from "../models/send-campaign-request.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import {
  testCampaignRequestInternalSchema,
  testCampaignRequestSchema,
  type TestCampaignRequest,
} from "../models/test-campaign-request.js";
import {
  updateCampaignRequestInternalSchema,
  updateCampaignRequestSchema,
  type UpdateCampaignRequest,
} from "../models/update-campaign-request.js";
import type { Servers } from "../servers.js";

/**
 * Create, change, read, duplicate, delete, test and send the account's marketing campaigns, and
 * read their stats and recipients
 */
export class Campaigns {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Campaign
   *
   * @remarks
   * Creates a draft marketing campaign. Every field but `name` is optional and can be set later
   * with Update Campaign; the campaign answers its `issues` until it is ready to send.
   *
   * The design comes from `content` (`content.mjml` makes an `advanced` design and `content.html`
   * an `html` one), from an `editor` alone (an empty design the dashboard's editor opens), or from
   * a campaign template named by `template_id`, which the campaign copies. MJML is compiled in
   * strict mode, and HTML must use full `https://` URLs for its images and stylesheets: the API
   * cannot upload files.
   *
   * The subject, preview text, sender and reply-to are checked by the rules of the dashboard, and
   * their refusals use the dashboard's sentences.
   *
   * @returns Campaign created
   *
   * @throws {@link Campaigns.CreateCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCampaign(
    request: Campaigns.CreateCampaignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Campaign, Campaigns.CreateCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createCampaignRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: campaignInternalSchema },
        errorFactory: Campaigns.CreateCampaignError,
      },
      options,
    );
  }

  /**
   * Delete Campaign
   *
   * @remarks
   * Deletes a draft campaign with its design and its list choices. A campaign that is not a draft
   * cannot be deleted, and a second delete answers 404.
   *
   * @returns Campaign deleted
   *
   * @throws {@link Campaigns.DeleteCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCampaign(
    request: Campaigns.DeleteCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Campaigns.DeleteCampaignError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns/{campaign_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "campaign_id", value: request.campaignId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Campaigns.DeleteCampaignError,
      },
      options,
    );
  }

  /**
   * Duplicate Campaign
   *
   * @remarks
   * Makes a new draft from a campaign in any status: a copy of its design, its subject, preview
   * text, sender and reply-to address, and its lists that still exist, in the same order. The
   * copy's design is its own.
   *
   * @returns Campaign duplicated
   *
   * @throws {@link Campaigns.DuplicateCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  duplicateCampaign(
    request: Campaigns.DuplicateCampaignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Campaign, Campaigns.DuplicateCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns/{campaign_id}/duplicate"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "campaign_id", value: request.campaignId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => duplicateCampaignRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: campaignInternalSchema },
        errorFactory: Campaigns.DuplicateCampaignError,
      },
      options,
    );
  }

  /**
   * Get Campaign
   *
   * @remarks
   * Returns one of the account's campaigns with its lists, its content and, for a draft, the issues
   * that keep it from being sent.
   *
   * @returns Campaign
   *
   * @throws {@link Campaigns.GetCampaignError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCampaign(
    request: Campaigns.GetCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<Campaign, Campaigns.GetCampaignError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns/{campaign_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "campaign_id", value: request.campaignId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignInternalSchema },
        errorFactory: Campaigns.GetCampaignError,
      },
      options,
    );
  }

  /**
   * Get Campaign Stats
   *
   * @remarks
   * Returns the numbers of a campaign: its live counters, its stored report and the rates from
   * both, the numbers the dashboard's report shows. The stored report is recounted from time to
   * time; a request that finds it missing or old asks for a recount and answers what is stored.
   *
   * @returns Campaign stats
   *
   * @throws {@link Campaigns.GetCampaignStatsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCampaignStats(
    request: Campaigns.GetCampaignStatsRequest,
    options?: RequestOptions,
  ): ApiPromise<CampaignStats, Campaigns.GetCampaignStatsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns/{campaign_id}/stats"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "campaign_id", value: request.campaignId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignStatsSchema },
        errorFactory: Campaigns.GetCampaignStatsError,
      },
      options,
    );
  }

  /**
   * List Campaign Recipients
   *
   * @remarks
   * Returns a cursor-paginated list of a campaign's recipients in one status or with one bounce
   * classification, by contact ID, the highest first. Send exactly one of `status` and
   * `bounce_classification`.
   *
   * @returns Paginated campaign recipients
   *
   * @throws {@link Campaigns.ListCampaignRecipientsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCampaignRecipients(
    request: Campaigns.ListCampaignRecipientsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedCampaignRecipientsResponse, Campaigns.ListCampaignRecipientsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns/{campaign_id}/recipients"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "campaign_id", value: request.campaignId, schema: s.string() },
        ],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.string()) },
          {
            name: "bounce_classification",
            value: request.bounceClassification,
            schema: s.optional(s.string()),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedCampaignRecipientsResponseSchema },
        errorFactory: Campaigns.ListCampaignRecipientsError,
      },
      options,
    );
  }

  /**
   * List Campaigns
   *
   * @remarks
   * Returns a cursor-paginated list of the account's marketing campaigns, newest first. Each
   * campaign is listed without its lists, content and issues; Get Campaign returns them.
   *
   * @returns Paginated campaigns
   *
   * @throws {@link Campaigns.ListCampaignsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCampaigns(
    request: Campaigns.ListCampaignsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedCampaignsResponse, Campaigns.ListCampaignsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => campaignStatusSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedCampaignsResponseInternalSchema },
        errorFactory: Campaigns.ListCampaignsError,
      },
      options,
    );
  }

  /**
   * Send Campaign
   *
   * @remarks
   * Sends a draft campaign now, or at `send_at`. A campaign with any issue is refused with the
   * issues. The send then checks what would stop the campaign at its send time: its sender domain
   * must still be verified and not paused, the account must be able to send, and its lists must
   * have subscribed contacts. For a send at a later time, a block that a payment or the next
   * billing period can clear is a warning instead of a refusal.
   *
   * The campaign moves to `validating` and goes through the same list validation and review as a
   * send from the dashboard, which move it on from there. Read `status` and `status_reason` with
   * Get Campaign. To change the send time, unschedule the campaign and send it again.
   *
   * @returns The send was accepted. The campaign is in `validating`, as the send left it.
   *
   * @throws {@link Campaigns.SendCampaignError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendCampaign(
    request: Campaigns.SendCampaignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CampaignSend, Campaigns.SendCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns/{campaign_id}/send"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "campaign_id", value: request.campaignId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sendCampaignRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: campaignSendInternalSchema },
        errorFactory: Campaigns.SendCampaignError,
      },
      options,
    );
  }

  /**
   * Test Campaign
   *
   * @remarks
   * Sends a test of a draft campaign to up to 5 addresses. Each address gets the design with
   * placeholders for the contact's fields; its links lead to a contact that does not exist. A
   * campaign with any issue but `unsubscribe_link_missing` is refused with the issues.
   *
   * An account can send 50 test emails per day (UTC), counted per address, from the API and the
   * dashboard together. An address the mail server refused still counts; a test that sent nothing
   * (502) does not.
   *
   * With an `Idempotency-Key`, a 2xx answer is stored and replayed, so a retry with the same key
   * sends nothing again. Unlike other operations, a 4xx answer is not stored: it releases the key,
   * so a retry with the same key, for example after the daily limit resets, is answered afresh.
   *
   * @returns What the test send did. With `result_unknown`, the test may have gone out.
   *
   * @throws {@link Campaigns.TestCampaignError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  testCampaign(
    request: Campaigns.TestCampaignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CampaignTest, Campaigns.TestCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns/{campaign_id}/test"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "campaign_id", value: request.campaignId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: testCampaignRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: campaignTestSchema },
        errorFactory: Campaigns.TestCampaignError,
      },
      options,
    );
  }

  /**
   * Unschedule Campaign
   *
   * @remarks
   * Returns a `validating` or `scheduled` campaign to `draft`: it cancels the list validation that
   * runs, or the scheduled send. A campaign that has queued mail, or that is in any other status,
   * cannot be unscheduled. The request takes no body.
   *
   * @returns The campaign, back in `draft`
   *
   * @throws {@link Campaigns.UnscheduleCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unscheduleCampaign(
    request: Campaigns.UnscheduleCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<Campaign, Campaigns.UnscheduleCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns/{campaign_id}/unschedule"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "campaign_id", value: request.campaignId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignInternalSchema },
        errorFactory: Campaigns.UnscheduleCampaignError,
      },
      options,
    );
  }

  /**
   * Update Campaign
   *
   * @remarks
   * Changes a draft campaign. A field the request leaves out is neither changed nor checked, and
   * `null` clears `subject`, `preheader`, `from` and `reply_to`. A campaign that is not a draft
   * cannot be changed.
   *
   * The change waits for any other change of the same campaign, from the dashboard or the API, and
   * a send that starts after it reads it. The design of a `simple` campaign can be changed only in
   * the dashboard: send only `content.text` for one. Between this request and a dashboard editor
   * open on the same campaign, the later design save wins.
   *
   * @returns Campaign updated
   *
   * @throws {@link Campaigns.UpdateCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaign(
    request: Campaigns.UpdateCampaignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Campaign, Campaigns.UpdateCampaignError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/campaigns/{campaign_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "campaign_id", value: request.campaignId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: updateCampaignRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: campaignInternalSchema },
        errorFactory: Campaigns.UpdateCampaignError,
      },
      options,
    );
  }
}

export namespace Campaigns {
  export type CreateCampaignRequestParams = {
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
    body: CreateCampaignRequest;
  };

  export const createCampaignRequestParamsSchema: Schema<CreateCampaignRequestParams> = s.lazySchema(() =>
    s.object<CreateCampaignRequestParams>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createCampaignRequestSchema,
    }),
  );

  export class CreateCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCampaignError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteCampaignRequest = {
    /** Account ID */
    accountId: string;
    /** Campaign ID */
    campaignId: string;
  };

  export class DeleteCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCampaignError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DuplicateCampaignRequestParams = {
    /** Account ID */
    accountId: string;
    /** Campaign ID */
    campaignId: string;
    /**
     * Optional idempotency key for safe request retries. Must be a unique string for each logical
     * request. An identical request with a completed stored outcome returns the original status and
     * body. An in-progress execution returns 409, a changed method/path/body returns 422, and a
     * released 5xx execution may run again. Keys for non-secret responses expire after 24 hours.
     * API-key create responses include a one-time `secret_key`, so successful encrypted replay
     * responses for those operations expire after 5 minutes.
     */
    idempotencyKey?: string;
    body?: DuplicateCampaignRequest;
  };

  export const duplicateCampaignRequestParamsSchema: Schema<DuplicateCampaignRequestParams> = s.lazySchema(
    () =>
      s.object<DuplicateCampaignRequestParams>({
        accountId: s.string(),
        campaignId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: s.optional(s.lazy(() => duplicateCampaignRequestSchema)),
      }),
  );

  export class DuplicateCampaignError extends ApiError {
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

    static readonly errors: ErrorDecoders<DuplicateCampaignError> = [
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

  export type GetCampaignRequest = {
    /** Account ID */
    accountId: string;
    /** Campaign ID */
    campaignId: string;
  };

  export class GetCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCampaignError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCampaignStatsRequest = {
    /** Account ID */
    accountId: string;
    /** Campaign ID */
    campaignId: string;
  };

  export class GetCampaignStatsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCampaignStatsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListCampaignRecipientsRequest = {
    /** Account ID */
    accountId: string;
    /** Campaign ID */
    campaignId: string;
    /**
     * A status as a key of the stats' `by_status` names it, such as `Queued`, `Delivered` or
     * `Administratively Bounced`.
     */
    status?: string;
    /**
     * A key of the stats' `by_bounce_classification`, except `Unknown`, which has no recipient
     * page.
     */
    bounceClassification?: string;
    /** Maximum number of items to return (1-100) @default 100 */
    limit?: number;
    /**
     * Pagination cursor for the next page. Provide the value from `next_cursor` in the response.
     */
    after?: string;
    /**
     * Pagination cursor for the previous page. Provide the value from `previous_cursor` in the
     * response. An empty page past the last recipient has no `previous_cursor`; read the first page
     * with no cursor.
     */
    before?: string;
  };

  export const listCampaignRecipientsRequestSchema: Schema<ListCampaignRecipientsRequest> = s.lazySchema(() =>
    s.object<ListCampaignRecipientsRequest>({
      accountId: s.string(),
      campaignId: s.string(),
      status: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
      bounceClassification: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class ListCampaignRecipientsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCampaignRecipientsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListCampaignsRequest = {
    /** Account ID */
    accountId: string;
    /** Only campaigns in this status. */
    status?: CampaignStatus;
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

  export const listCampaignsRequestSchema: Schema<ListCampaignsRequest> = s.lazySchema(() =>
    s.object<ListCampaignsRequest>({
      accountId: s.string(),
      status: s.optional(s.lazy(() => campaignStatusSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class ListCampaignsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCampaignsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type SendCampaignRequestParams = {
    /** Account ID */
    accountId: string;
    /** Campaign ID */
    campaignId: string;
    /**
     * Optional idempotency key for safe request retries. Must be a unique string for each logical
     * request. An identical request with a completed stored outcome returns the original status and
     * body. An in-progress execution returns 409, a changed method/path/body returns 422, and a
     * released 5xx execution may run again. Keys for non-secret responses expire after 24 hours.
     * API-key create responses include a one-time `secret_key`, so successful encrypted replay
     * responses for those operations expire after 5 minutes.
     */
    idempotencyKey?: string;
    body?: SendCampaignRequest;
  };

  export const sendCampaignRequestParamsSchema: Schema<SendCampaignRequestParams> = s.lazySchema(() =>
    s.object<SendCampaignRequestParams>({
      accountId: s.string(),
      campaignId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: s.optional(s.lazy(() => sendCampaignRequestSchema)),
    }),
  );

  export class SendCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"campaignNotReady", CampaignNotReady>
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendCampaignError> = [
      { on: 400, kind: "campaignNotReady", decode: { kind: "json", schema: campaignNotReadySchema } },
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type TestCampaignRequestParams = {
    /** Account ID */
    accountId: string;
    /** Campaign ID */
    campaignId: string;
    /**
     * Optional idempotency key for safe request retries. Must be a unique string for each logical
     * request. An identical request with a completed stored outcome returns the original status and
     * body. An in-progress execution returns 409, a changed method/path/body returns 422, and a
     * released 5xx execution may run again. Keys for non-secret responses expire after 24 hours.
     * API-key create responses include a one-time `secret_key`, so successful encrypted replay
     * responses for those operations expire after 5 minutes.
     */
    idempotencyKey?: string;
    body: TestCampaignRequest;
  };

  export const testCampaignRequestParamsSchema: Schema<TestCampaignRequestParams> = s.lazySchema(() =>
    s.object<TestCampaignRequestParams>({
      accountId: s.string(),
      campaignId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: testCampaignRequestSchema,
    }),
  );

  export class TestCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"campaignNotReady", CampaignNotReady>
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

    static readonly errors: ErrorDecoders<TestCampaignError> = [
      { on: 400, kind: "campaignNotReady", decode: { kind: "json", schema: campaignNotReadySchema } },
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 502, kind: "errorResponse8", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 503, kind: "errorResponse9", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UnscheduleCampaignRequest = {
    /** Account ID */
    accountId: string;
    /** Campaign ID */
    campaignId: string;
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

  export const unscheduleCampaignRequestSchema: Schema<UnscheduleCampaignRequest> = s.lazySchema(() =>
    s.object<UnscheduleCampaignRequest>({
      accountId: s.string(),
      campaignId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
    }),
  );

  export class UnscheduleCampaignError extends ApiError {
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

    static readonly errors: ErrorDecoders<UnscheduleCampaignError> = [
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

  export type UpdateCampaignRequestParams = {
    /** Account ID */
    accountId: string;
    /** Campaign ID */
    campaignId: string;
    /**
     * Optional idempotency key for safe request retries. Must be a unique string for each logical
     * request. An identical request with a completed stored outcome returns the original status and
     * body. An in-progress execution returns 409, a changed method/path/body returns 422, and a
     * released 5xx execution may run again. Keys for non-secret responses expire after 24 hours.
     * API-key create responses include a one-time `secret_key`, so successful encrypted replay
     * responses for those operations expire after 5 minutes.
     */
    idempotencyKey?: string;
    body: UpdateCampaignRequest;
  };

  export const updateCampaignRequestParamsSchema: Schema<UpdateCampaignRequestParams> = s.lazySchema(() =>
    s.object<UpdateCampaignRequestParams>({
      accountId: s.string(),
      campaignId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: updateCampaignRequestSchema,
    }),
  );

  export class UpdateCampaignError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateCampaignError> = [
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
