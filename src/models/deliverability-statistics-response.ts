import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliverabilityStatisticsSchema,
  type DeliverabilityStatistics,
} from "./deliverability-statistics.js";

export type DeliverabilityStatisticsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of deliverability statistics */
  data: DeliverabilityStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverabilityStatisticsResponseSchema: Schema<DeliverabilityStatisticsResponse> =
  s.object<DeliverabilityStatisticsResponse>(
    {
      object: s.defaulted(s.literal("list"), "list"),
      data: s.array(s.lazy(() => deliverabilityStatisticsSchema)),
    },
    { additionalProperties: s.json() },
  );
