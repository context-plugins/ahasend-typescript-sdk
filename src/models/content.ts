import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";
import { contactAhaSendEmailApiSchema, type ContactAhaSendEmailApi } from "./contact-aha-send-email-api.js";

export type Content = {
  subject: string;
  /** Plaintext body of the email */
  textBody?: string;
  /** HTML body of the email */
  htmlBody?: string;
  attachments?: Attachment[];
  replyTo?: ContactAhaSendEmailApi;
  /** Specify arbitary headers. */
  headers?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentSchema: Schema<Content> = s.object<Content>(
  {
    subject: s.string(),
    textBody: s.optional(s.string()),
    htmlBody: s.optional(s.string()),
    attachments: s.optional(s.array(s.lazy(() => attachmentSchema))),
    replyTo: s.optional(s.lazy(() => contactAhaSendEmailApiSchema)),
    headers: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      textBody: "text_body",
      htmlBody: "html_body",
      replyTo: "reply_to",
    },
  },
  { additionalProperties: s.json() },
);
