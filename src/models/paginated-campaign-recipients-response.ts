import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignRecipientSchema, type CampaignRecipient } from "./campaign-recipient.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";

export type PaginatedCampaignRecipientsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of recipients, by contact ID, the highest first */
  data: CampaignRecipient[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginatedCampaignRecipientsResponseSchema: Schema<PaginatedCampaignRecipientsResponse> =
  s.object<PaginatedCampaignRecipientsResponse>(
    {
      object: s.defaulted(s.literal("list"), "list"),
      data: s.array(s.lazy(() => campaignRecipientSchema)),
      pagination: paginationInfoSchema,
    },
    { additionalProperties: s.json() },
  );
