import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressCreateTemplateMessageRequestVariantBtwdpmInternalSchema,
  addressCreateTemplateMessageRequestVariantBtwdpmSchema,
  type AddressCreateTemplateMessageRequestVariantBtwdpm,
} from "./address-create-template-message-request-variant-btwdpm.js";
import {
  addressCreateTemplateMessageRequestInternalSchema,
  addressCreateTemplateMessageRequestSchema,
  type AddressCreateTemplateMessageRequest,
} from "./address-create-template-message-request.js";
import {
  attachmentAhaSendApiV2MessagesApiSchema,
  type AttachmentAhaSendApiV2MessagesApi,
} from "./attachment-aha-send-api-v2-messages-api.js";
import {
  messageScheduleVariantUffyfmSchema,
  type MessageScheduleVariantUffyfm,
} from "./message-schedule-variant-uffyfm.js";
import { recipientInternalSchema, recipientSchema, type Recipient } from "./recipient.js";
import {
  retentionVariantAmmcmxInternalSchema,
  retentionVariantAmmcmxSchema,
  type RetentionVariantAmmcmx,
} from "./retention-variant-ammcmx.js";
import { sandboxResultSchema, type SandboxResult } from "./sandbox-result.js";
import { trackingVariantUjpctqSchema, type TrackingVariantUjpctq } from "./tracking-variant-ujpctq.js";

export type CreateTemplateMessageRequest = {
  /** The ID of one of this account's transactional templates. List Templates returns the IDs. */
  templateId: string;
  /**
   * The sender. Leave it out to send from the template's default sender. A `from` given here is
   * used even when the template has a default sender, and it must have an `email`.
   */
  from?: AddressCreateTemplateMessageRequest;
  /**
   * Each recipient gets a separate message. This does not set the To header to more than one
   * address.
   *
   * A recipient's `substitutions` hold its values for the template's variables. They are the only
   * place for these values. To fill a `list` variable, send an array; the template's `variables`
   * show the fields each element needs.
   */
  recipients: Recipient[];
  /**
   * If provided, the reply-to header in headers must not be provided. When the request has neither,
   * the template's reply-to is used.
   */
  replyTo?: AddressCreateTemplateMessageRequestVariantBtwdpm;
  /**
   * Email subject line. When it is left out, empty or only spaces, the template's published subject
   * is used.
   *
   * A `{{ variable }}` in the subject, yours or the template's, resolves for every recipient from
   * that recipient's `substitutions` and the reserved variables, whatever else the subject contains
   * -- an emoji or an accented character included. A variable with no value becomes empty.
   *
   * Pad the braces with ordinary spaces: a variable written with non-ASCII whitespace inside them
   * is not reliably recognised.
   *
   * On a subject that carries a `{{ variable }}` and an emoji or an accented character, template
   * syntax other than a variable -- `{% ... %}`, `{# ... #}` or an unclosed brace -- is rejected. A
   * substitution value is rejected for any of `{{`, `{%` or `{#`, a `{{ ... }}` included, and so is
   * a subject whose values combine into one of them.
   */
  subject?: string;
  /**
   * File attachments. For an inline image, set the attachment's `content_id` to a value wrapped in
   * angle brackets (e.g. `<image1@example.com>`). The template's HTML can then show it with `cid:`
   * (e.g. `<img src="cid:image1@example.com">`).
   */
  attachments?: AttachmentAhaSendApiV2MessagesApi[];
  /**
   * Custom email headers. Each name must be visible ASCII with no space and no colon. reply-to
   * header cannot be provided if reply_to is provided, message-id will be ignored and automatically
   * generated.
   *
   * A `{{ variable }}` in a value resolves from the recipient's `substitutions` and the reserved
   * variables. On a template whose design uses `unsubscribe_url`, a `List-Unsubscribe` or
   * `List-Unsubscribe-Post` header given here is dropped.
   */
  headers?: Record<string, string>;
  /** Tags for categorizing messages */
  tags?: string[];
  /** If true, the message will be sent to the sandbox environment @default false */
  sandbox?: boolean;
  /** The result of the sandbox send */
  sandboxResult?: SandboxResult;
  /** Tracking settings for the message, overrides default account settings */
  tracking?: TrackingVariantUjpctq | null;
  /** Retention settings for the message, overrides default account settings */
  retention?: RetentionVariantAmmcmx | null;
  /** Schedule for message delivery */
  schedule?: MessageScheduleVariantUffyfm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createTemplateMessageRequestProperties: s.Shape<CreateTemplateMessageRequest> = {
  templateId: s.string(),
  from: s.optional(s.lazy(() => addressCreateTemplateMessageRequestInternalSchema)),
  recipients: s.array(s.lazy(() => recipientInternalSchema)),
  replyTo: s.optional(s.lazy(() => addressCreateTemplateMessageRequestVariantBtwdpmInternalSchema)),
  subject: s.optional(s.string()),
  attachments: s.optional(s.array(s.lazy(() => attachmentAhaSendApiV2MessagesApiSchema))),
  headers: s.optional(s.record(s.string(), s.string())),
  tags: s.optional(s.array(s.string())),
  sandbox: s.defaulted(s.boolean(), false),
  sandboxResult: s.optional(s.lazy(() => sandboxResultSchema)),
  tracking: s.optionalNullable(s.lazy(() => trackingVariantUjpctqSchema)),
  retention: s.optionalNullable(s.lazy(() => retentionVariantAmmcmxInternalSchema)),
  schedule: s.optional(s.lazy(() => messageScheduleVariantUffyfmSchema)),
  _keysMap: {
    templateId: "template_id",
    replyTo: "reply_to",
    sandboxResult: "sandbox_result",
  },
};

export const createTemplateMessageRequestInternalSchema: Schema<CreateTemplateMessageRequest> =
  s.object<CreateTemplateMessageRequest>(createTemplateMessageRequestProperties, {
    additionalProperties: s.json(),
  });

export const createTemplateMessageRequestSchema: Schema<CreateTemplateMessageRequest> = s.lazySchema(() =>
  s.object<CreateTemplateMessageRequest>(
    {
      ...createTemplateMessageRequestProperties,
      from: s.optional(s.lazy(() => addressCreateTemplateMessageRequestSchema)),
      recipients: s.array(s.lazy(() => recipientSchema)).check(s.minLength(1), s.maxLength(100)),
      replyTo: s.optional(s.lazy(() => addressCreateTemplateMessageRequestVariantBtwdpmSchema)),
      retention: s.optionalNullable(s.lazy(() => retentionVariantAmmcmxSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
