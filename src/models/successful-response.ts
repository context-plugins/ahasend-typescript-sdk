import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessfulResponse = {
  /** Number of messages that were queued for sending. */
  successCount?: number;
  /** Number of messages that failed to be queued for sending. */
  failCount?: number;
  /** List of email addresses that the email was not sent to. */
  failedRecipients?: string[];
  errors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulResponseSchema: Schema<SuccessfulResponse> = s.object<SuccessfulResponse>(
  {
    successCount: s.optional(s.int()),
    failCount: s.optional(s.int()),
    failedRecipients: s.optional(s.array(s.string())),
    errors: s.optional(s.array(s.string())),
    _keysMap: {
      successCount: "success_count",
      failCount: "fail_count",
      failedRecipients: "failed_recipients",
    },
  },
  { additionalProperties: s.json() },
);
