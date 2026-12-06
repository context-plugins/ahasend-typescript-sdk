import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

/** A reason the campaign cannot be sent yet. */
export type CampaignIssue = {
  /**
   * - `sender_missing`: the campaign has no complete sender, or its domain was deleted.
   * - `lists_missing`: the campaign has no list that still exists.
   * - `subject_missing`: the campaign has no subject.
   * - `preheader_missing`: the campaign has no preview text.
   * - `design_missing`: the campaign has no design, or its design has no HTML.
   * - `text_broken`: the subject, the preview text or the design holds template syntax that cannot
   *   be rendered, so every message would fail.
   * - `text_unchecked`: the subject, the preview text and the design could not be checked right
   *   now. Nothing is wrong with them that is known; try again in a moment. Under load it can come
   *   and go between reads.
   * - `unsubscribe_link_missing`: the HTML does not use `{{ unsubscribe_url }}`, with or without
   *   filters.
   */
  code: Code;
  /** What to do, in the words the dashboard uses. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignIssueSchema: Schema<CampaignIssue> = s.object<CampaignIssue>(
  {
    code: codeSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
