import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachmentAhaSendApiV2MessagesApi = {
  /**
   * If true, data must be encoded using base64. Otherwise, data will be interpreted as UTF-8
   *
   * @default false
   */
  base64?: boolean;
  /** Either plaintext or base64 encoded attachment data (depending on base64 field) */
  data: string;
  /** The MIME type of the attachment */
  contentType: string;
  /** The disposition of the attachment */
  contentDisposition?: string;
  /**
   * Content-ID that lets you reference this attachment as an inline image from your HTML.
   *
   * The value **must be wrapped in angle brackets**, matching the MIME `Content-ID` header format —
   * for example `"<image1@example.com>"`. Reference it from `html_content` **without** the
   * brackets, e.g. `<img src="cid:image1@example.com">`.
   *
   * If the angle brackets are omitted, the file is delivered as a regular (downloadable) attachment
   * instead of rendering inline.
   */
  contentId?: string;
  /** The filename of the attachment */
  fileName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentAhaSendApiV2MessagesApiSchema: Schema<AttachmentAhaSendApiV2MessagesApi> =
  s.object<AttachmentAhaSendApiV2MessagesApi>(
    {
      base64: s.defaulted(s.boolean(), false),
      data: s.string(),
      contentType: s.string(),
      contentDisposition: s.optional(s.string()),
      contentId: s.optional(s.string()),
      fileName: s.string(),
      _keysMap: {
        contentType: "content_type",
        contentDisposition: "content_disposition",
        contentId: "content_id",
        fileName: "file_name",
      },
    },
    { additionalProperties: s.json() },
  );
