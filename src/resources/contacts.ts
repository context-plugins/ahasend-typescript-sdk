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
  batchUpsertContactsRequestInternalSchema,
  batchUpsertContactsRequestSchema,
  type BatchUpsertContactsRequest,
} from "../models/batch-upsert-contacts-request.js";
import {
  batchUpsertContactsResponseInternalSchema,
  type BatchUpsertContactsResponse,
} from "../models/batch-upsert-contacts-response.js";
import { contactInternalSchema, type Contact } from "../models/contact.js";
import {
  createContactRequestInternalSchema,
  createContactRequestSchema,
  type CreateContactRequest,
} from "../models/create-contact-request.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedContactsResponseInternalSchema,
  type PaginatedContactsResponse,
} from "../models/paginated-contacts-response.js";
import { statusSchema, type Status } from "../models/status.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import {
  updateContactRequestInternalSchema,
  type UpdateContactRequest,
} from "../models/update-contact-request.js";
import type { Servers } from "../servers.js";

/**
 * Read, create, update, batch upsert, and delete account-global contacts
 */
export class Contacts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch upsert contacts
   *
   * @remarks
   * Synchronously creates or updates one through 1,000 account-global contacts. Duplicate
   * normalized emails all fail without application; deterministic record failures do not block
   * valid records. Successful effects and the optional idempotency replay response commit
   * atomically and use the ordinary 24-hour replay window. Malformed, empty, and over-cap request
   * 400s are also deterministic and replayable. Reusing a key with a different method, resolved
   * path, or semantic JSON payload returns 422. An identical keyed request replays the same status
   * and a semantically equivalent JSON response.
   *
   * Measured pacing guidance: batch size is a cap, not a throughput target. Measure end-to-end
   * latency with representative data, submit the next synchronous batch only after the previous
   * response, and reduce batch size or pace requests when latency grows. Honor 429 responses before
   * continuing; the API makes no fixed throughput guarantee.
   *
   * @returns Ordered per-contact outcomes
   *
   * @throws {@link Contacts.BatchUpsertContactsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchUpsertContacts(
    request: Contacts.BatchUpsertContactsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<BatchUpsertContactsResponse, Contacts.BatchUpsertContactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/contacts/batch"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: batchUpsertContactsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: batchUpsertContactsResponseInternalSchema },
        errorFactory: Contacts.BatchUpsertContactsError,
      },
      options,
    );
  }

  /**
   * Create Contact
   *
   * @remarks
   * Creates one account-global contact with no list membership. Email is trimmed and lowercased.
   * Writable attributes must match the account's dashboard-managed definitions; validation,
   * membership, and activity fields are response-only. The contact cannot be campaign-targeted
   * until it is added to a list with the Lists endpoints. This operation does not read or change
   * suppression records.
   *
   * The optional `Idempotency-Key` follows the ordinary 24-hour v2 replay contract. Successful 201,
   * controller-produced deterministic 400, and duplicate contact 409 outcomes are stored for 24
   * hours. An identical request replays the same status and semantically equivalent JSON body with
   * `Idempotent-Replayed: true`. Authentication, authorization, rate-limit, payload-mismatch, and
   * server-error responses are not stored. Reusing the key with a different method, resolved path,
   * or semantic JSON payload returns 422.
   *
   * @returns Contact created successfully
   *
   * @throws {@link Contacts.CreateContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContact(
    request: Contacts.CreateContactRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Contact, Contacts.CreateContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/contacts"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createContactRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: contactInternalSchema },
        errorFactory: Contacts.CreateContactError,
      },
      options,
    );
  }

  /**
   * Delete Contact
   *
   * @remarks
   * Permanently deletes one account-scoped contact. UUID-shaped path values resolve by ID; all
   * other values resolve by trimmed, lowercased email; email identifiers must be percent-encoded
   * exactly once as URL path segments.
   *
   * This is destructive history removal. Running and paused workflow instances and their active
   * jobs are cancelled, while the cancelled workflow rows and events remain for audit. The contact
   * and its unsubscribe record, list memberships, campaign-recipient records, opens, and clicks are
   * permanently removed by cascades. Complaint, permanent, and protected suppressions remain
   * byte-for-byte unchanged. Prefer unsubscribe over delete when the intent is only to prevent
   * marketing delivery.
   *
   * @returns Contact deleted
   *
   * @throws {@link Contacts.DeleteContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContact(
    request: Contacts.DeleteContactRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Contacts.DeleteContactError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/contacts/{id_or_email}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "id_or_email", value: request.idOrEmail, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Contacts.DeleteContactError,
      },
      options,
    );
  }

  /**
   * Get Contact
   *
   * @remarks
   * Returns one account-scoped contact. UUID-shaped values resolve by ID; all other values resolve
   * by trimmed, lowercased email. Email identifiers must be percent-encoded exactly once as URL
   * path segments; pass a raw email to SDKs, including addresses such as `user+tag@example.com`.
   *
   * @returns Contact
   *
   * @throws {@link Contacts.GetContactError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContact(
    request: Contacts.GetContactRequest,
    options?: RequestOptions,
  ): ApiPromise<Contact, Contacts.GetContactError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/contacts/{id_or_email}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "id_or_email", value: request.idOrEmail, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactInternalSchema },
        errorFactory: Contacts.GetContactError,
      },
      options,
    );
  }

  /**
   * List Contacts
   *
   * @remarks
   * Returns account-global contacts in newest-first `(created_at, id)` order. `after` and `before`
   * are mutually exclusive. Attribute values are recursive legacy JSON; they are intentionally
   * broader than canonical values accepted by contact writes.
   *
   * @returns Paginated contacts
   *
   * @throws {@link Contacts.GetContactsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContacts(
    request: Contacts.GetContactsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedContactsResponse, Contacts.GetContactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/contacts"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
          { name: "email", value: request.email, schema: s.optional(s.string()) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusSchema)) },
          { name: "subscribed", value: request.subscribed, schema: s.optional(s.boolean()) },
          { name: "from_time", value: request.fromTime, schema: s.optional(s.dateTime()) },
          { name: "to_time", value: request.toTime, schema: s.optional(s.dateTime()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedContactsResponseInternalSchema },
        errorFactory: Contacts.GetContactsError,
      },
      options,
    );
  }

  /**
   * Update Contact
   *
   * @remarks
   * Partially updates one account-scoped contact. UUID-shaped path values resolve by ID; all other
   * values resolve by trimmed, lowercased email. Email identifiers must be percent-encoded exactly
   * once as URL path segments. A null attribute member deletes that key; the other writable values
   * remain canonical and dashboard-definition driven. Subscription changes are independent of
   * suppression records.
   *
   * @returns Updated contact
   *
   * @throws {@link Contacts.UpdateContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContact(
    request: Contacts.UpdateContactRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Contact, Contacts.UpdateContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/contacts/{id_or_email}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "id_or_email", value: request.idOrEmail, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateContactRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: contactInternalSchema },
        errorFactory: Contacts.UpdateContactError,
      },
      options,
    );
  }
}

export namespace Contacts {
  export type BatchUpsertContactsRequestParams = {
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
    body: BatchUpsertContactsRequest;
  };

  export const batchUpsertContactsRequestParamsSchema: Schema<BatchUpsertContactsRequestParams> =
    s.lazySchema(() =>
      s.object<BatchUpsertContactsRequestParams>({
        accountId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: batchUpsertContactsRequestSchema,
      }),
    );

  export class BatchUpsertContactsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpsertContactsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type CreateContactRequestParams = {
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
    body: CreateContactRequest;
  };

  export const createContactRequestParamsSchema: Schema<CreateContactRequestParams> = s.lazySchema(() =>
    s.object<CreateContactRequestParams>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createContactRequestSchema,
    }),
  );

  export class CreateContactError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteContactRequest = {
    /** Account ID */
    accountId: string;
    /**
     * Contact UUID or email address. Percent-encode an email exactly once as a path segment; SDK
     * callers pass the raw email value.
     */
    idOrEmail: string;
  };

  export class DeleteContactError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetContactRequest = {
    /** Account ID */
    accountId: string;
    /**
     * Contact UUID or email address. Percent-encode an email exactly once as a path segment; SDK
     * callers pass the raw email value.
     */
    idOrEmail: string;
  };

  export class GetContactError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetContactsRequest = {
    /** Account ID */
    accountId: string;
    /** Maximum number of contacts to return @default 100 */
    limit?: number;
    /** Cursor for the next page; cannot be combined with `before` */
    after?: string;
    /** Cursor for the previous page; cannot be combined with `after` */
    before?: string;
    /** Normalized exact email filter */
    email?: string;
    /** Contact status filter */
    status?: Status;
    /** Filter by global subscription state */
    subscribed?: boolean;
    /** Include contacts created at or after this RFC3339 time */
    fromTime?: Date;
    /** Include contacts created at or before this RFC3339 time */
    toTime?: Date;
  };

  export const getContactsRequestSchema: Schema<GetContactsRequest> = s.lazySchema(() =>
    s.object<GetContactsRequest>({
      accountId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
      email: s.optional(s.string().check(s.email())),
      status: s.optional(s.lazy(() => statusSchema)),
      subscribed: s.optional(s.boolean()),
      fromTime: s.optional(s.dateTime()),
      toTime: s.optional(s.dateTime()),
    }),
  );

  export class GetContactsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateContactRequestParams = {
    /** Account ID */
    accountId: string;
    /**
     * Contact UUID or email address. Percent-encode an email exactly once as a path segment; SDK
     * callers pass the raw email value.
     */
    idOrEmail: string;
    body: UpdateContactRequest;
  };

  export class UpdateContactError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
