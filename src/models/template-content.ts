import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A template's content. A key that does not apply to the template's editor is left out, and so are
 * `mjml`, `html` and `text` when they are empty.
 */
export type TemplateContent = {
  /** The MJML source. Only for `advanced` templates. */
  mjml?: string;
  /** The HTML of an `html` template, or the HTML made from the design of a `simple` template. */
  html?: string;
  /** The plain text version of the email. */
  text?: string;
  /**
   * Whether the text was written rather than made from the HTML. A text made from the HTML is made
   * again whenever the design changes.
   */
  textIsCustom: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateContentSchema: Schema<TemplateContent> = s.object<TemplateContent>(
  {
    mjml: s.optional(s.string()),
    html: s.optional(s.string()),
    text: s.optional(s.string()),
    textIsCustom: s.boolean(),
    _keysMap: {
      textIsCustom: "text_is_custom",
    },
  },
  { additionalProperties: s.json() },
);
