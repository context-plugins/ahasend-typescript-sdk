import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryEventSchema, type DeliveryEvent } from "./delivery-event.js";
import { directionSchema, type Direction } from "./direction.js";
import {
  messageContentParsedMessageSchema,
  type MessageContentParsedMessage,
} from "./message-content-parsed-message.js";

export type Message = {
  /** Object type identifier @default "message" */
  object?: "message";
  /** When the message was created */
  createdAt: Date;
  /** When the message was last updated */
  updatedAt: Date;
  /** When the message was sent */
  sentAt: Date | null;
  /** When the message was delivered */
  deliveredAt: Date | null;
  /** When the message data will be purged */
  retainUntil: Date;
  /** Message direction */
  direction: Direction;
  /** Whether this is a bounce notification */
  isBounceNotification: boolean;
  /** Classification of bounce if applicable */
  bounceClassification: string;
  /** List of delivery attempts for this message */
  deliveryAttempts: DeliveryEvent[];
  /** Message-ID header value */
  messageId: string;
  /** API-generated message ID */
  id: string | null;
  /** Message subject */
  subject: string;
  /** Tags associated with the message */
  tags: string[];
  /** Sender email address */
  sender: string;
  /** Recipient email address */
  recipient: string;
  /** Current message status */
  status: string;
  /** Number of delivery attempts */
  numAttempts: number;
  /** Number of clicks tracked for this message */
  clickCount: number;
  /** Number of opens tracked for this message */
  openCount: number;
  /** ID of the original message (for bounce messages) */
  referenceMessageId: number | null;
  /** Domain ID this message was sent from */
  domainId: string;
  /** Account ID this message belongs to */
  accountId: string;
  /**
   * The transactional template the message was sent from with [Create Template
   * Message](https://ahasend.com/docs/api-reference/messages/create-template-message). Null for any
   * other message, including SMTP mail, dashboard test sends and messages sent before this field
   * was added. The template may have been deleted since.
   */
  templateId: string | null;
  /** Original raw email content in RFC822 format. Omitted when message content is unavailable. */
  content?: string;
  /** Parsed message content. Omitted when message content is unavailable. */
  contentParsed?: MessageContentParsedMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messageProperties: s.Shape<Message> = {
  object: s.defaulted(s.literal("message"), "message"),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  sentAt: s.nullable(s.dateTime()),
  deliveredAt: s.nullable(s.dateTime()),
  retainUntil: s.dateTime(),
  direction: directionSchema,
  isBounceNotification: s.boolean(),
  bounceClassification: s.string(),
  deliveryAttempts: s.array(s.lazy(() => deliveryEventSchema)),
  messageId: s.string(),
  id: s.nullable(s.string()),
  subject: s.string(),
  tags: s.array(s.string()),
  sender: s.string(),
  recipient: s.string(),
  status: s.string(),
  numAttempts: s.int(),
  clickCount: s.int(),
  openCount: s.int(),
  referenceMessageId: s.nullable(s.int()),
  domainId: s.string(),
  accountId: s.string(),
  templateId: s.nullable(s.string()),
  content: s.optional(s.string()),
  contentParsed: s.optional(s.lazy(() => messageContentParsedMessageSchema)),
  _keysMap: {
    createdAt: "created_at",
    updatedAt: "updated_at",
    sentAt: "sent_at",
    deliveredAt: "delivered_at",
    retainUntil: "retain_until",
    isBounceNotification: "is_bounce_notification",
    bounceClassification: "bounce_classification",
    deliveryAttempts: "delivery_attempts",
    messageId: "message_id",
    numAttempts: "num_attempts",
    clickCount: "click_count",
    openCount: "open_count",
    referenceMessageId: "reference_message_id",
    domainId: "domain_id",
    accountId: "account_id",
    templateId: "template_id",
    contentParsed: "content_parsed",
  },
};

export const messageInternalSchema: Schema<Message> = s.object<Message>(messageProperties, {
  additionalProperties: s.json(),
});

export const messageSchema: Schema<Message> = s.lazySchema(() =>
  s.object<Message>(
    {
      ...messageProperties,
      sender: s.string().check(s.email()),
      recipient: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
