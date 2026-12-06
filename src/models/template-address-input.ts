import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An address in a template write, in the shape a Template answers it. */
export type TemplateAddressInput = {
  /** The email address. */
  email: string;
  /** The display name. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const templateAddressInputProperties: s.Shape<TemplateAddressInput> = {
  email: s.string(),
  name: s.optional(s.string()),
};

export const templateAddressInputInternalSchema: Schema<TemplateAddressInput> =
  s.object<TemplateAddressInput>(templateAddressInputProperties, { additionalProperties: s.json() });

export const templateAddressInputSchema: Schema<TemplateAddressInput> = s.lazySchema(() =>
  s.object<TemplateAddressInput>(
    {
      ...templateAddressInputProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
