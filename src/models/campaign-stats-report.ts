import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The campaign's stored report, which is recounted from its recipients from time to time. */
export type CampaignStatsReport = {
  /** When the report was counted */
  computedAt: Date;
  /** The recipients the report counted, the base of `bounce_rate` and `deferral_rate` */
  recipients: number;
  /** Contacts who opened, each once, without bots */
  openers: number;
  /** Contacts who clicked, each once, without bots */
  clickers: number;
  /** Recipients that bounced or failed */
  bounces: number;
  /** Recipients whose delivery was deferred */
  deferrals: number;
  /**
   * Recipients by status, under the names the dashboard's report shows, such as `Queued`,
   * `Delivered`, `Bounced` or `Administratively Bounced`. Each name is a `status` of List Campaign
   * Recipients.
   */
  byStatus: Record<string, number>;
  /**
   * Bounces by bounce classification. `Unknown` counts the bounces with no classification and has
   * no recipient page; every other key is a `bounce_classification` of List Campaign Recipients.
   */
  byBounceClassification: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignStatsReportSchema: Schema<CampaignStatsReport> = s.object<CampaignStatsReport>(
  {
    computedAt: s.dateTime(),
    recipients: s.int(),
    openers: s.int(),
    clickers: s.int(),
    bounces: s.int(),
    deferrals: s.int(),
    byStatus: s.record(s.string(), s.int()),
    byBounceClassification: s.record(s.string(), s.int()),
    _keysMap: {
      computedAt: "computed_at",
      byStatus: "by_status",
      byBounceClassification: "by_bounce_classification",
    },
  },
  { additionalProperties: s.json() },
);
