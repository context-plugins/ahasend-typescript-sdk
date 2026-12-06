import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bounceStatisticsSchema, type BounceStatistics } from "./bounce-statistics.js";

export type BounceStatisticsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of bounce statistics */
  data: BounceStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bounceStatisticsResponseSchema: Schema<BounceStatisticsResponse> =
  s.object<BounceStatisticsResponse>(
    {
      object: s.defaulted(s.literal("list"), "list"),
      data: s.array(s.lazy(() => bounceStatisticsSchema)),
    },
    { additionalProperties: s.json() },
  );
