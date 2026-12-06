import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BadRequestResponse = {
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const badRequestResponseSchema: Schema<BadRequestResponse> = s.object<BadRequestResponse>(
  {
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
