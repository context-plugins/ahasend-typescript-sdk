import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

/** Who published a version. */
export type TemplatePublisher = {
  /**
   * `user` for a version published in the dashboard, `api_key` for one published through the API
   */
  type: Type;
  /**
   * The user's ID, as Get Account Members shows it, also for a user removed from the account since;
   * or the API key's ID.
   */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templatePublisherSchema: Schema<TemplatePublisher> = s.object<TemplatePublisher>(
  {
    type: typeSchema,
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
