import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecipientCreateSingleMessageResponse = {
  /** Recipient email address */
  email: string;
  /**
   * Display name for the recipient. It can hold any Unicode text; the API encodes it for the
   * header. On a send with substitutions or a template, a name with non-ASCII text can use `{{ name
   * }}` references only; other template syntax in it is refused.
   */
  name: string;
  /**
   * Substitution data for the recipient. Used with jinja2 templating language for dynamic content.
   * In the HTML and AMP bodies, values are HTML-escaped; write `{{ name|safe }}` to insert a value
   * as HTML. The subject, the headers and the text body get values as they are. On a template send,
   * to fill a `list` variable, send an array; the template's `variables` show the fields each
   * element needs.
   */
  substitutions?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recipientCreateSingleMessageResponseProperties: s.Shape<RecipientCreateSingleMessageResponse> = {
  email: s.string(),
  name: s.string(),
  substitutions: s.optional(s.record(s.string(), s.unknown())),
};

export const recipientCreateSingleMessageResponseInternalSchema: Schema<RecipientCreateSingleMessageResponse> =
  s.object<RecipientCreateSingleMessageResponse>(recipientCreateSingleMessageResponseProperties, {
    additionalProperties: s.json(),
  });

export const recipientCreateSingleMessageResponseSchema: Schema<RecipientCreateSingleMessageResponse> =
  s.lazySchema(() =>
    s.object<RecipientCreateSingleMessageResponse>(
      {
        ...recipientCreateSingleMessageResponseProperties,
        email: s.string().check(s.email()),
      },
      { additionalProperties: s.json() },
    ),
  );
