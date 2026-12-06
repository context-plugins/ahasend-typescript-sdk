import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignIssueSchema, type CampaignIssue } from "./campaign-issue.js";

/**
 * A refusal. A campaign with issues is refused with `campaign is not ready to send` and the issues
 * that block the request; every other refusal has only `message`.
 */
export type CampaignNotReadyError = {
  /** Error message */
  message: string;
  /**
   * The issues that block the request, in the order of `CampaignIssue`. For a test, every issue but
   * `unsubscribe_link_missing`.
   */
  issues?: CampaignIssue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignNotReadyErrorSchema: Schema<CampaignNotReadyError> = s.object<CampaignNotReadyError>(
  {
    message: s.string(),
    issues: s.optional(s.array(s.lazy(() => campaignIssueSchema))),
  },
  { additionalProperties: s.json() },
);
