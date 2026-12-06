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
  createDomainRequestInternalSchema,
  createDomainRequestSchema,
  type CreateDomainRequest,
} from "../models/create-domain-request.js";
import { domainSchema, type Domain } from "../models/domain.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedDomainsResponseSchema,
  type PaginatedDomainsResponse,
} from "../models/paginated-domains-response.js";
import {
  sendingTypeGetDomainsSchema,
  type SendingTypeGetDomains,
} from "../models/sending-type-get-domains.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import { updateDomainRequestSchema, type UpdateDomainRequest } from "../models/update-domain-request.js";
import type { Servers } from "../servers.js";

/**
 * Manage sending domains
 */
export class Domains {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Check Domain DNS
   *
   * @remarks
   * Triggers a DNS validation check for the domain. If the domain was checked within the last 60
   * seconds, the cached validation result is returned instead of performing a fresh lookup.
   *
   * @returns Domain DNS status
   *
   * @throws {@link Domains.CheckDomainDnsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  checkDomainDns(
    request: Domains.CheckDomainDnsRequest,
    options?: RequestOptions,
  ): ApiPromise<Domain, Domains.CheckDomainDnsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/domains/{domain}/check-dns"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "domain", value: request.domain, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: domainSchema },
        errorFactory: Domains.CheckDomainDnsError,
      },
      options,
    );
  }

  /**
   * Create Domain
   *
   * @remarks
   * Creates a new domain
   *
   * @returns Domain created successfully
   *
   * @throws {@link Domains.CreateDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomain(
    request: Domains.CreateDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Domain, Domains.CreateDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/domains"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createDomainRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: domainSchema },
        errorFactory: Domains.CreateDomainError,
      },
      options,
    );
  }

  /**
   * Delete Domain
   *
   * @remarks
   * Deletes a domain
   *
   * @returns Domain deleted successfully
   *
   * @throws {@link Domains.DeleteDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomain(
    request: Domains.DeleteDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Domains.DeleteDomainError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/domains/{domain}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "domain", value: request.domain, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Domains.DeleteDomainError,
      },
      options,
    );
  }

  /**
   * Get Domain
   *
   * @remarks
   * Returns a specific domain by name
   *
   * @returns Domain details
   *
   * @throws {@link Domains.GetDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomain(
    request: Domains.GetDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<Domain, Domains.GetDomainError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/domains/{domain}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "domain", value: request.domain, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: domainSchema },
        errorFactory: Domains.GetDomainError,
      },
      options,
    );
  }

  /**
   * Get Domains
   *
   * @remarks
   * Returns a list of domains for the account
   *
   * @returns List of domains
   *
   * @throws {@link Domains.GetDomainsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomains(
    request: Domains.GetDomainsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedDomainsResponse, Domains.GetDomainsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/domains"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "dns_valid", value: request.dnsValid, schema: s.optionalNullable(s.boolean()) },
          {
            name: "sending_type",
            value: request.sendingType,
            schema: s.optional(s.lazy(() => sendingTypeGetDomainsSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedDomainsResponseSchema },
        errorFactory: Domains.GetDomainsError,
      },
      options,
    );
  }

  /**
   * Update Domain
   *
   * @remarks
   * Updates DNS domain settings such as custom subdomains and DKIM rotation interval.
   *
   * @returns Domain updated successfully
   *
   * @throws {@link Domains.UpdateDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomain(
    request: Domains.UpdateDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Domain, Domains.UpdateDomainError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/domains/{domain}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "domain", value: request.domain, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateDomainRequestSchema },
      },
      {
        success: { kind: "json", schema: domainSchema },
        errorFactory: Domains.UpdateDomainError,
      },
      options,
    );
  }
}

export namespace Domains {
  export type CheckDomainDnsRequest = {
    /** Account ID */
    accountId: string;
    /** Domain name */
    domain: string;
  };

  export const checkDomainDnsRequestSchema: Schema<CheckDomainDnsRequest> = s.lazySchema(() =>
    s.object<CheckDomainDnsRequest>({
      accountId: s.string(),
      domain: s.string().check(s.hostname()),
    }),
  );

  export class CheckDomainDnsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckDomainDnsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type CreateDomainRequestParams = {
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
    body: CreateDomainRequest;
  };

  export const createDomainRequestParamsSchema: Schema<CreateDomainRequestParams> = s.lazySchema(() =>
    s.object<CreateDomainRequestParams>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createDomainRequestSchema,
    }),
  );

  export class CreateDomainError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteDomainRequest = {
    /** Account ID */
    accountId: string;
    /** Domain name */
    domain: string;
  };

  export const deleteDomainRequestSchema: Schema<DeleteDomainRequest> = s.lazySchema(() =>
    s.object<DeleteDomainRequest>({
      accountId: s.string(),
      domain: s.string().check(s.hostname()),
    }),
  );

  export class DeleteDomainError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetDomainRequest = {
    /** Account ID */
    accountId: string;
    /** Domain name */
    domain: string;
  };

  export const getDomainRequestSchema: Schema<GetDomainRequest> = s.lazySchema(() =>
    s.object<GetDomainRequest>({
      accountId: s.string(),
      domain: s.string().check(s.hostname()),
    }),
  );

  export class GetDomainError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetDomainsRequest = {
    /** Account ID */
    accountId: string;
    /** Filter results by DNS validation status */
    dnsValid?: boolean | null;
    /** Filter results by sending type */
    sendingType?: SendingTypeGetDomains;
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

  export const getDomainsRequestSchema: Schema<GetDomainsRequest> = s.lazySchema(() =>
    s.object<GetDomainsRequest>({
      accountId: s.string(),
      dnsValid: s.optionalNullable(s.boolean()),
      sendingType: s.optional(s.lazy(() => sendingTypeGetDomainsSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class GetDomainsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateDomainRequestParams = {
    /** Account ID */
    accountId: string;
    /** Domain name */
    domain: string;
    body: UpdateDomainRequest;
  };

  export const updateDomainRequestParamsSchema: Schema<UpdateDomainRequestParams> = s.lazySchema(() =>
    s.object<UpdateDomainRequestParams>({
      accountId: s.string(),
      domain: s.string().check(s.hostname()),
      body: updateDomainRequestSchema,
    }),
  );

  export class UpdateDomainError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
