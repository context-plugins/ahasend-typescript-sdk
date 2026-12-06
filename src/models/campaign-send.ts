import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressInternalSchema, addressSchema, type Address } from "./address.js";
import { campaignIssueSchema, type CampaignIssue } from "./campaign-issue.js";
import { campaignStatusSchema, type CampaignStatus } from "./campaign-status.js";
import { templateContentSchema, type TemplateContent } from "./template-content.js";
import { templateEditorSchema, type TemplateEditor } from "./template-editor.js";

export type CampaignSend = {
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
  /**
   * The lists the campaign sends to, in the order they were saved. A list that was deleted is left
   * out.
   */
  listIds: string[];
  /** The editor of the campaign's design. Null while the campaign has no design. */
  editor: TemplateEditor | null;
  /**
   * The content of the campaign's design. Null while it has no design, or its design has neither
   * HTML nor text.
   */
  content: TemplateContent | null;
  /** Whether the draft has no issue, so it can be sent. Null unless the campaign is a draft. */
  ready: boolean | null;
  /**
   * The reasons the draft cannot be sent yet, in a fixed order; empty when it is ready. Null unless
   * the campaign is a draft.
   */
  issues: CampaignIssue[] | null;
  /**
   * Things the send accepted but you should know, such as an account that cannot send right now
   * while the campaign is sent later, or a design its view-in-browser page cannot show. Empty when
   * there is none.
   */
  warnings: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const campaignSendProperties: s.Shape<CampaignSend> = {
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
  listIds: s.array(s.string()),
  editor: s.nullable(s.lazy(() => templateEditorSchema)),
  content: s.nullable(s.lazy(() => templateContentSchema)),
  ready: s.nullable(s.boolean()),
  issues: s.nullable(s.array(s.lazy(() => campaignIssueSchema))),
  warnings: s.array(s.string()),
  _keysMap: {
    createdAt: "created_at",
    updatedAt: "updated_at",
    replyTo: "reply_to",
    statusReason: "status_reason",
    sendAt: "send_at",
    sendResumesAt: "send_resumes_at",
    finishedAt: "finished_at",
    listIds: "list_ids",
  },
};

export const campaignSendInternalSchema: Schema<CampaignSend> = s.object<CampaignSend>(
  campaignSendProperties,
  { additionalProperties: s.json() },
);

export const campaignSendSchema: Schema<CampaignSend> = s.lazySchema(() =>
  s.object<CampaignSend>(
    {
      ...campaignSendProperties,
      from: s.nullable(s.lazy(() => addressSchema)),
      replyTo: s.nullable(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
