import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** When to send. Without `send_at` the campaign is sent now. */
export type SendCampaignRequest = {
  /** The time to send, in RFC 3339, at least 1 minute ahead. `null` is refused. */
  sendAt?: Date;
};

export const sendCampaignRequestSchema: Schema<SendCampaignRequest> = s.object<SendCampaignRequest>({
  sendAt: s.optional(s.dateTime()),
  _keysMap: {
    sendAt: "send_at",
  },
});
