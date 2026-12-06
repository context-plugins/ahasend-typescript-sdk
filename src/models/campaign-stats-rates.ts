import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Percentages from 0 to 100 with two decimals. Each is null while `report` is null or its base is
 * zero.
 */
export type CampaignStatsRates = {
  /** Openers out of `delivered`, at most 100 */
  openRate: number | null;
  /** Clickers out of `delivered`, at most 100 */
  clickRate: number | null;
  /** Bounces out of `report.recipients` */
  bounceRate: number | null;
  /** Deferrals out of `report.recipients` */
  deferralRate: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignStatsRatesSchema: Schema<CampaignStatsRates> = s.object<CampaignStatsRates>(
  {
    openRate: s.nullable(s.float64()),
    clickRate: s.nullable(s.float64()),
    bounceRate: s.nullable(s.float64()),
    deferralRate: s.nullable(s.float64()),
    _keysMap: {
      openRate: "open_rate",
      clickRate: "click_rate",
      bounceRate: "bounce_rate",
      deferralRate: "deferral_rate",
    },
  },
  { additionalProperties: s.json() },
);
