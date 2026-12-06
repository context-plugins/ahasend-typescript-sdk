import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Tracking settings for the message, overrides default account settings */
export type TrackingVariantUjpctq = {
  /** Whether to track opens */
  open?: boolean | null;
  /** Whether to track clicks */
  click?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackingVariantUjpctqSchema: Schema<TrackingVariantUjpctq> = s.object<TrackingVariantUjpctq>(
  {
    open: s.optionalNullable(s.boolean()),
    click: s.optionalNullable(s.boolean()),
  },
  { additionalProperties: s.json() },
);
