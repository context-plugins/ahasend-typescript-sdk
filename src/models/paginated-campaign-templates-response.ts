import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignTemplateSchema, type CampaignTemplate } from "./campaign-template.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";

export type PaginatedCampaignTemplatesResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of campaign templates, each without its `content` */
  data: CampaignTemplate[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginatedCampaignTemplatesResponseSchema: Schema<PaginatedCampaignTemplatesResponse> =
  s.object<PaginatedCampaignTemplatesResponse>(
    {
      object: s.defaulted(s.literal("list"), "list"),
      data: s.array(s.lazy(() => campaignTemplateSchema)),
      pagination: paginationInfoSchema,
    },
    { additionalProperties: s.json() },
  );
