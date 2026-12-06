import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageContentPart = {
  /** MIME content type (e.g., "text/plain", "text/html") */
  contentType: string;
  /** The actual content for this part */
  content: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageContentPartSchema: Schema<MessageContentPart> = s.object<MessageContentPart>(
  {
    contentType: s.string(),
    content: s.string(),
    _keysMap: {
      contentType: "content_type",
    },
  },
  { additionalProperties: s.json() },
);
