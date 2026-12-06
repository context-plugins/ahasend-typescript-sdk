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
import {
  retentionVariantAmmcmxInternalSchema,
  retentionVariantAmmcmxSchema,
  type RetentionVariantAmmcmx,
} from "./retention-variant-ammcmx.js";
import { sandboxResultSchema, type SandboxResult } from "./sandbox-result.js";
import { trackingVariantUjpctqSchema, type TrackingVariantUjpctq } from "./tracking-variant-ujpctq.js";

export type CreateConversationMessageRequest = {
  from: Address;
  /**
   * This parameter can set the `To` header to multiple addresses. The combined to, cc, and bcc
   * recipient count must not exceed 50.
   */
  to: Address[];
  /**
   * This parameter can set the `CC` header to multiple addresses. Do not include `cc` in the
   * headers array. The combined to, cc, and bcc recipient count must not exceed 50.
   */
  cc?: Address[];
  /**
   * Addresses that get a copy of the message without appearing in any of its headers. The combined
   * to, cc, and bcc recipient count must not exceed 50.
   */
  bcc?: Address[];
  /** If provided, the reply-to header in headers array must not be provided */
  replyTo?: AddressVariantNldmvk;
  /** Email subject line */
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
   * Custom email headers. Each name must be visible ASCII with no space and no colon. `cc` and
   * `reply-to` headers cannot be provided if `reply_to` or `cc` parameters are provided, message-id
   * will be ignored and automatically generated. A `to` header is ignored; the `to` parameter sets
   * the To header.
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

const createConversationMessageRequestProperties: s.Shape<CreateConversationMessageRequest> = {
  from: addressInternalSchema,
  to: s.array(s.lazy(() => addressInternalSchema)),
  cc: s.optional(s.array(s.lazy(() => addressInternalSchema))),
  bcc: s.optional(s.array(s.lazy(() => addressInternalSchema))),
  replyTo: s.optional(s.lazy(() => addressVariantNldmvkInternalSchema)),
  subject: s.string(),
  textContent: s.optional(s.string()),
  htmlContent: s.optional(s.string()),
  ampContent: s.optional(s.string()),
  attachments: s.optional(s.array(s.lazy(() => attachmentAhaSendApiV2MessagesApiSchema))),
  headers: s.optional(s.record(s.string(), s.string())),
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

export const createConversationMessageRequestInternalSchema: Schema<CreateConversationMessageRequest> =
  s.object<CreateConversationMessageRequest>(createConversationMessageRequestProperties, {
    additionalProperties: s.json(),
  });

export const createConversationMessageRequestSchema: Schema<CreateConversationMessageRequest> = s.lazySchema(
  () =>
    s.object<CreateConversationMessageRequest>(
      {
        ...createConversationMessageRequestProperties,
        from: addressSchema,
        to: s.array(s.lazy(() => addressSchema)).check(s.minLength(1), s.maxLength(50)),
        cc: s.optional(s.array(s.lazy(() => addressSchema)).check(s.minLength(1), s.maxLength(50))),
        bcc: s.optional(s.array(s.lazy(() => addressSchema)).check(s.minLength(1), s.maxLength(50))),
        replyTo: s.optional(s.lazy(() => addressVariantNldmvkSchema)),
        retention: s.optionalNullable(s.lazy(() => retentionVariantAmmcmxSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
