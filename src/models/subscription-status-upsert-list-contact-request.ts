import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Null and omission are one case and name no status. `complained` is the mailbox provider's verdict
 * rather than the caller's and is rejected with 400.
 */
export const SubscriptionStatusUpsertListContactRequest = {
  Confirmed: "confirmed",
  Unconfirmed: "unconfirmed",
  Unsubscribed: "unsubscribed",
} as const;
export type SubscriptionStatusUpsertListContactRequest =
  | (typeof SubscriptionStatusUpsertListContactRequest)[keyof typeof SubscriptionStatusUpsertListContactRequest]
  | (string & {});

export const subscriptionStatusUpsertListContactRequestSchema: EnumSchema<SubscriptionStatusUpsertListContactRequest> =
  s.enumOf<SubscriptionStatusUpsertListContactRequest>(SubscriptionStatusUpsertListContactRequest);
