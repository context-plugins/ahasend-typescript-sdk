import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Required when `content` holds neither `mjml` nor `html`. `content.mjml` means `advanced` and
 * `content.html` means `html`; an `editor` that disagrees with the content is refused.
 */
export const TemplateEditorCreateTemplateRequest = {
  Advanced: "advanced",
  Simple: "simple",
  Html: "html",
} as const;
export type TemplateEditorCreateTemplateRequest =
  | (typeof TemplateEditorCreateTemplateRequest)[keyof typeof TemplateEditorCreateTemplateRequest]
  | (string & {});

export const templateEditorCreateTemplateRequestSchema: EnumSchema<TemplateEditorCreateTemplateRequest> =
  s.enumOf<TemplateEditorCreateTemplateRequest>(TemplateEditorCreateTemplateRequest);
