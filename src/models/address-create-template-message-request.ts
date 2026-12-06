import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The sender. Leave it out to send from the template's default sender. A `from` given here is used
 * even when the template has a default sender, and it must have an `email`.
 */
export type AddressCreateTemplateMessageRequest = {
  /**
   * The email address. A `from` address must be on a domain defined in your account with valid DNS
   * records.
   */
  email: string;
  /**
   * The display name shown with the address. It can hold any Unicode text; the API encodes it for
   * the header. On a send with substitutions or a template, a name with non-ASCII text can use `{{
   * name }}` references only; other template syntax in it is refused.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const addressCreateTemplateMessageRequestProperties: s.Shape<AddressCreateTemplateMessageRequest> = {
  email: s.string(),
  name: s.optional(s.string()),
};

export const addressCreateTemplateMessageRequestInternalSchema: Schema<AddressCreateTemplateMessageRequest> =
  s.object<AddressCreateTemplateMessageRequest>(addressCreateTemplateMessageRequestProperties, {
    additionalProperties: s.json(),
  });

export const addressCreateTemplateMessageRequestSchema: Schema<AddressCreateTemplateMessageRequest> =
  s.lazySchema(() =>
    s.object<AddressCreateTemplateMessageRequest>(
      {
        ...addressCreateTemplateMessageRequestProperties,
        email: s.string().check(s.email()),
      },
      { additionalProperties: s.json() },
    ),
  );
