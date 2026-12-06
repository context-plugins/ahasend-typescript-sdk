import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Attachment = {
  /**
   * The attachment data. If the base64 field is true, this data must be encoded using base64.
   * Otherwise, it will be interpreted as UTF-8.
   */
  data: string;
  /**
   * If set to true, data needs to be encoded using base64. Otherwise data will be interpreted as
   * UTF-8.
   */
  base64?: boolean;
  contentType: string;
  /**
   * If specified, this attachment will be added as an inline attachment and a multipart/related
   * MIME container will be generated in the message to hold it and the textual content.
   */
  contentId?: string;
  fileName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentSchema: Schema<Attachment> = s.object<Attachment>(
  {
    data: s.string(),
    base64: s.optional(s.boolean()),
    contentType: s.string(),
    contentId: s.optional(s.string()),
    fileName: s.string(),
    _keysMap: {
      contentType: "content_type",
      contentId: "content_id",
      fileName: "file_name",
    },
  },
  { additionalProperties: s.json() },
);
