import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressInternalSchema, addressSchema, type Address } from "./address.js";
import { campaignStatusSchema, type CampaignStatus } from "./campaign-status.js";

/** A campaign as List Campaigns returns it, without its lists, content and issues. */
export type CampaignListItem = {
  /** Object type identifier @default "campaign" */
  object?: "campaign";
  /** Campaign ID */
  id: string;
  /** When the campaign was created */
  createdAt: Date;
  /** When the campaign's own fields last changed */
  updatedAt: Date;
  /** Campaign name, as it appears in the dashboard. Recipients do not see it. */
  name: string;
  /** The subject line. Null until one is set. */
  subject: string | null;
  /** The preview text, which most inboxes show after the subject. Null until one is set. */
  preheader: string | null;
  /**
   * The sender. Null until a complete sender is set, and when its domain was deleted. `name` is an
   * empty string when the campaign has no sender name, so the object can be sent back as it is.
   */
  from: Address | null;
  /** The reply-to address. Null when none is set. */
  replyTo: string | null;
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
  status: CampaignStatus;
  /** Why the campaign is in its status, when there is a reason to give. Null otherwise. */
  statusReason: string | null;
  /** When the campaign sends or sent, in UTC. Null until it is scheduled. */
  sendAt: Date | null;
  /**
   * When a send that reached the account's daily marketing limit continues, in UTC. Null otherwise.
   */
  sendResumesAt: Date | null;
  /** When the send ended, in UTC. Null until then. */
  finishedAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const campaignListItemProperties: s.Shape<CampaignListItem> = {
  object: s.defaulted(s.literal("campaign"), "campaign"),
  id: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  name: s.string(),
  subject: s.nullable(s.string()),
  preheader: s.nullable(s.string()),
  from: s.nullable(s.lazy(() => addressInternalSchema)),
  replyTo: s.nullable(s.string()),
  status: campaignStatusSchema,
  statusReason: s.nullable(s.string()),
  sendAt: s.nullable(s.dateTime()),
  sendResumesAt: s.nullable(s.dateTime()),
  finishedAt: s.nullable(s.dateTime()),
  _keysMap: {
    createdAt: "created_at",
    updatedAt: "updated_at",
    replyTo: "reply_to",
    statusReason: "status_reason",
    sendAt: "send_at",
    sendResumesAt: "send_resumes_at",
    finishedAt: "finished_at",
  },
};

export const campaignListItemInternalSchema: Schema<CampaignListItem> = s.object<CampaignListItem>(
  campaignListItemProperties,
  { additionalProperties: s.json() },
);

export const campaignListItemSchema: Schema<CampaignListItem> = s.lazySchema(() =>
  s.object<CampaignListItem>(
    {
      ...campaignListItemProperties,
      from: s.nullable(s.lazy(() => addressSchema)),
      replyTo: s.nullable(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
