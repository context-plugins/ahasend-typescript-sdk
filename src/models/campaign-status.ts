import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Where the campaign is in its life. Only a `draft` can be changed or deleted.
 *
 * - `draft`: being prepared.
 * - `validating`: scheduled, and its lists are being checked.
 * - `waiting_for_review`: held for a review before it sends.
 * - `scheduled`: accepted, waiting for its send time.
 * - `sending`: sending now.
 * - `paused`: sending stopped for now; `status_reason` says why.
 * - `sent`: every message was sent.
 * - `canceled`: stopped before it finished; `status_reason` says why.
 * - `failed`: could not be sent; `status_reason` says why.
 */
export const CampaignStatus = {
  Draft: "draft",
  Validating: "validating",
  WaitingForReview: "waiting_for_review",
  Scheduled: "scheduled",
  Sending: "sending",
  Paused: "paused",
  Sent: "sent",
  Canceled: "canceled",
  Failed: "failed",
} as const;
export type CampaignStatus = (typeof CampaignStatus)[keyof typeof CampaignStatus] | (string & {});

export const campaignStatusSchema: EnumSchema<CampaignStatus> = s.enumOf<CampaignStatus>(CampaignStatus);
