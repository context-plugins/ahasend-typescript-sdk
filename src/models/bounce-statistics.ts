import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bounceSchema, type Bounce } from "./bounce.js";

export type BounceStatistics = {
  /** Start time of the statistics bucket */
  fromTimestamp: Date;
  /** End time of the statistics bucket */
  toTimestamp: Date;
  /** Bounce count per bounce classification */
  bounces: Bounce[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bounceStatisticsSchema: Schema<BounceStatistics> = s.object<BounceStatistics>(
  {
    fromTimestamp: s.dateTime(),
    toTimestamp: s.dateTime(),
    bounces: s.array(s.lazy(() => bounceSchema)),
    _keysMap: {
      fromTimestamp: "from_timestamp",
      toTimestamp: "to_timestamp",
    },
  },
  { additionalProperties: s.json() },
);
