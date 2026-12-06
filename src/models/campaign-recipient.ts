import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A recipient of a campaign. */
export type CampaignRecipient = {
  /** Object type identifier @default "campaign_recipient" */
  object?: "campaign_recipient";
  /** Contact ID */
  contactId: string;
  /** The address the campaign sent to */
  email: string;
  /** Name of the list the contact was sent to from */
  listName: string;
  /** The status, under the name the dashboard's report shows, as a key of `by_status` */
  status: string;
  /** The bounce classification. Null when it has none. */
  bounceClassification: string | null;
  /** The bounce reason. Null when it has none. */
  bounceReason: string | null;
  /** The receiving server's bounce message. Null when it has none. */
  bounceMessage: string | null;
  /** Delivery attempts */
  attempts: number;
  /** When the recipient was added to the send */
  createdAt: Date;
  /** When the recipient last changed */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignRecipientSchema: Schema<CampaignRecipient> = s.object<CampaignRecipient>(
  {
    object: s.defaulted(s.literal("campaign_recipient"), "campaign_recipient"),
    contactId: s.string(),
    email: s.string(),
    listName: s.string(),
    status: s.string(),
    bounceClassification: s.nullable(s.string()),
    bounceReason: s.nullable(s.string()),
    bounceMessage: s.nullable(s.string()),
    attempts: s.int(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    _keysMap: {
      contactId: "contact_id",
      listName: "list_name",
      bounceClassification: "bounce_classification",
      bounceReason: "bounce_reason",
      bounceMessage: "bounce_message",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);
