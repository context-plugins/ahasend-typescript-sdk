import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressVariantNldmvkInternalSchema,
  addressVariantNldmvkSchema,
  type AddressVariantNldmvk,
} from "./address-variant-nldmvk.js";
import { addressInternalSchema, addressSchema, type Address } from "./address.js";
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

export type CreateMessageRequest = {
  from: Address;
  /**
   * This does not set the To header to multiple addresses, it sends a separate message for each
   * recipient
   */
  recipients: Recipient[];
  /** If provided, the reply-to header in headers array must not be provided */
  replyTo?: AddressVariantNldmvk;
  /**
   * Email subject line.
   *
   * A `{{ variable }}` in a subject resolves, whatever else the subject contains -- an emoji or an
   * accented character included -- for every recipient whose message carries substitutions, the
   * request's own `substitutions` or that recipient's. A recipient with neither is sent nothing to
   * render, so their subject arrives exactly as written, braces and all.
   *
   * Pad the braces with ordinary spaces: a variable written with non-ASCII whitespace inside them
   * is not reliably recognised.
   *
   * On a subject that is being resolved and carries an emoji or an accented character, template
   * syntax other than a variable -- `{% ... %}`, `{# ... #}` or an unclosed brace -- is rejected. A
   * substitution value is rejected for any of `{{`, `{%` or `{#`, a `{{ ... }}` included, and so is
   * a subject whose values combine into one of them.
   */
  subject: string;
  /** Plain text content. Required if html_content is empty */
  textContent?: string;
  /** HTML content. Required if text_content is empty */
  htmlContent?: string;
  /** AMP HTML content */
  ampContent?: string;
  /**
   * File attachments. For inline images, set the attachment's `content_id` to a value wrapped in
   * angle brackets (e.g. `<image1@example.com>`) and reference it from `html_content` with `cid:`
   * (e.g. `<img src="cid:image1@example.com">`).
   */
  attachments?: AttachmentAhaSendApiV2MessagesApi[];
  /**
   * Custom email headers. Each name must be visible ASCII with no space and no colon. reply-to
   * header cannot be provided if reply_to is provided, message-id will be ignored and automatically
   * generated
   */
  headers?: Record<string, string>;
  /**
   * Global substitutions, recipient substitutions override global. In the HTML and AMP bodies,
   * values are HTML-escaped; write `{{ name|safe }}` to insert a value as HTML. The subject, the
   * headers and the text body get values as they are.
   */
  substitutions?: Record<string, unknown>;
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

const createMessageRequestProperties: s.Shape<CreateMessageRequest> = {
  from: addressInternalSchema,
  recipients: s.array(s.lazy(() => recipientInternalSchema)),
  replyTo: s.optional(s.lazy(() => addressVariantNldmvkInternalSchema)),
  subject: s.string(),
  textContent: s.optional(s.string()),
  htmlContent: s.optional(s.string()),
  ampContent: s.optional(s.string()),
  attachments: s.optional(s.array(s.lazy(() => attachmentAhaSendApiV2MessagesApiSchema))),
  headers: s.optional(s.record(s.string(), s.string())),
  substitutions: s.optional(s.record(s.string(), s.unknown())),
  tags: s.optional(s.array(s.string())),
  sandbox: s.defaulted(s.boolean(), false),
  sandboxResult: s.optional(s.lazy(() => sandboxResultSchema)),
  tracking: s.optionalNullable(s.lazy(() => trackingVariantUjpctqSchema)),
  retention: s.optionalNullable(s.lazy(() => retentionVariantAmmcmxInternalSchema)),
  schedule: s.optional(s.lazy(() => messageScheduleVariantUffyfmSchema)),
  _keysMap: {
    replyTo: "reply_to",
    textContent: "text_content",
    htmlContent: "html_content",
    ampContent: "amp_content",
    sandboxResult: "sandbox_result",
  },
};

export const createMessageRequestInternalSchema: Schema<CreateMessageRequest> =
  s.object<CreateMessageRequest>(createMessageRequestProperties, { additionalProperties: s.json() });

export const createMessageRequestSchema: Schema<CreateMessageRequest> = s.lazySchema(() =>
  s.object<CreateMessageRequest>(
    {
      ...createMessageRequestProperties,
      from: addressSchema,
      recipients: s.array(s.lazy(() => recipientSchema)).check(s.minLength(1), s.maxLength(100)),
      replyTo: s.optional(s.lazy(() => addressVariantNldmvkSchema)),
      retention: s.optionalNullable(s.lazy(() => retentionVariantAmmcmxSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
