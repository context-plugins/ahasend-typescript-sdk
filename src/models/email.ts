import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactAhaSendEmailApiSchema, type ContactAhaSendEmailApi } from "./contact-aha-send-email-api.js";
import { contentSchema, type Content } from "./content.js";

export type Email = {
  from: ContactAhaSendEmailApi;
  /** Specifies the list of recipients to which message will be sent. */
  recipients: ContactAhaSendEmailApi[];
  content: Content;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailSchema: Schema<Email> = s.object<Email>(
  {
    from: contactAhaSendEmailApiSchema,
    recipients: s.array(s.lazy(() => contactAhaSendEmailApiSchema)),
    content: contentSchema,
  },
  { additionalProperties: s.json() },
);
