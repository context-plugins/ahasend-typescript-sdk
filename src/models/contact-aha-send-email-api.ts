import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactAhaSendEmailApi = {
  email: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAhaSendEmailApiSchema: Schema<ContactAhaSendEmailApi> = s.object<ContactAhaSendEmailApi>(
  {
    email: s.string(),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
