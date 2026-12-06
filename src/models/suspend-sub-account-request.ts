import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuspendSubAccountRequest = {
  /**
   * Reason for the pause. When this call starts the pause, the dashboard of the sub account shows
   * it as a note.
   */
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const suspendSubAccountRequestProperties: s.Shape<SuspendSubAccountRequest> = {
  reason: s.string(),
};

export const suspendSubAccountRequestInternalSchema: Schema<SuspendSubAccountRequest> =
  s.object<SuspendSubAccountRequest>(suspendSubAccountRequestProperties, { additionalProperties: s.json() });

export const suspendSubAccountRequestSchema: Schema<SuspendSubAccountRequest> = s.lazySchema(() =>
  s.object<SuspendSubAccountRequest>(
    {
      ...suspendSubAccountRequestProperties,
      reason: s.string().check(s.minLength(1), s.maxLength(500)),
    },
    { additionalProperties: s.json() },
  ),
);
