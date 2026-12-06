import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingPeriod = {
  /** Billing period start */
  start: Date;
  /** Billing period end */
  end: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingPeriodSchema: Schema<BillingPeriod> = s.object<BillingPeriod>(
  {
    start: s.dateTime(),
    end: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
