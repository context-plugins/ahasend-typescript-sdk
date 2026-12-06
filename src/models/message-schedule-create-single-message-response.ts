import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Provided if the request contained a schedule */
export type MessageScheduleCreateSingleMessageResponse = {
  /**
   * The time to make the first attempt for delivering the message. Must be RFC3339 format, in the
   * future, and within 7 days of the request.
   */
  firstAttempt?: Date;
  /**
   * Expire and drop the message if not delivered by this time. Must be RFC3339 format, in the
   * future, and within 8 days of the request.
   */
  expires?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageScheduleCreateSingleMessageResponseSchema: Schema<MessageScheduleCreateSingleMessageResponse> =
  s.object<MessageScheduleCreateSingleMessageResponse>(
    {
      firstAttempt: s.optional(s.dateTime()),
      expires: s.optional(s.dateTime()),
      _keysMap: {
        firstAttempt: "first_attempt",
      },
    },
    { additionalProperties: s.json() },
  );
