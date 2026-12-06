import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * Human-readable API error. The server currently sends no stable machine error code. In particular,
 * clients must not parse `message` to distinguish IP-allow-list, scope, ownership, plan,
 * self-lockout, suppression-duplicate, or other errors that share an HTTP status.
 */
export type ErrorResponse = {
  /** Error description */
  message: string;
};

export const errorResponseSchema: Schema<ErrorResponse> = s.object<ErrorResponse>({
  message: s.string(),
});
