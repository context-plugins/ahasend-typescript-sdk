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
  batchAddListContactsRequestInternalSchema,
  batchAddListContactsRequestSchema,
  type BatchAddListContactsRequest,
} from "../models/batch-add-list-contacts-request.js";
import {
  batchAddListContactsResponseInternalSchema,
  type BatchAddListContactsResponse,
} from "../models/batch-add-list-contacts-response.js";
import { contactListInternalSchema, type ContactList } from "../models/contact-list.js";
import {
  createContactListRequestInternalSchema,
  createContactListRequestSchema,
  type CreateContactListRequest,
} from "../models/create-contact-list-request.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { listContactInternalSchema, type ListContact } from "../models/list-contact.js";
import {
  paginatedContactListsResponseInternalSchema,
  type PaginatedContactListsResponse,
} from "../models/paginated-contact-lists-response.js";
import {
  paginatedListContactsResponseInternalSchema,
  type PaginatedListContactsResponse,
} from "../models/paginated-list-contacts-response.js";
import {
  subscriptionStatusVariantIvzoybSchema,
  type SubscriptionStatusVariantIvzoyb,
} from "../models/subscription-status-variant-ivzoyb.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import {
  updateContactListRequestInternalSchema,
  type UpdateContactListRequest,
} from "../models/update-contact-list-request.js";
import {
  upsertListContactRequestSchema,
  type UpsertListContactRequest,
} from "../models/upsert-list-contact-request.js";
import type { Servers } from "../servers.js";

/**
 * Manage contact lists and the contacts on them
 */
export class Lists {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch add contacts to a list
   *
   * @remarks
   * Synchronously adds one through 1,000 existing contacts to one list. This operation only ever
   * inserts: an entry whose membership already exists is reported `already_member` and the stored
   * row is left exactly as it stands, whatever its status, so bulk work can never erase an
   * unsubscribe. A membership it creates is `confirmed`. No contact is created, and an entry naming
   * nobody in this account is reported `not_found`.
   *
   * One malformed entry does not cost the others their result. An entry is reported `invalid` when
   * it is not an object, names neither or both of `email` and `id`, carries any other property,
   * holds an `id` that is not a string or not a UUID, or an `email` that is not a string or fails
   * the validation contact writes apply, or repeats an identifier another entry already used.
   * Duplicates are counted on the normalized identifier, so `A@x.com` and `a@x.com` are one
   * identifier and both entries fail. A contact named twice by different kinds of identifier is
   * settled by payload order: the earliest position that would create the membership takes `added`,
   * and every later one takes `already_member`. An unknown property beside `data` is still a 400
   * for the whole request.
   *
   * The memberships and the optional idempotency replay response commit atomically and use the
   * ordinary 24-hour replay window. Every status this operation's handler produces is stored and
   * replayable: the 200, the 404 for a list that is not there, and each of the 400s below. Reusing
   * a key with a different method, resolved path, or semantic JSON payload returns 422. An
   * identical keyed request replays the same status and a semantically equivalent JSON response.
   *
   * Measured pacing guidance: batch size is a cap, not a throughput target. Measure end-to-end
   * latency with representative data, submit the next synchronous batch only after the previous
   * response, and reduce batch size or pace requests when latency grows. Honor 429 responses before
   * continuing; the API makes no fixed throughput guarantee.
   *
   * @returns Ordered per-entry outcomes
   *
   * @throws {@link Lists.BatchAddListContactsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchAddListContacts(
    request: Lists.BatchAddListContactsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<BatchAddListContactsResponse, Lists.BatchAddListContactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/lists/{list_id}/contacts/batch"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "list_id", value: request.listId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: batchAddListContactsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: batchAddListContactsResponseInternalSchema },
        errorFactory: Lists.BatchAddListContactsError,
      },
      options,
    );
  }

  /**
   * Create List
   *
   * @remarks
   * Creates one list. Lists are static, private, and single opt-in, and names are not unique within
   * an account. A new list has no members, so its `contact_count` is 0.
   *
   * The optional `Idempotency-Key` follows the ordinary 24-hour v2 replay contract. An identical
   * request replays the same status and semantically equivalent JSON body with
   * `Idempotent-Replayed: true`. Reusing the key with a different method, resolved path, or
   * semantic JSON payload returns 422.
   *
   * @returns List created successfully
   *
   * @throws {@link Lists.CreateListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createList(
    request: Lists.CreateListRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactList, Lists.CreateListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/lists"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createContactListRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: contactListInternalSchema },
        errorFactory: Lists.CreateListError,
      },
      options,
    );
  }

  /**
   * Delete List
   *
   * @remarks
   * Soft-deletes one account-scoped list. The list stops being readable and stops contributing
   * recipients to any campaign, but every membership row is kept, so deleting a list never discards
   * the record that someone unsubscribed from it or reported it as spam. Those memberships stop
   * being readable with the list: this list answers 404 afterwards, and it no longer appears among
   * a contact's lists.
   *
   * Deleting a list that is already gone returns 404, so a client retrying to convergence
   * converges.
   *
   * @returns List deleted
   *
   * @throws {@link Lists.DeleteListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteList(
    request: Lists.DeleteListRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Lists.DeleteListError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/lists/{list_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "list_id", value: request.listId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Lists.DeleteListError,
      },
      options,
    );
  }

  /**
   * Remove a Contact from a List
   *
   * @remarks
   * Removes one contact from one list. UUID-shaped path values resolve by ID; all other values
   * resolve by trimmed, lowercased email. Email identifiers must be percent-encoded exactly once as
   * URL path segments; pass a raw email to SDKs, including addresses such as
   * `user+tag@example.com`.
   *
   * This deletes the membership row, and with it any record that the contact unsubscribed from this
   * list, so re-adding them later is silent. Prefer unsubscribe over delete when the intent is only
   * to prevent marketing delivery: `PUT` the same path with `{"subscription_status":
   * "unsubscribed"}` instead, which is reversible and keeps the record. A `complained` membership,
   * one whose contact reported the list as spam, cannot be removed and returns 409, so the contact
   * cannot be added back as `confirmed`. Removing a membership that is not there returns 404.
   *
   * @returns Contact removed from the list
   *
   * @throws {@link Lists.DeleteListContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteListContact(
    request: Lists.DeleteListContactRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Lists.DeleteListContactError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/lists/{list_id}/contacts/{id_or_email}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "list_id", value: request.listId, schema: s.string() },
          { name: "id_or_email", value: request.idOrEmail, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Lists.DeleteListContactError,
      },
      options,
    );
  }

  /**
   * List a Contact's Lists
   *
   * @remarks
   * Returns the lists one contact is on, newest first on the membership's own `(created_at, id)`.
   * Each item carries the membership with the list embedded, and soft-deleted lists are excluded.
   * This is the reverse of `GET /v2/accounts/{account_id}/lists/{list_id}/contacts`, and the only
   * way to answer what one person is subscribed to without walking every list. `after` and `before`
   * are mutually exclusive.
   *
   * UUID-shaped path values resolve by ID; all other values resolve by trimmed, lowercased email.
   * Email identifiers must be percent-encoded exactly once as URL path segments; pass a raw email
   * to SDKs, including addresses such as `user+tag@example.com`.
   *
   * To stop marketing mail to someone everywhere at once, `PUT
   * /v2/accounts/{account_id}/contacts/{id_or_email}` with `{"unsubscribed": true}`; there is no
   * remove-from-all-lists operation. That is an account-wide verdict campaigns honour, and it does
   * not change any membership here: every row still reads back with the status it holds, though the
   * contact no longer counts toward any list's `contact_count`. To record the decision on one list,
   * `PUT` that membership with `{"subscription_status": "unsubscribed"}`.
   *
   * @returns Paginated list memberships, each with its list embedded
   *
   * @throws {@link Lists.GetContactListsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactLists(
    request: Lists.GetContactListsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedListContactsResponse, Lists.GetContactListsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/contacts/{id_or_email}/lists"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "id_or_email", value: request.idOrEmail, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
          {
            name: "subscription_status",
            value: request.subscriptionStatus,
            schema: s.optional(s.lazy(() => subscriptionStatusVariantIvzoybSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedListContactsResponseInternalSchema },
        errorFactory: Lists.GetContactListsError,
      },
      options,
    );
  }

  /**
   * Get List
   *
   * @remarks
   * Returns one account-scoped list, including `contact_count`.
   *
   * @returns List
   *
   * @throws {@link Lists.GetListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getList(
    request: Lists.GetListRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactList, Lists.GetListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/lists/{list_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "list_id", value: request.listId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactListInternalSchema },
        errorFactory: Lists.GetListError,
      },
      options,
    );
  }

  /**
   * List Contacts on a List
   *
   * @remarks
   * Returns one list's members, newest first on the membership's own `(created_at, id)`. Each item
   * carries the membership, its `contact_id`, and the contact's normalized email;
   * `include_contacts=true` embeds the whole contact and additionally requires the `contacts:read`
   * scope. `after` and `before` are mutually exclusive.
   *
   * `subscription_status=confirmed` answers who a campaign on this list can reach, subject to the
   * account-wide checks campaign initialization also applies. The filter accepts `complained` as
   * well, because such a membership exists and must be findable even though no caller can write
   * that status.
   *
   * @returns Paginated list memberships
   *
   * @throws {@link Lists.GetListContactsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getListContacts(
    request: Lists.GetListContactsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedListContactsResponse, Lists.GetListContactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/lists/{list_id}/contacts"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "list_id", value: request.listId, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
          {
            name: "subscription_status",
            value: request.subscriptionStatus,
            schema: s.optional(s.lazy(() => subscriptionStatusVariantIvzoybSchema)),
          },
          { name: "email", value: request.email, schema: s.optional(s.string()) },
          { name: "include_contacts", value: request.includeContacts, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedListContactsResponseInternalSchema },
        errorFactory: Lists.GetListContactsError,
      },
      options,
    );
  }

  /**
   * List Lists
   *
   * @remarks
   * Returns the account's lists in newest-first `(created_at, id)` order. `after` and `before` are
   * mutually exclusive. Every list carries `contact_count`, the number of members a campaign to it
   * would reach.
   *
   * @returns Paginated lists
   *
   * @throws {@link Lists.GetListsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLists(
    request: Lists.GetListsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedContactListsResponse, Lists.GetListsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/lists"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedContactListsResponseInternalSchema },
        errorFactory: Lists.GetListsError,
      },
      options,
    );
  }

  /**
   * Update List
   *
   * @remarks
   * Partially updates one account-scoped list. An omitted or null property leaves the stored value
   * unchanged; a present `tags` array replaces the stored tags, and an empty one clears them. A
   * stored value that breaks a bound this API introduces reads back fine and fails only when it is
   * re-sent here.
   *
   * @returns Updated list
   *
   * @throws {@link Lists.UpdateListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateList(
    request: Lists.UpdateListRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactList, Lists.UpdateListError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/lists/{list_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "list_id", value: request.listId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateContactListRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: contactListInternalSchema },
        errorFactory: Lists.UpdateListError,
      },
      options,
    );
  }

  /**
   * Add or Update a List Contact
   *
   * @remarks
   * Adds one existing contact to one list, or updates the membership that is already there, and
   * returns the membership either way. No contact is created.
   *
   * A membership this call creates is `confirmed` unless the body names another status. On a
   * membership that already exists, a body naming no status leaves the stored status exactly as it
   * is: a PUT is not an implicit resubscribe, and naming a status is the deliberate act that may
   * resubscribe. A write that names the status the membership already holds changes nothing at all,
   * `updated_at` included, so a retry leaves the row identical.
   *
   * `confirmed` sets `subscribed_at` and clears `unsubscribed_at`; `unsubscribed` sets
   * `unsubscribed_at` and leaves `subscribed_at` as it was; `unconfirmed` sets neither.
   *
   * UUID-shaped path values resolve by ID; all other values resolve by trimmed, lowercased email.
   * Email identifiers must be percent-encoded exactly once as URL path segments; pass a raw email
   * to SDKs, including addresses such as `user+tag@example.com`.
   *
   * @returns The membership, whether this request created it or updated one
   *
   * @throws {@link Lists.UpsertListContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  upsertListContact(
    request: Lists.UpsertListContactRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ListContact, Lists.UpsertListContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/accounts/{account_id}/lists/{list_id}/contacts/{id_or_email}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "list_id", value: request.listId, schema: s.string() },
          { name: "id_or_email", value: request.idOrEmail, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: upsertListContactRequestSchema },
      },
      {
        success: { kind: "json", schema: listContactInternalSchema },
        errorFactory: Lists.UpsertListContactError,
      },
      options,
    );
  }
}

export namespace Lists {
  export type BatchAddListContactsRequestParams = {
    /** Account ID */
    accountId: string;
    /** List ID */
    listId: string;
    /**
     * Optional idempotency key for safe request retries. Must be a unique string for each logical
     * request. An identical request with a completed stored outcome returns the original status and
     * body. An in-progress execution returns 409, a changed method/path/body returns 422, and a
     * released 5xx execution may run again. Keys for non-secret responses expire after 24 hours.
     * API-key create responses include a one-time `secret_key`, so successful encrypted replay
     * responses for those operations expire after 5 minutes.
     */
    idempotencyKey?: string;
    body: BatchAddListContactsRequest;
  };

  export const batchAddListContactsRequestParamsSchema: Schema<BatchAddListContactsRequestParams> =
    s.lazySchema(() =>
      s.object<BatchAddListContactsRequestParams>({
        accountId: s.string(),
        listId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: batchAddListContactsRequestSchema,
      }),
    );

  export class BatchAddListContactsError extends ApiError {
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

    static readonly errors: ErrorDecoders<BatchAddListContactsError> = [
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

  export type CreateListRequest = {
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
    body: CreateContactListRequest;
  };

  export const createListRequestSchema: Schema<CreateListRequest> = s.lazySchema(() =>
    s.object<CreateListRequest>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createContactListRequestSchema,
    }),
  );

  export class CreateListError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateListError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteListRequest = {
    /** Account ID */
    accountId: string;
    /** List ID */
    listId: string;
  };

  export class DeleteListError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteListError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteListContactRequest = {
    /** Account ID */
    accountId: string;
    /** List ID */
    listId: string;
    /**
     * Contact UUID or email address. Percent-encode an email exactly once as a path segment; SDK
     * callers pass the raw email value.
     */
    idOrEmail: string;
  };

  export class DeleteListContactError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteListContactError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetContactListsRequest = {
    /** Account ID */
    accountId: string;
    /**
     * Contact UUID or email address. Percent-encode an email exactly once as a path segment; SDK
     * callers pass the raw email value.
     */
    idOrEmail: string;
    /** Maximum number of memberships to return @default 100 */
    limit?: number;
    /** Cursor for the next page; cannot be combined with `before` */
    after?: string;
    /** Cursor for the previous page; cannot be combined with `after` */
    before?: string;
    /** Per-list consent filter */
    subscriptionStatus?: SubscriptionStatusVariantIvzoyb;
  };

  export const getContactListsRequestSchema: Schema<GetContactListsRequest> = s.lazySchema(() =>
    s.object<GetContactListsRequest>({
      accountId: s.string(),
      idOrEmail: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
      subscriptionStatus: s.optional(s.lazy(() => subscriptionStatusVariantIvzoybSchema)),
    }),
  );

  export class GetContactListsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactListsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetListRequest = {
    /** Account ID */
    accountId: string;
    /** List ID */
    listId: string;
  };

  export class GetListError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetListContactsRequest = {
    /** Account ID */
    accountId: string;
    /** List ID */
    listId: string;
    /** Maximum number of memberships to return @default 100 */
    limit?: number;
    /** Cursor for the next page; cannot be combined with `before` */
    after?: string;
    /** Cursor for the previous page; cannot be combined with `after` */
    before?: string;
    /** Per-list consent filter */
    subscriptionStatus?: SubscriptionStatusVariantIvzoyb;
    /**
     * Exact email filter. The value is normalized before it is compared, so one that is empty or
     * all whitespace filters nothing and the full collection is returned. It is compared against
     * the address as stored, so an address that was stored unnormalized renders normalized in this
     * collection and is still not matched by this filter.
     */
    email?: string;
    /**
     * Embed the whole contact in every item. Requires the `contacts:read` scope in addition to
     * `lists:read`.
     */
    includeContacts?: boolean;
  };

  export const getListContactsRequestSchema: Schema<GetListContactsRequest> = s.lazySchema(() =>
    s.object<GetListContactsRequest>({
      accountId: s.string(),
      listId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
      subscriptionStatus: s.optional(s.lazy(() => subscriptionStatusVariantIvzoybSchema)),
      email: s.optional(s.string().check(s.email())),
      includeContacts: s.optional(s.boolean()),
    }),
  );

  export class GetListContactsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListContactsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetListsRequest = {
    /** Account ID */
    accountId: string;
    /** Maximum number of lists to return @default 100 */
    limit?: number;
    /** Cursor for the next page; cannot be combined with `before` */
    after?: string;
    /** Cursor for the previous page; cannot be combined with `after` */
    before?: string;
    /**
     * Case-insensitive substring match on the list name. `%`, `_`, and `\` match literally rather
     * than as wildcards. The value is trimmed before it is matched, so one that is empty or all
     * whitespace filters nothing and the full collection is returned.
     */
    name?: string;
  };

  export const getListsRequestSchema: Schema<GetListsRequest> = s.lazySchema(() =>
    s.object<GetListsRequest>({
      accountId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
      name: s.optional(s.string()),
    }),
  );

  export class GetListsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateListRequest = {
    /** Account ID */
    accountId: string;
    /** List ID */
    listId: string;
    body: UpdateContactListRequest;
  };

  export class UpdateListError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateListError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpsertListContactRequestParams = {
    /** Account ID */
    accountId: string;
    /** List ID */
    listId: string;
    /**
     * Contact UUID or email address. Percent-encode an email exactly once as a path segment; SDK
     * callers pass the raw email value.
     */
    idOrEmail: string;
    body: UpsertListContactRequest;
  };

  export class UpsertListContactError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpsertListContactError> = [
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
