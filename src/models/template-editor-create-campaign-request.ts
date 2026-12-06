import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The editor of the design. Without `content` the campaign gets an empty design of this editor,
 * which the dashboard's editor opens. With `content`, it is required when the content holds neither
 * `mjml` nor `html`, and must agree with it otherwise. Not accepted with `template_id`, whose
 * editor the design keeps.
 */
export const TemplateEditorCreateCampaignRequest = {
  Advanced: "advanced",
  Simple: "simple",
  Html: "html",
} as const;
export type TemplateEditorCreateCampaignRequest =
  | (typeof TemplateEditorCreateCampaignRequest)[keyof typeof TemplateEditorCreateCampaignRequest]
  | (string & {});

export const templateEditorCreateCampaignRequestSchema: EnumSchema<TemplateEditorCreateCampaignRequest> =
  s.enumOf<TemplateEditorCreateCampaignRequest>(TemplateEditorCreateCampaignRequest);
