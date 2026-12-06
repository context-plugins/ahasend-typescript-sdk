import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageAttachment = {
  /** Original filename of the attachment */
  filename: string;
  /** Base64 encoded attachment content */
  content: string;
  /** MIME content type of the attachment */
  contentType: string;
  /** Content-ID for inline attachments */
  contentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageAttachmentSchema: Schema<MessageAttachment> = s.object<MessageAttachment>(
  {
    filename: s.string(),
    content: s.string(),
    contentType: s.string(),
    contentId: s.string(),
    _keysMap: {
      contentType: "content_type",
      contentId: "content_id",
    },
  },
  { additionalProperties: s.json() },
);
