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
import {
  createSubAccountRequestInternalSchema,
  createSubAccountRequestSchema,
  type CreateSubAccountRequest,
} from "../models/create-sub-account-request.js";
import { domainSchema, type Domain } from "../models/domain.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedApiKeysResponseSchema,
  type PaginatedApiKeysResponse,
} from "../models/paginated-api-keys-response.js";
import {
  paginatedSubAccountsResponseInternalSchema,
  type PaginatedSubAccountsResponse,
} from "../models/paginated-sub-accounts-response.js";
import {
  subAccountUsageResponseInternalSchema,
  type SubAccountUsageResponse,
} from "../models/sub-account-usage-response.js";
import { subAccountInternalSchema, type SubAccount } from "../models/sub-account.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import {
  suspendSubAccountRequestInternalSchema,
  type SuspendSubAccountRequest,
} from "../models/suspend-sub-account-request.js";
import {
  updateApiKeyRequestUpdateApiKeyAnyOfSchema,
  type UpdateApiKeyRequestUpdateApiKeyAnyOf,
} from "../models/unions/update-api-key-request-update-api-key-any-of.js";
import {
  updateSubAccountRequestUpdateSubAccountAnyOfSchema,
  type UpdateSubAccountRequestUpdateSubAccountAnyOf,
} from "../models/unions/update-sub-account-request-update-sub-account-any-of.js";
import {
  v2AccountsSubAccountsApiKeysResponseSchema,
  type V2AccountsSubAccountsApiKeysResponse,
} from "../models/v2-accounts-sub-accounts-api-keys-response.js";
import type { Servers } from "../servers.js";

export class Subaccounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Sub Account
   *
   * @remarks
   * Creates a new sub account under the parent account
   *
   * @returns Sub account created successfully
   *
   * @throws {@link Subaccounts.CreateSubAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubAccount(
    request: Subaccounts.CreateSubAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<SubAccount, Subaccounts.CreateSubAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/sub-accounts"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createSubAccountRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: subAccountInternalSchema },
        errorFactory: Subaccounts.CreateSubAccountError,
      },
      options,
    );
  }

  /**
   * Create Sub-Account API Key
   *
   * @remarks
   * Creates an API key owned by the sub account. Parent credentials must belong to the parent
   * account and include `sub-account-api-keys:write`; sub-account credentials cannot manage nested
   * API keys. The returned `secret_key` authenticates as the child account and should be stored
   * immediately.
   *
   * Bootstrap example:
   * 1. Create the sub account with `POST /v2/accounts/{account_id}/sub-accounts` and a unique
   *    `Idempotency-Key`.
   * 2. Create the bootstrap child API key with this endpoint and a different unique
   *    `Idempotency-Key`.
   * 3. Store the one-time `secret_key` from the `201` response. Exact idempotent replays within 5
   *    minutes return the same `secret_key`.
   * 4. Use that child secret with the child `sub_account_id` as the `account_id` on ordinary v2
   *    routes.
   *
   * @returns Sub-account API key created successfully
   *
   * @throws {@link Subaccounts.CreateSubAccountApiKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubAccountApiKey(
    request: Subaccounts.CreateSubAccountApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<V2AccountsSubAccountsApiKeysResponse, Subaccounts.CreateSubAccountApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createApiKeyRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: v2AccountsSubAccountsApiKeysResponseSchema },
        errorFactory: Subaccounts.CreateSubAccountApiKeyError,
      },
      options,
    );
  }

  /**
   * Delete Sub Account
   *
   * @remarks
   * Soft-deletes a sub account under the parent account
   *
   * @returns Sub account deleted successfully
   *
   * @throws {@link Subaccounts.DeleteSubAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSubAccount(
    request: Subaccounts.DeleteSubAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Subaccounts.DeleteSubAccountError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/sub-accounts/{sub_account_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Subaccounts.DeleteSubAccountError,
      },
      options,
    );
  }

  /**
   * Delete Sub-Account API Key
   *
   * @remarks
   * Deletes an API key owned by a sub account.
   *
   * @returns Sub-account API key deleted successfully
   *
   * @throws {@link Subaccounts.DeleteSubAccountApiKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSubAccountApiKey(
    request: Subaccounts.DeleteSubAccountApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Subaccounts.DeleteSubAccountApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys/{key_id}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
          { name: "key_id", value: request.keyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Subaccounts.DeleteSubAccountApiKeyError,
      },
      options,
    );
  }

  /**
   * Get Sub Account
   *
   * @remarks
   * Returns a specific sub account under the parent account
   *
   * @returns Sub account details
   *
   * @throws {@link Subaccounts.GetSubAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubAccount(
    request: Subaccounts.GetSubAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<SubAccount, Subaccounts.GetSubAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/sub-accounts/{sub_account_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: subAccountInternalSchema },
        errorFactory: Subaccounts.GetSubAccountError,
      },
      options,
    );
  }

  /**
   * Get Sub-Account API Key
   *
   * @remarks
   * Returns a specific API key owned by a sub account. The `secret_key` field is omitted from read
   * responses.
   *
   * @returns Sub-account API key details
   *
   * @throws {@link Subaccounts.GetSubAccountApiKeyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubAccountApiKey(
    request: Subaccounts.GetSubAccountApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiKey, Subaccounts.GetSubAccountApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys/{key_id}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
          { name: "key_id", value: request.keyId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiKeySchema },
        errorFactory: Subaccounts.GetSubAccountApiKeyError,
      },
      options,
    );
  }

  /**
   * Get Sub-Account Usage
   *
   * @remarks
   * Returns current billing-period usage and proportional allocated cost for the parent and active
   * sub accounts
   *
   * @returns Sub-account usage breakdown
   *
   * @throws {@link Subaccounts.GetSubAccountsUsageError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubAccountsUsage(
    request: Subaccounts.GetSubAccountsUsageRequest,
    options?: RequestOptions,
  ): ApiPromise<SubAccountUsageResponse, Subaccounts.GetSubAccountsUsageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/sub-accounts/usage"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: subAccountUsageResponseInternalSchema },
        errorFactory: Subaccounts.GetSubAccountsUsageError,
      },
      options,
    );
  }

  /**
   * List Sub-Account API Keys
   *
   * @remarks
   * Returns a cursor-paginated list of API keys owned by a sub account. The `secret_key` field is
   * omitted from list responses.
   *
   * @returns List of sub-account API keys
   *
   * @throws {@link Subaccounts.ListSubAccountApiKeysError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubAccountApiKeys(
    request: Subaccounts.ListSubAccountApiKeysRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedApiKeysResponse, Subaccounts.ListSubAccountApiKeysError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
        ],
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
        errorFactory: Subaccounts.ListSubAccountApiKeysError,
      },
      options,
    );
  }

  /**
   * List Sub Accounts
   *
   * @remarks
   * Returns a cursor-paginated list of sub accounts under the parent account. Soft-deleted sub
   * accounts are not included; usage billed for sub accounts deleted during the current period is
   * reported by the usage endpoint's `removed_sub_accounts` aggregate.
   *
   * @returns List of sub accounts
   *
   * @throws {@link Subaccounts.ListSubAccountsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubAccounts(
    request: Subaccounts.ListSubAccountsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedSubAccountsResponse, Subaccounts.ListSubAccountsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/sub-accounts"),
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
        success: { kind: "json", schema: paginatedSubAccountsResponseInternalSchema },
        errorFactory: Subaccounts.ListSubAccountsError,
      },
      options,
    );
  }

  /**
   * Pause Sub Account
   *
   * @remarks
   * Pauses sending on a sub account under the parent account. The status of the sub account becomes
   * `suspended`.
   *
   * @returns Sub account paused successfully
   *
   * @throws {@link Subaccounts.SuspendSubAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  suspendSubAccount(
    request: Subaccounts.SuspendSubAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<SubAccount, Subaccounts.SuspendSubAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/sub-accounts/{sub_account_id}/suspend"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: suspendSubAccountRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: subAccountInternalSchema },
        errorFactory: Subaccounts.SuspendSubAccountError,
      },
      options,
    );
  }

  /**
   * Unpause Sub Account Domain
   *
   * @remarks
   * Lifts the pause on a domain of a sub account under the parent account, so that the domain can
   * send again. The call is idempotent: if sending from the domain is not paused, it changes
   * nothing and returns the domain. A change of the pause can take some minutes to apply to new
   * email.
   *
   * @returns The domain, with sending not paused
   *
   * @throws {@link Subaccounts.UnpauseSubAccountDomainError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unpauseSubAccountDomain(
    request: Subaccounts.UnpauseSubAccountDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<Domain, Subaccounts.UnpauseSubAccountDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/sub-accounts/{sub_account_id}/domains/{domain}/unpause",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
          { name: "domain", value: request.domain, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: domainSchema },
        errorFactory: Subaccounts.UnpauseSubAccountDomainError,
      },
      options,
    );
  }

  /**
   * Resume Sub Account
   *
   * @remarks
   * Resumes sending on a paused sub account under the parent account
   *
   * @returns Sub account resumed successfully
   *
   * @throws {@link Subaccounts.UnsuspendSubAccountError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unsuspendSubAccount(
    request: Subaccounts.UnsuspendSubAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<SubAccount, Subaccounts.UnsuspendSubAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/sub-accounts/{sub_account_id}/unsuspend",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: subAccountInternalSchema },
        errorFactory: Subaccounts.UnsuspendSubAccountError,
      },
      options,
    );
  }

  /**
   * Update Sub Account
   *
   * @remarks
   * Updates a sub account's editable settings
   *
   * @returns Sub account updated successfully
   *
   * @throws {@link Subaccounts.UpdateSubAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSubAccount(
    request: Subaccounts.UpdateSubAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<SubAccount, Subaccounts.UpdateSubAccountError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/sub-accounts/{sub_account_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: updateSubAccountRequestUpdateSubAccountAnyOfSchema,
        },
      },
      {
        success: { kind: "json", schema: subAccountInternalSchema },
        errorFactory: Subaccounts.UpdateSubAccountError,
      },
      options,
    );
  }

  /**
   * Update Sub-Account API Key
   *
   * @remarks
   * Updates the label and scopes for an API key owned by a sub account. Updated scopes are
   * validated against the child account.
   *
   * @returns Sub-account API key updated successfully
   *
   * @throws {@link Subaccounts.UpdateSubAccountApiKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSubAccountApiKey(
    request: Subaccounts.UpdateSubAccountApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiKey, Subaccounts.UpdateSubAccountApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/sub-accounts/{sub_account_id}/api-keys/{key_id}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "sub_account_id", value: request.subAccountId, schema: s.string() },
          { name: "key_id", value: request.keyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateApiKeyRequestUpdateApiKeyAnyOfSchema },
      },
      {
        success: { kind: "json", schema: apiKeySchema },
        errorFactory: Subaccounts.UpdateSubAccountApiKeyError,
      },
      options,
    );
  }
}

export namespace Subaccounts {
  export type CreateSubAccountRequestParams = {
    /** Parent account ID */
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
    body: CreateSubAccountRequest;
  };

  export const createSubAccountRequestParamsSchema: Schema<CreateSubAccountRequestParams> = s.lazySchema(() =>
    s.object<CreateSubAccountRequestParams>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createSubAccountRequestSchema,
    }),
  );

  export class CreateSubAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSubAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type CreateSubAccountApiKeyRequest = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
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

  export const createSubAccountApiKeyRequestSchema: Schema<CreateSubAccountApiKeyRequest> = s.lazySchema(() =>
    s.object<CreateSubAccountApiKeyRequest>({
      accountId: s.string(),
      subAccountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createApiKeyRequestSchema,
    }),
  );

  export class CreateSubAccountApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSubAccountApiKeyError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteSubAccountRequest = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
  };

  export class DeleteSubAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSubAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteSubAccountApiKeyRequest = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
    /** API key ID */
    keyId: string;
  };

  export class DeleteSubAccountApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSubAccountApiKeyError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetSubAccountRequest = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
  };

  export class GetSubAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSubAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetSubAccountApiKeyRequest = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
    /** API key ID */
    keyId: string;
  };

  export class GetSubAccountApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSubAccountApiKeyError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetSubAccountsUsageRequest = {
    /** Parent account ID */
    accountId: string;
  };

  export class GetSubAccountsUsageError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSubAccountsUsageError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListSubAccountApiKeysRequest = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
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

  export const listSubAccountApiKeysRequestSchema: Schema<ListSubAccountApiKeysRequest> = s.lazySchema(() =>
    s.object<ListSubAccountApiKeysRequest>({
      accountId: s.string(),
      subAccountId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class ListSubAccountApiKeysError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSubAccountApiKeysError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListSubAccountsRequest = {
    /** Parent account ID */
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

  export const listSubAccountsRequestSchema: Schema<ListSubAccountsRequest> = s.lazySchema(() =>
    s.object<ListSubAccountsRequest>({
      accountId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class ListSubAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSubAccountsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type SuspendSubAccountRequestParams = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
    body: SuspendSubAccountRequest;
  };

  export class SuspendSubAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<SuspendSubAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UnpauseSubAccountDomainRequest = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
    /** Domain name */
    domain: string;
  };

  export const unpauseSubAccountDomainRequestSchema: Schema<UnpauseSubAccountDomainRequest> = s.lazySchema(
    () =>
      s.object<UnpauseSubAccountDomainRequest>({
        accountId: s.string(),
        subAccountId: s.string(),
        domain: s.string().check(s.hostname()),
      }),
  );

  export class UnpauseSubAccountDomainError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnpauseSubAccountDomainError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UnsuspendSubAccountRequest = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
  };

  export class UnsuspendSubAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnsuspendSubAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateSubAccountRequestParams = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
    body: UpdateSubAccountRequestUpdateSubAccountAnyOf;
  };

  export class UpdateSubAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateSubAccountApiKeyRequest = {
    /** Parent account ID */
    accountId: string;
    /** Sub account ID */
    subAccountId: string;
    /** API key ID */
    keyId: string;
    body: UpdateApiKeyRequestUpdateApiKeyAnyOf;
  };

  export class UpdateSubAccountApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubAccountApiKeyError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
