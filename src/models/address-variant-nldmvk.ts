import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** If provided, the reply-to header in headers array must not be provided */
export type AddressVariantNldmvk = {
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

const addressVariantNldmvkProperties: s.Shape<AddressVariantNldmvk> = {
  email: s.string(),
  name: s.optional(s.string()),
};

export const addressVariantNldmvkInternalSchema: Schema<AddressVariantNldmvk> =
  s.object<AddressVariantNldmvk>(addressVariantNldmvkProperties, { additionalProperties: s.json() });

export const addressVariantNldmvkSchema: Schema<AddressVariantNldmvk> = s.lazySchema(() =>
  s.object<AddressVariantNldmvk>(
    {
      ...addressVariantNldmvkProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
