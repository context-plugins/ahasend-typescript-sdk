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
  createSmtpCredentialRequestInternalSchema,
  createSmtpCredentialRequestSchema,
  type CreateSmtpCredentialRequest,
} from "../models/create-smtp-credential-request.js";
import {
  createdSmtpCredentialSchema,
  type CreatedSmtpCredential,
} from "../models/created-smtp-credential.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedSmtpCredentialsResponseSchema,
  type PaginatedSmtpCredentialsResponse,
} from "../models/paginated-smtp-credentials-response.js";
import { smtpCredentialSchema, type SmtpCredential } from "../models/smtp-credential.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import type { Servers } from "../servers.js";

/**
 * Manage SMTP authentication credentials
 */
export class SmtpCredentials {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create SMTP Credential
   *
   * @remarks
   * Creates a new SMTP credential for SMTP authentication. A `scoped` credential requires at least
   * one domain and the key must have write permission for every supplied domain. A `global`
   * credential requires `smtp-credentials:write:all`; supplied domains are accepted but ignored,
   * and the response contains `domains: []`. SMTP credentials have no update endpoint.
   *
   * @returns SMTP credential created successfully
   *
   * @throws {@link SmtpCredentials.CreateSmtpCredentialError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSmtpCredential(
    request: SmtpCredentials.CreateSmtpCredentialRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreatedSmtpCredential, SmtpCredentials.CreateSmtpCredentialError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/smtp-credentials"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createSmtpCredentialRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createdSmtpCredentialSchema },
        errorFactory: SmtpCredentials.CreateSmtpCredentialError,
      },
      options,
    );
  }

  /**
   * Delete SMTP Credential
   *
   * @remarks
   * Deletes an SMTP credential. Access requires the global delete role or a delete role matching at
   * least one associated domain.
   *
   * @returns SMTP credential deleted successfully
   *
   * @throws {@link SmtpCredentials.DeleteSmtpCredentialError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSmtpCredential(
    request: SmtpCredentials.DeleteSmtpCredentialRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, SmtpCredentials.DeleteSmtpCredentialError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/smtp-credentials/{smtp_credential_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "smtp_credential_id", value: request.smtpCredentialId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: SmtpCredentials.DeleteSmtpCredentialError,
      },
      options,
    );
  }

  /**
   * Get SMTP Credential
   *
   * @remarks
   * Returns a specific SMTP credential by ID. Access requires the global read role or a read role
   * matching at least one associated domain.
   *
   * @returns SMTP credential details
   *
   * @throws {@link SmtpCredentials.GetSmtpCredentialError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSmtpCredential(
    request: SmtpCredentials.GetSmtpCredentialRequest,
    options?: RequestOptions,
  ): ApiPromise<SmtpCredential, SmtpCredentials.GetSmtpCredentialError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/smtp-credentials/{smtp_credential_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "smtp_credential_id", value: request.smtpCredentialId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: smtpCredentialSchema },
        errorFactory: SmtpCredentials.GetSmtpCredentialError,
      },
      options,
    );
  }

  /**
   * Get SMTP Credentials
   *
   * @remarks
   * Returns a list of SMTP credentials for the account. The global read role sees all credentials;
   * domain-scoped roles return credentials associated with at least one authorized domain.
   *
   * @returns List of SMTP credentials
   *
   * @throws {@link SmtpCredentials.GetSmtpCredentialsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSmtpCredentials(
    request: SmtpCredentials.GetSmtpCredentialsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedSmtpCredentialsResponse, SmtpCredentials.GetSmtpCredentialsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/smtp-credentials"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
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
        success: { kind: "json", schema: paginatedSmtpCredentialsResponseSchema },
        errorFactory: SmtpCredentials.GetSmtpCredentialsError,
      },
      options,
    );
  }
}

export namespace SmtpCredentials {
  export type CreateSmtpCredentialRequestParams = {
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
    body: CreateSmtpCredentialRequest;
  };

  export const createSmtpCredentialRequestParamsSchema: Schema<CreateSmtpCredentialRequestParams> =
    s.lazySchema(() =>
      s.object<CreateSmtpCredentialRequestParams>({
        accountId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: createSmtpCredentialRequestSchema,
      }),
    );

  export class CreateSmtpCredentialError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSmtpCredentialError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteSmtpCredentialRequest = {
    /** Account ID */
    accountId: string;
    /** SMTP Credential ID */
    smtpCredentialId: string;
  };

  export class DeleteSmtpCredentialError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSmtpCredentialError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetSmtpCredentialRequest = {
    /** Account ID */
    accountId: string;
    /** SMTP Credential ID */
    smtpCredentialId: string;
  };

  export class GetSmtpCredentialError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSmtpCredentialError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetSmtpCredentialsRequest = {
    /** Account ID */
    accountId: string;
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

  export const getSmtpCredentialsRequestSchema: Schema<GetSmtpCredentialsRequest> = s.lazySchema(() =>
    s.object<GetSmtpCredentialsRequest>({
      accountId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class GetSmtpCredentialsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSmtpCredentialsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
