import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignTestFailureSchema, type CampaignTestFailure } from "./campaign-test-failure.js";

/** What a test send did. */
export type CampaignTest = {
  /** Object type identifier @default "campaign_test" */
  object?: "campaign_test";
  /** The addresses the mail server accepted */
  sentTo: string[];
  /** The addresses the mail server refused */
  failed: CampaignTestFailure[];
  /**
   * True when the mail server took the request but its answer could not be read. The test may have
   * gone out; `sent_to` and `failed` are empty. Check the inboxes before you send another.
   */
  resultUnknown: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignTestSchema: Schema<CampaignTest> = s.object<CampaignTest>(
  {
    object: s.defaulted(s.literal("campaign_test"), "campaign_test"),
    sentTo: s.array(s.string()),
    failed: s.array(s.lazy(() => campaignTestFailureSchema)),
    resultUnknown: s.boolean(),
    _keysMap: {
      sentTo: "sent_to",
      resultUnknown: "result_unknown",
    },
  },
  { additionalProperties: s.json() },
);
