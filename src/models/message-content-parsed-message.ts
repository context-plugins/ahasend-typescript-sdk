import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageAttachmentSchema, type MessageAttachment } from "./message-attachment.js";
import { messageContentPartSchema, type MessageContentPart } from "./message-content-part.js";

/** Parsed message content. Omitted when message content is unavailable. */
export type MessageContentParsedMessage = {
  /** Array of message content parts (text, HTML, etc.) */
  parts: MessageContentPart[];
  /** Array of message attachments */
  attachments: MessageAttachment[];
  /**
   * Email headers as key-value pairs (values are arrays to handle multiple headers with same name)
   */
  headers: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageContentParsedMessageSchema: Schema<MessageContentParsedMessage> =
  s.object<MessageContentParsedMessage>(
    {
      parts: s.array(s.lazy(() => messageContentPartSchema)),
      attachments: s.array(s.lazy(() => messageAttachmentSchema)),
      headers: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );
