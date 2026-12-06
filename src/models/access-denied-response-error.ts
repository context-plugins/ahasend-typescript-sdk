import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessDeniedResponseError = {
  /** The reason your request failed. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessDeniedResponseErrorSchema: Schema<AccessDeniedResponseError> =
  s.object<AccessDeniedResponseError>(
    {
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
