import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Required when `content` holds neither `mjml` nor `html`. `content.mjml` means `advanced` and
 * `content.html` means `html`; an `editor` that disagrees with the content is refused.
 */
export const TemplateEditorCreateCampaignTemplateRequest = {
  Advanced: "advanced",
  Simple: "simple",
  Html: "html",
} as const;
export type TemplateEditorCreateCampaignTemplateRequest =
  | (typeof TemplateEditorCreateCampaignTemplateRequest)[keyof typeof TemplateEditorCreateCampaignTemplateRequest]
  | (string & {});

export const templateEditorCreateCampaignTemplateRequestSchema: EnumSchema<TemplateEditorCreateCampaignTemplateRequest> =
  s.enumOf<TemplateEditorCreateCampaignTemplateRequest>(TemplateEditorCreateCampaignTemplateRequest);
