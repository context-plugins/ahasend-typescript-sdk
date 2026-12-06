import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SubscriptionStatusVariantIvzoyb = {
  Unconfirmed: "unconfirmed",
  Confirmed: "confirmed",
  Unsubscribed: "unsubscribed",
  Complained: "complained",
} as const;
export type SubscriptionStatusVariantIvzoyb =
  | (typeof SubscriptionStatusVariantIvzoyb)[keyof typeof SubscriptionStatusVariantIvzoyb]
  | (string & {});

export const subscriptionStatusVariantIvzoybSchema: EnumSchema<SubscriptionStatusVariantIvzoyb> =
  s.enumOf<SubscriptionStatusVariantIvzoyb>(SubscriptionStatusVariantIvzoyb);
