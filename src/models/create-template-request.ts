import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  templateAddressInputInternalSchema,
  templateAddressInputSchema,
  type TemplateAddressInput,
} from "./template-address-input.js";
import {
  templateContentInputInternalSchema,
  templateContentInputSchema,
  type TemplateContentInput,
} from "./template-content-input.js";
import {
  templateEditorCreateTemplateRequestSchema,
  type TemplateEditorCreateTemplateRequest,
} from "./template-editor-create-template-request.js";

/**
 * A new transactional template. Its fields go to its draft, as a dashboard save does; `publish:
 * true` publishes the draft in the same request, so sends use it.
 */
export type CreateTemplateRequest = {
  /** Template name. Spaces around it are dropped. */
  name: string;
  /**
   * Required when `content` holds neither `mjml` nor `html`. `content.mjml` means `advanced` and
   * `content.html` means `html`; an `editor` that disagrees with the content is refused.
   */
  editor?: TemplateEditorCreateTemplateRequest;
  /** The subject. Line breaks become spaces and spaces around it are dropped. */
  subject?: string | null;
  /** The preview text. Line breaks become spaces and spaces around it are dropped. */
  preheader?: string | null;
  /**
   * The default sender. `email` must be on a domain of this account with valid DNS records that is
   * not paused.
   */
  from?: TemplateAddressInput | null;
  /** The default reply-to address. It needs a `from`, and its `name` must be empty. */
  replyTo?: TemplateAddressInput | null;
  /**
   * The content of a template write. It holds at most one of `mjml` and `html`, and at least one of
   * `mjml`, `html` and `text`. The `content` of an `advanced` or `html` draft, or of the Template
   * when it has no draft, can be sent back as it is: an `mjml` or `html` equal to the current one
   * is held to the size limit but not compiled again or held to the HTML checks, and keeps the
   * stored HTML. While a draft exists, the Template's `content` is the published copy's, and
   * sending it back replaces the draft's design. Leave `content` out of a write that does not
   * change it. For a `simple` template, send back only `text`: its `html` can be changed only in
   * the dashboard.
   *
   * The text follows these rules:
   * - Beside a new `mjml` or `html`, a missing `text` keeps the draft's text when it is custom, and
   *   that text must still render, as a sent text must; otherwise, and on a create, it makes the
   *   text from the new HTML. A null `text` makes the text from the new HTML, and so does a `text`
   *   equal to a text made from an earlier HTML: the draft's made text, or the published copy's
   *   made text when the draft does not hold that text as custom. A read `content` can so be sent
   *   back with a changed design. Any other `text` is stored as made when it equals the text made
   *   from the new HTML, and as custom otherwise. To keep a made text beside a new design, send the
   *   design first and the text in a second request.
   * - Otherwise a `text` equal to the draft's custom text keeps it; one equal to the text made from
   *   the draft's HTML is stored as made; any other is stored as custom. A null `text` makes the
   *   text again from the draft's HTML, and is refused when there is no HTML.
   *
   * Line ends written as CRLF are stored as LF, and a blank text is refused. `mjml`, `html` and a
   * custom `text` each have a size limit.
   */
  content?: TemplateContentInput;
  /** Publish the draft once it is written. @default false */
  publish?: boolean;
};

const createTemplateRequestProperties: s.Shape<CreateTemplateRequest> = {
  name: s.string(),
  editor: s.optional(s.lazy(() => templateEditorCreateTemplateRequestSchema)),
  subject: s.optionalNullable(s.string()),
  preheader: s.optionalNullable(s.string()),
  from: s.optionalNullable(s.lazy(() => templateAddressInputInternalSchema)),
  replyTo: s.optionalNullable(s.lazy(() => templateAddressInputInternalSchema)),
  content: s.optional(s.lazy(() => templateContentInputInternalSchema)),
  publish: s.defaulted(s.boolean(), false),
  _keysMap: {
    replyTo: "reply_to",
  },
};

export const createTemplateRequestInternalSchema: Schema<CreateTemplateRequest> =
  s.object<CreateTemplateRequest>(createTemplateRequestProperties);

export const createTemplateRequestSchema: Schema<CreateTemplateRequest> = s.lazySchema(() =>
  s.object<CreateTemplateRequest>({
    ...createTemplateRequestProperties,
    name: s.string().check(s.minLength(1), s.maxLength(255)),
    subject: s.optionalNullable(s.string().check(s.maxLength(998))),
    preheader: s.optionalNullable(s.string().check(s.maxLength(500))),
    from: s.optionalNullable(s.lazy(() => templateAddressInputSchema)),
    replyTo: s.optionalNullable(s.lazy(() => templateAddressInputSchema)),
    content: s.optional(s.lazy(() => templateContentInputSchema)),
  }),
);
