import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeliveryEvent = {
  /** Timestamp of the delivery event */
  time: Date;
  /** Log message for the delivery event */
  log: string;
  /** Status of the delivery event */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryEventSchema: Schema<DeliveryEvent> = s.object<DeliveryEvent>(
  {
    time: s.dateTime(),
    log: s.string(),
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
