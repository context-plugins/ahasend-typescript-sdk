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
  accountMembersResponseSchema,
  type AccountMembersResponse,
} from "../models/account-members-response.js";
import { accountInternalSchema, type Account } from "../models/account.js";
import {
  addMemberRequestInternalSchema,
  addMemberRequestSchema,
  type AddMemberRequest,
} from "../models/add-member-request.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import {
  updateAccountRequestInternalSchema,
  type UpdateAccountRequest,
} from "../models/update-account-request.js";
import { userAccountSchema, type UserAccount } from "../models/user-account.js";
import type { Servers } from "../servers.js";

/**
 * Manage account settings and members
 */
export class Accounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Account Member
   *
   * @remarks
   * Adds a new member to the account
   *
   * **Validation Requirements:**
   * - `email` must be a valid email address
   * - `role` must be one of: Administrator, Developer, Analyst, Billing Manager
   *
   * @returns Member added successfully
   *
   * @throws {@link Accounts.AddAccountMemberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addAccountMember(
    request: Accounts.AddAccountMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<UserAccount, Accounts.AddAccountMemberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/members"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: addMemberRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: userAccountSchema },
        errorFactory: Accounts.AddAccountMemberError,
      },
      options,
    );
  }

  /**
   * Get Account
   *
   * @remarks
   * Returns account information
   *
   * @returns Account details
   *
   * @throws {@link Accounts.GetAccountError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccount(
    request: Accounts.GetAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Account, Accounts.GetAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountInternalSchema },
        errorFactory: Accounts.GetAccountError,
      },
      options,
    );
  }

  /**
   * Get Account Members
   *
   * @remarks
   * Returns a list of account members
   *
   * @returns List of account members
   *
   * @throws {@link Accounts.GetAccountMembersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccountMembers(
    request: Accounts.GetAccountMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountMembersResponse, Accounts.GetAccountMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/members"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountMembersResponseSchema },
        errorFactory: Accounts.GetAccountMembersError,
      },
      options,
    );
  }

  /**
   * Remove Account Member
   *
   * @remarks
   * Removes a member from the account
   *
   * **Restrictions:**
   * - You cannot delete yourself
   * - You cannot delete the account owner
   *
   * @returns Member removed successfully
   *
   * @throws {@link Accounts.RemoveAccountMemberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeAccountMember(
    request: Accounts.RemoveAccountMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Accounts.RemoveAccountMemberError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/members/{user_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "user_id", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Accounts.RemoveAccountMemberError,
      },
      options,
    );
  }

  /**
   * Update Account
   *
   * @remarks
   * Updates account settings
   *
   * **Validation Requirements:**
   * - `name` must be maximum 255 characters
   * - `website` must be a domain such as `acme.com`, or an http(s) URL such as `https://acme.com`;
   *   it is stored as the host, so `https://acme.com/team` is read back as `acme.com`. Maximum 255
   *   characters
   * - `message_metadata_retention` must be between 1 and 30 days
   * - `message_data_retention` must be between 0 and 30 days
   *
   * @returns Account updated successfully
   *
   * @throws {@link Accounts.UpdateAccountError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAccount(
    request: Accounts.UpdateAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Account, Accounts.UpdateAccountError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateAccountRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: accountInternalSchema },
        errorFactory: Accounts.UpdateAccountError,
      },
      options,
    );
  }
}

export namespace Accounts {
  export type AddAccountMemberRequest = {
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
    body: AddMemberRequest;
  };

  export const addAccountMemberRequestSchema: Schema<AddAccountMemberRequest> = s.lazySchema(() =>
    s.object<AddAccountMemberRequest>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: addMemberRequestSchema,
    }),
  );

  export class AddAccountMemberError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddAccountMemberError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetAccountRequest = {
    /** Account ID */
    accountId: string;
  };

  export class GetAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetAccountMembersRequest = {
    /** Account ID */
    accountId: string;
  };

  export class GetAccountMembersError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountMembersError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type RemoveAccountMemberRequest = {
    /** Account ID */
    accountId: string;
    /** User ID */
    userId: string;
  };

  export class RemoveAccountMemberError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveAccountMemberError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateAccountRequestParams = {
    /** Account ID */
    accountId: string;
    body: UpdateAccountRequest;
  };

  export class UpdateAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
