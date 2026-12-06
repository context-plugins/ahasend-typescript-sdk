import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryTimeStatisticsSchema, type DeliveryTimeStatistics } from "./delivery-time-statistics.js";

export type DeliveryTimeStatisticsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of delivery time statistics */
  data: DeliveryTimeStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryTimeStatisticsResponseSchema: Schema<DeliveryTimeStatisticsResponse> =
  s.object<DeliveryTimeStatisticsResponse>(
    {
      object: s.defaulted(s.literal("list"), "list"),
      data: s.array(s.lazy(() => deliveryTimeStatisticsSchema)),
    },
    { additionalProperties: s.json() },
  );
