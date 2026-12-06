import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  bounceStatisticsResponseSchema,
  type BounceStatisticsResponse,
} from "../models/bounce-statistics-response.js";
import {
  deliverabilityStatisticsResponseSchema,
  type DeliverabilityStatisticsResponse,
} from "../models/deliverability-statistics-response.js";
import {
  deliveryTimeStatisticsResponseSchema,
  type DeliveryTimeStatisticsResponse,
} from "../models/delivery-time-statistics-response.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { GroupBy, groupBySchema } from "../models/group-by.js";
import type { Servers } from "../servers.js";

/**
 * Access transactional email statistics
 */
export class Statistics {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Bounce Statistics
   *
   * @remarks
   * Returns transactional bounce statistics grouped by classification
   *
   * The global statistics role can query all sender domains. A domain-scoped key is limited to
   * authorized domains and must authorize every comma-separated value supplied in `sender_domain`.
   *
   * **Query Parameters:**
   * - `from_time`: Filter statistics after this date (RFC3339 format)
   * - `to_time`: Filter statistics before this date (RFC3339 format)
   * - `sender_domain`: Filter by sender domain
   * - `recipient_domains`: Filter by recipient domain
   * - `tags`: Filter by tags (comma-separated)
   * - `group_by`: Group by time period (hour, day, week, month)
   *
   * @returns Bounce statistics
   *
   * @throws {@link Statistics.GetBounceStatisticsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBounceStatistics(
    request: Statistics.GetBounceStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<BounceStatisticsResponse, Statistics.GetBounceStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/statistics/transactional/bounce"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "from_time", value: request.fromTime, schema: s.optional(s.dateTime()) },
          { name: "to_time", value: request.toTime, schema: s.optional(s.dateTime()) },
          { name: "sender_domain", value: request.senderDomain, schema: s.optional(s.string()) },
          { name: "recipient_domains", value: request.recipientDomains, schema: s.optional(s.string()) },
          { name: "tags", value: request.tags, schema: s.optional(s.string()) },
          { name: "group_by", value: request.groupBy, schema: s.defaulted(groupBySchema, GroupBy.Day) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: bounceStatisticsResponseSchema },
        errorFactory: Statistics.GetBounceStatisticsError,
      },
      options,
    );
  }

  /**
   * Get Deliverability Statistics
   *
   * @remarks
   * Returns transactional deliverability statistics grouped by status
   *
   * The global statistics role can query all sender domains. A domain-scoped key is limited to
   * authorized domains and must authorize every comma-separated value supplied in `sender_domain`.
   *
   * **Query Parameters:**
   * - `from_time`: Filter statistics after this date (RFC3339 format)
   * - `to_time`: Filter statistics before this date (RFC3339 format)
   * - `sender_domain`: Filter by sender domain
   * - `recipient_domains`: Filter by recipient domain
   * - `tags`: Filter by tags (comma-separated)
   * - `group_by`: Group by time period (hour, day, week, month)
   *
   * @returns Deliverability statistics
   *
   * @throws {@link Statistics.GetDeliverabilityStatisticsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDeliverabilityStatistics(
    request: Statistics.GetDeliverabilityStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<DeliverabilityStatisticsResponse, Statistics.GetDeliverabilityStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/statistics/transactional/deliverability",
        ),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "from_time", value: request.fromTime, schema: s.optional(s.dateTime()) },
          { name: "to_time", value: request.toTime, schema: s.optional(s.dateTime()) },
          { name: "sender_domain", value: request.senderDomain, schema: s.optional(s.string()) },
          { name: "recipient_domains", value: request.recipientDomains, schema: s.optional(s.string()) },
          { name: "tags", value: request.tags, schema: s.optional(s.string()) },
          { name: "group_by", value: request.groupBy, schema: s.defaulted(groupBySchema, GroupBy.Day) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deliverabilityStatisticsResponseSchema },
        errorFactory: Statistics.GetDeliverabilityStatisticsError,
      },
      options,
    );
  }

  /**
   * Get Delivery Time Statistics
   *
   * @remarks
   * Returns transactional delivery time statistics grouped by recipient domain
   *
   * The global statistics role can query all sender domains. A domain-scoped key is limited to
   * authorized domains and must authorize every comma-separated value supplied in `sender_domain`.
   *
   * **Query Parameters:**
   * - `from_time`: Filter statistics after this date (RFC3339 format)
   * - `to_time`: Filter statistics before this date (RFC3339 format)
   * - `sender_domain`: Filter by sender domain
   * - `recipient_domains`: Filter by recipient domains
   * - `tags`: Filter by tags (comma-separated)
   * - `group_by`: Group by time period (hour, day, week, month)
   *
   * @returns Delivery time statistics
   *
   * @throws {@link Statistics.GetDeliveryTimeStatisticsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDeliveryTimeStatistics(
    request: Statistics.GetDeliveryTimeStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<DeliveryTimeStatisticsResponse, Statistics.GetDeliveryTimeStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/statistics/transactional/delivery-time",
        ),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "from_time", value: request.fromTime, schema: s.optional(s.dateTime()) },
          { name: "to_time", value: request.toTime, schema: s.optional(s.dateTime()) },
          { name: "sender_domain", value: request.senderDomain, schema: s.optional(s.string()) },
          { name: "recipient_domains", value: request.recipientDomains, schema: s.optional(s.string()) },
          { name: "tags", value: request.tags, schema: s.optional(s.string()) },
          { name: "group_by", value: request.groupBy, schema: s.defaulted(groupBySchema, GroupBy.Day) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deliveryTimeStatisticsResponseSchema },
        errorFactory: Statistics.GetDeliveryTimeStatisticsError,
      },
      options,
    );
  }
}

export namespace Statistics {
  export type GetBounceStatisticsRequest = {
    /** Account ID */
    accountId: string;
    /** Filter statistics after this datetime (RFC3339 format) */
    fromTime?: Date;
    /** Filter statistics before this datetime (RFC3339 format) */
    toTime?: Date;
    /** Comma-separated sender domains; the key must authorize every requested domain */
    senderDomain?: string;
    /** Filter by a comma separated list of recipient domains */
    recipientDomains?: string;
    /** Filter by tags (comma-separated) */
    tags?: string;
    /** Group by time period @default GroupBy.Day */
    groupBy?: GroupBy;
  };

  export class GetBounceStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBounceStatisticsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetDeliverabilityStatisticsRequest = {
    /** Account ID */
    accountId: string;
    /** Filter statistics after this datetime (RFC3339 format) */
    fromTime?: Date;
    /** Filter statistics before this datetime (RFC3339 format) */
    toTime?: Date;
    /** Comma-separated sender domains; the key must authorize every requested domain */
    senderDomain?: string;
    /** Filter by a comma separated list of recipient domains */
    recipientDomains?: string;
    /** Filter by tags (comma-separated) */
    tags?: string;
    /** Group by time period @default GroupBy.Day */
    groupBy?: GroupBy;
  };

  export class GetDeliverabilityStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeliverabilityStatisticsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetDeliveryTimeStatisticsRequest = {
    /** Account ID */
    accountId: string;
    /** Filter statistics after this datetime (RFC3339 format) */
    fromTime?: Date;
    /** Filter statistics before this datetime (RFC3339 format) */
    toTime?: Date;
    /** Comma-separated sender domains; the key must authorize every requested domain */
    senderDomain?: string;
    /** Filter by a comma separated list of recipient domains */
    recipientDomains?: string;
    /** Filter by tags (comma-separated) */
    tags?: string;
    /** Group by time period @default GroupBy.Day */
    groupBy?: GroupBy;
  };

  export class GetDeliveryTimeStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeliveryTimeStatisticsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
