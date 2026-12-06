import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  campaignListItemInternalSchema,
  campaignListItemSchema,
  type CampaignListItem,
} from "./campaign-list-item.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";

export type PaginatedCampaignsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of campaigns */
  data: CampaignListItem[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedCampaignsResponseProperties: s.Shape<PaginatedCampaignsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => campaignListItemInternalSchema)),
  pagination: paginationInfoSchema,
};

export const paginatedCampaignsResponseInternalSchema: Schema<PaginatedCampaignsResponse> =
  s.object<PaginatedCampaignsResponse>(paginatedCampaignsResponseProperties, {
    additionalProperties: s.json(),
  });

export const paginatedCampaignsResponseSchema: Schema<PaginatedCampaignsResponse> = s.lazySchema(() =>
  s.object<PaginatedCampaignsResponse>(
    {
      ...paginatedCampaignsResponseProperties,
      data: s.array(s.lazy(() => campaignListItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
