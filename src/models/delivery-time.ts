import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeliveryTime = {
  /** The recipient domain */
  recipientDomain: string;
  /** The average time from reception to delivery in seconds */
  deliveryTime: number;
  /** Number of delivered messages included in the average */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryTimeSchema: Schema<DeliveryTime> = s.object<DeliveryTime>(
  {
    recipientDomain: s.string(),
    deliveryTime: s.float64(),
    count: s.int(),
    _keysMap: {
      recipientDomain: "recipient_domain",
      deliveryTime: "delivery_time",
    },
  },
  { additionalProperties: s.json() },
);
