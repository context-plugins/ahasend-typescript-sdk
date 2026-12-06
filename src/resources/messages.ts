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
  createConversationMessageRequestInternalSchema,
  createConversationMessageRequestSchema,
  type CreateConversationMessageRequest,
} from "../models/create-conversation-message-request.js";
import {
  createMessageRequestInternalSchema,
  createMessageRequestSchema,
  type CreateMessageRequest,
} from "../models/create-message-request.js";
import {
  createMessageResponseInternalSchema,
  type CreateMessageResponse,
} from "../models/create-message-response.js";
import {
  createTemplateMessageRequestInternalSchema,
  createTemplateMessageRequestSchema,
  type CreateTemplateMessageRequest,
} from "../models/create-template-message-request.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { messageInternalSchema, type Message } from "../models/message.js";
import {
  paginatedMessagesResponseInternalSchema,
  type PaginatedMessagesResponse,
} from "../models/paginated-messages-response.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import type { Servers } from "../servers.js";

/**
 * Send and manage transactional messages
 */
export class Messages {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Message
   *
   * @remarks
   * Cancels a scheduled message. Access requires `messages:cancel:all` or a cancel role matching
   * the message's sender domain.
   *
   * @returns Scheduled message is cancelled
   *
   * @throws {@link Messages.CancelMessageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelMessage(
    request: Messages.CancelMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Messages.CancelMessageError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/messages/{message_id}/cancel"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "message_id", value: request.messageId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Messages.CancelMessageError,
      },
      options,
    );
  }

  /**
   * Create Conversational Message
   *
   * @remarks
   * Creates and sends a conversational message (with support for CC and BCC) to one or more
   * recipients. This API does not support template substitutions, use Create Message instead if you
   * need substitutions.
   *
   * **Validation Requirements:**
   * - Either `text_content` or `html_content` is required
   * - `from.email` must be from a domain you own with valid DNS records
   * - `retention.metadata` must be between 1 and 30 days
   * - `retention.data` must be between 0 and 30 days
   * - If the `reply_to` parameter is provided, do not include `reply-to` in headers
   * - If the `cc` parameter is provided, do not include `cc` in headers
   * - `message-id` header will be ignored and automatically generated
   * - header names must be visible ASCII with no space and no colon; an empty name, or one holding
   *   a space, a colon or a line break, is rejected
   * - Schedule times must be in RFC3339 format
   * - `schedule.first_attempt` must be in the future and within 7 days of the request
   * - `schedule.expires` must be in the future and within 8 days of the request
   *
   * Authorization uses the domain in `from.email`: either `messages:send:all` or the matching
   * domain-specific send role is sufficient.
   *
   * @returns Message created successfully
   *
   * @throws {@link Messages.CreateConversationMessageError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConversationMessage(
    request: Messages.CreateConversationMessageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreateMessageResponse, Messages.CreateConversationMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/messages/conversation"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createConversationMessageRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createMessageResponseInternalSchema },
        errorFactory: Messages.CreateConversationMessageError,
      },
      options,
    );
  }

  /**
   * Create Message
   *
   * @remarks
   * Creates and sends a message to one or more recipients. This API cannot be used if you want to
   * send a conversational/P2P message and set CC or BCC. Use Create Conversation Message instead.
   *
   * **Validation Requirements:**
   * - Either `text_content` or `html_content` is required
   * - `from.email` must be from a domain you own with valid DNS records
   * - `retention.metadata` must be between 1 and 30 days
   * - `retention.data` must be between 0 and 30 days
   * - If `reply_to` is provided, do not include `reply-to` in headers
   * - `message-id` header will be ignored and automatically generated
   * - Schedule times must be in RFC3339 format
   * - `schedule.first_attempt` must be in the future and within 7 days of the request
   * - `schedule.expires` must be in the future and within 8 days of the request
   *
   * **Headers and subject:**
   * - Header names must be visible ASCII with no space and no colon. An empty name, or one holding
   *   a space, a colon or a line break, is rejected.
   * - A substitution value that a header uses must not contain a line break. Such a request is
   *   rejected, and the error names the recipient.
   * - A `{{ name }}` in a subject that carries an emoji or an accented character is replaced before
   *   the message is built, for each recipient whose message carries substitutions. Such a subject
   *   is rejected when it holds template syntax other than `{{ name }}`, when a substitution value
   *   holds `{{`, `{%` or `{#`, or when the subject and the values combine into template syntax.
   *   See `subject`.
   *
   * Authorization uses the domain in `from.email`: either `messages:send:all` or the matching
   * domain-specific send role is sufficient.
   *
   * @returns Message created successfully
   *
   * @throws {@link Messages.CreateMessageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMessage(
    request: Messages.CreateMessageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreateMessageResponse, Messages.CreateMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/messages"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createMessageRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createMessageResponseInternalSchema },
        errorFactory: Messages.CreateMessageError,
      },
      options,
    );
  }

  /**
   * Create Template Message
   *
   * @remarks
   * Sends a stored transactional template to one or more recipients. Each recipient gets a separate
   * message. The template supplies the body. It also supplies the subject, the sender and the
   * reply-to when the request does not give them. To send content that is not stored in a template,
   * use Create Message. **The message:** The message has the template's HTML body, with the
   * template's preview text added, and the template's text body. It has no AMP part. The message
   * records the template: the message's `template_id` (Get Message) is the ID of this template.
   * **Variables:** Values for the template's variables come only from each recipient's
   * `substitutions`. Every recipient must give a value for each required variable of the template
   * (see `variables` on Get Template). If a recipient does not, the request is rejected with a 400
   * that names each recipient and the variables it does not give, and no message is sent. A value
   * for a name that the template does not use is accepted. To fill a `list` variable, send an
   * array; the template's `variables` show the fields each element needs. Your `subject` and
   * `headers` resolve from the same values. A `{{ name }}` that has no value becomes empty.
   * **Reserved variables:** The send supplies `email` for each recipient: the recipient's address.
   * When the template's design uses `unsubscribe_url`, the send also supplies it: a link made for
   * each recipient. The message then carries `List-Unsubscribe` with that link and
   * `List-Unsubscribe-Post: List-Unsubscribe=One-Click`, so the unsubscribe button of a mail client
   * works. That button suppresses the recipient for the sending domain at once. The link opens a
   * confirmation page, and the suppression happens when the recipient confirms. A
   * `List-Unsubscribe` or `List-Unsubscribe-Post` in your `headers` is dropped, in any letter case.
   * When the design does not use `unsubscribe_url`, no link is made and your headers are sent as
   * you give them. A recipient's own value for a reserved variable is replaced. **Fields that are
   * not accepted:** These fields at the top of the request are rejected with a 400. Any value
   * except `null` is rejected, `""` and `{}` included. - `substitutions`: `substitutions go on each
   * recipient, not at the top of the request`
   * - `text_content`, `html_content` and `amp_content`: ` is not accepted, the template supplies
   *   the body`, with the name of the field
   *
   * A request with more than one of them gets the error for the first in this list. These fields
   * are checked as soon as the request body is read, before the rest of the request. **Sender:**
   * - When the request has no `from`, the message is sent from the template's default sender. When
   *   the template has no default sender, the request is rejected with a 400 `from is required
   *   because the template has no default sender`. - A `from` given in the request is used even
   *   when the template has a default sender. It must have an `email`, and it is checked as on
   *   Create Message. - The sender, the request's or the template's, must be from a domain you own
   *   with valid DNS records. - When the request has no `reply_to` and no `reply-to` in `headers`,
   *   the template's reply-to is used. **Subject:** The request's `subject` is used when it holds
   *   more than spaces. If not, the template's published subject is used. When neither has a
   *   subject, the request is rejected with a 400 `the template has no subject, publish one on the
   *   template page or pass subject`. **Headers and subject:**
   * - Header names must be visible ASCII with no space and no colon. An empty name, or one holding
   *   a space, a colon or a line break, is rejected. - A substitution value that a header uses must
   *   not contain a line break. Such a request is rejected, and the error names the recipient. - A
   *   `{{ name }}` in a subject that carries an emoji or an accented character is replaced before
   *   the message is built, on every send.
   *
   * @returns Message created successfully
   *
   * @throws {@link Messages.CreateTemplateMessageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTemplateMessage(
    request: Messages.CreateTemplateMessageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreateMessageResponse, Messages.CreateTemplateMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/messages/template"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createTemplateMessageRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createMessageResponseInternalSchema },
        errorFactory: Messages.CreateTemplateMessageError,
      },
      options,
    );
  }

  /**
   * Get Message
   *
   * @remarks
   * Returns the complete message by its ID, including raw content and parsed content structure.
   * Access requires `messages:read:all` or a read role matching the message's sender domain.
   *
   * @returns Message details
   *
   * @throws {@link Messages.GetMessageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMessage(
    request: Messages.GetMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<Message, Messages.GetMessageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/messages/{message_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "message_id", value: request.messageId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: messageInternalSchema },
        errorFactory: Messages.GetMessageError,
      },
      options,
    );
  }

  /**
   * Get Messages
   *
   * @remarks
   * Returns a list of message summaries for the account. Can be filtered by various parameters.
   *
   * `messages:read:all` can read across the account. Domain-scoped keys see only messages for
   * domains authorized by their matching read roles.
   *
   * @returns List of messages
   *
   * @throws {@link Messages.GetMessagesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AhasendError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMessages(
    request: Messages.GetMessagesRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedMessagesResponse, Messages.GetMessagesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/accounts/{account_id}/messages"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "account_id", value: request.accountId, schema: s.string() }],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.string()) },
          { name: "sender", value: request.sender, schema: s.optional(s.string()) },
          { name: "recipient", value: request.recipient, schema: s.optional(s.string()) },
          { name: "subject", value: request.subject, schema: s.optional(s.string()) },
          { name: "message_id_header", value: request.messageIdHeader, schema: s.optional(s.string()) },
          { name: "tags", value: request.tags, schema: s.optional(s.string()) },
          { name: "from_time", value: request.fromTime, schema: s.optional(s.dateTime()) },
          { name: "to_time", value: request.toTime, schema: s.optional(s.dateTime()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "before", value: request.before, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedMessagesResponseInternalSchema },
        errorFactory: Messages.GetMessagesError,
      },
      options,
    );
  }
}

export namespace Messages {
  export type CancelMessageRequest = {
    /** Account ID */
    accountId: string;
    /**
     * Message API ID. Accepts the generated Message-ID returned by [Create
     * Message](https://ahasend.com/docs/api-reference/messages/create-message) or [Create Template
     * Message](https://ahasend.com/docs/api-reference/messages/create-template-message), for
     * example `<uuid@example.com>`, or the bare UUID portion.
     */
    messageId: string;
  };

  export class CancelMessageError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelMessageError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type CreateConversationMessageRequestParams = {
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
    body: CreateConversationMessageRequest;
  };

  export const createConversationMessageRequestParamsSchema: Schema<CreateConversationMessageRequestParams> =
    s.lazySchema(() =>
      s.object<CreateConversationMessageRequestParams>({
        accountId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: createConversationMessageRequestSchema,
      }),
    );

  export class CreateConversationMessageError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConversationMessageError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type CreateMessageRequestParams = {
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
    body: CreateMessageRequest;
  };

  export const createMessageRequestParamsSchema: Schema<CreateMessageRequestParams> = s.lazySchema(() =>
    s.object<CreateMessageRequestParams>({
      accountId: s.string(),
      idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
      body: createMessageRequestSchema,
    }),
  );

  export class CreateMessageError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMessageError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type CreateTemplateMessageRequestParams = {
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
    body: CreateTemplateMessageRequest;
  };

  export const createTemplateMessageRequestParamsSchema: Schema<CreateTemplateMessageRequestParams> =
    s.lazySchema(() =>
      s.object<CreateTemplateMessageRequestParams>({
        accountId: s.string(),
        idempotencyKey: s.optional(s.string().check(s.maxLength(255))),
        body: createTemplateMessageRequestSchema,
      }),
    );

  export class CreateTemplateMessageError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateTemplateMessageError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 503, kind: "errorResponse8", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetMessageRequest = {
    /** Account ID */
    accountId: string;
    /**
     * Message API ID. Accepts the generated Message-ID returned by [Create
     * Message](https://ahasend.com/docs/api-reference/messages/create-message) or [Create Template
     * Message](https://ahasend.com/docs/api-reference/messages/create-template-message), for
     * example `<uuid@example.com>`, or the bare UUID portion.
     */
    messageId: string;
  };

  export class GetMessageError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMessageError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetMessagesRequest = {
    /** Account ID */
    accountId: string;
    /**
     * Filter by comma-separated list of message statuses. Allowed values are: `Received`,
     * `Delivered`, `Opened`, `Clicked`, `Deferred`, `Bounced`, `Failed`, `Suppressed`, `Sandbox
     * Delivered`, `Sandbox Deferred`, `Sandbox Failed`, `Sandbox Bounced`, and `Sandbox
     * Suppressed`.
     *
     * Delivery and engagement statuses are cumulative: `Delivered` also matches messages currently
     * marked `Opened` or `Clicked`, and `Opened` also matches messages currently marked `Clicked`.
     */
    status?: string;
    /** Sender email address (must be from domain in API key scopes) */
    sender?: string;
    /** Recipient email address */
    recipient?: string;
    /** Filter by subject text */
    subject?: string;
    /** Filter by message ID header (same ID returned by CreateMessage API) */
    messageIdHeader?: string;
    /** Filter by comma-separated list of tags (max 20) */
    tags?: string;
    /** Filter messages created after this time (RFC3339 format) */
    fromTime?: Date;
    /** Filter messages created before this time (RFC3339 format) */
    toTime?: Date;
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

  export const getMessagesRequestSchema: Schema<GetMessagesRequest> = s.lazySchema(() =>
    s.object<GetMessagesRequest>({
      accountId: s.string(),
      status: s.optional(s.string()),
      sender: s.optional(s.string().check(s.email())),
      recipient: s.optional(s.string().check(s.email())),
      subject: s.optional(s.string()),
      messageIdHeader: s.optional(s.string()),
      tags: s.optional(s.string()),
      fromTime: s.optional(s.dateTime()),
      toTime: s.optional(s.dateTime()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      after: s.optional(s.string()),
      before: s.optional(s.string()),
    }),
  );

  export class GetMessagesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMessagesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
