import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryTimeDeliveryTimeStatisticsSchema,
  type DeliveryTimeDeliveryTimeStatistics,
} from "./delivery-time-delivery-time-statistics.js";

export type DeliveryTimeStatistics = {
  /** Start time of the statistics bucket */
  fromTimestamp: Date;
  /** End time of the statistics bucket */
  toTimestamp: Date;
  /** Average delivery time in seconds */
  avgDeliveryTime: number;
  /** Number of messages */
  deliveredCount: number;
  deliveryTimes: DeliveryTimeDeliveryTimeStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryTimeStatisticsSchema: Schema<DeliveryTimeStatistics> = s.object<DeliveryTimeStatistics>(
  {
    fromTimestamp: s.dateTime(),
    toTimestamp: s.dateTime(),
    avgDeliveryTime: s.float64(),
    deliveredCount: s.int(),
    deliveryTimes: s.array(s.lazy(() => deliveryTimeDeliveryTimeStatisticsSchema)),
    _keysMap: {
      fromTimestamp: "from_timestamp",
      toTimestamp: "to_timestamp",
      avgDeliveryTime: "avg_delivery_time",
      deliveredCount: "delivered_count",
      deliveryTimes: "delivery_times",
    },
  },
  { additionalProperties: s.json() },
);
