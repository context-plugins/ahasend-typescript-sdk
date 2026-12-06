import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  templateContentInputUpdateCampaignTemplateRequestInternalSchema,
  templateContentInputUpdateCampaignTemplateRequestSchema,
  type TemplateContentInputUpdateCampaignTemplateRequest,
} from "./template-content-input-update-campaign-template-request.js";

/**
 * Changes to a campaign template. A field left out is not changed or checked. The editor never
 * changes.
 */
export type UpdateCampaignTemplateRequest = {
  /** Campaign template name. Spaces around it are dropped. */
  name?: string;
  /**
   * The content, by the rules of `TemplateContentInput`. A campaign template has no draft, so where
   * those rules name the draft, they mean the campaign template itself. For a `simple` campaign
   * template, send only `text`.
   */
  content?: TemplateContentInputUpdateCampaignTemplateRequest;
};

const updateCampaignTemplateRequestProperties: s.Shape<UpdateCampaignTemplateRequest> = {
  name: s.optional(s.string()),
  content: s.optional(s.lazy(() => templateContentInputUpdateCampaignTemplateRequestInternalSchema)),
};

export const updateCampaignTemplateRequestInternalSchema: Schema<UpdateCampaignTemplateRequest> =
  s.object<UpdateCampaignTemplateRequest>(updateCampaignTemplateRequestProperties);

export const updateCampaignTemplateRequestSchema: Schema<UpdateCampaignTemplateRequest> = s.lazySchema(() =>
  s.object<UpdateCampaignTemplateRequest>({
    ...updateCampaignTemplateRequestProperties,
    name: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
    content: s.optional(s.lazy(() => templateContentInputUpdateCampaignTemplateRequestSchema)),
  }),
);
