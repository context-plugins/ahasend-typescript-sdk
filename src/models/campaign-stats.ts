import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignStatsRatesSchema, type CampaignStatsRates } from "./campaign-stats-rates.js";
import { campaignStatsReportSchema, type CampaignStatsReport } from "./campaign-stats-report.js";

/**
 * The numbers of a campaign. The counters are live; `report` is the stored report, which is
 * recounted from time to time. A request never counts: when the report is missing or old, it asks
 * for a recount and answers what is stored, so read again later for the new numbers.
 */
export type CampaignStats = {
  /** Object type identifier @default "campaign_stats" */
  object?: "campaign_stats";
  /** Campaign ID */
  campaignId: string;
  /** Recipients the campaign sends to */
  recipients: number;
  /** Messages delivered */
  delivered: number;
  /** Opens, without bots */
  opens: number;
  /** Clicks, without bots */
  clicks: number;
  /** Recipients who unsubscribed */
  unsubscribes: number;
  /** Recipients who marked the message as spam */
  complaints: number;
  /** The stored report. Null until the campaign's first recount. */
  report: CampaignStatsReport | null;
  /**
   * Percentages from 0 to 100 with two decimals. Each is null while `report` is null or its base is
   * zero.
   */
  rates: CampaignStatsRates;
  /** True while the last recount of the report failed, so `report` may be old. */
  recountFailed: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignStatsSchema: Schema<CampaignStats> = s.object<CampaignStats>(
  {
    object: s.defaulted(s.literal("campaign_stats"), "campaign_stats"),
    campaignId: s.string(),
    recipients: s.int(),
    delivered: s.int(),
    opens: s.int(),
    clicks: s.int(),
    unsubscribes: s.int(),
    complaints: s.int(),
    report: s.nullable(s.lazy(() => campaignStatsReportSchema)),
    rates: campaignStatsRatesSchema,
    recountFailed: s.boolean(),
    _keysMap: {
      campaignId: "campaign_id",
      recountFailed: "recount_failed",
    },
  },
  { additionalProperties: s.json() },
);
