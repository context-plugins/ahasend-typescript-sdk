import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Human-readable API error. The server currently sends no stable machine error code. In particular,
 * clients must not parse `message` to distinguish IP-allow-list, scope, ownership, plan,
 * self-lockout, suppression-duplicate, or other errors that share an HTTP status.
 */
export type ErrorResponseError = {
  /** Error description */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResponseErrorSchema: Schema<ErrorResponseError> = s.object<ErrorResponseError>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
