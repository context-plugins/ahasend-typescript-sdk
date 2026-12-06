import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Per-list consent, independent of the contact's account-wide `unsubscribed` flag. `complained` is
 * the mailbox provider's verdict and is never writable.
 */
export const SubscriptionStatus = {
  Unconfirmed: "unconfirmed",
  Confirmed: "confirmed",
  Unsubscribed: "unsubscribed",
  Complained: "complained",
} as const;
export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus] | (string & {});

export const subscriptionStatusSchema: EnumSchema<SubscriptionStatus> =
  s.enumOf<SubscriptionStatus>(SubscriptionStatus);
