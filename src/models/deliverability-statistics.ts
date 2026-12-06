import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeliverabilityStatistics = {
  /** Start time of the statistics bucket */
  fromTimestamp: Date;
  /** End time of the statistics bucket */
  toTimestamp: Date;
  /** Number of messages accepted for delivery */
  receptionCount: number;
  /** Number of messages delivered */
  deliveredCount: number;
  /** Number of messages deferred */
  deferredCount: number;
  /** Number of messages bounced */
  bouncedCount: number;
  /** Number of messages failed */
  failedCount: number;
  /** Number of messages suppressed */
  suppressedCount: number;
  /** Number of messages opened at least once */
  openedCount: number;
  /** Number of messages that have at least one link in them clicked. */
  clickedCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverabilityStatisticsSchema: Schema<DeliverabilityStatistics> =
  s.object<DeliverabilityStatistics>(
    {
      fromTimestamp: s.dateTime(),
      toTimestamp: s.dateTime(),
      receptionCount: s.int(),
      deliveredCount: s.int(),
      deferredCount: s.int(),
      bouncedCount: s.int(),
      failedCount: s.int(),
      suppressedCount: s.int(),
      openedCount: s.int(),
      clickedCount: s.int(),
      _keysMap: {
        fromTimestamp: "from_timestamp",
        toTimestamp: "to_timestamp",
        receptionCount: "reception_count",
        deliveredCount: "delivered_count",
        deferredCount: "deferred_count",
        bouncedCount: "bounced_count",
        failedCount: "failed_count",
        suppressedCount: "suppressed_count",
        openedCount: "opened_count",
        clickedCount: "clicked_count",
      },
    },
    { additionalProperties: s.json() },
  );
