import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  templateContentInputCreateCampaignTemplateRequestInternalSchema,
  templateContentInputCreateCampaignTemplateRequestSchema,
  type TemplateContentInputCreateCampaignTemplateRequest,
} from "./template-content-input-create-campaign-template-request.js";
import {
  templateEditorCreateCampaignTemplateRequestSchema,
  type TemplateEditorCreateCampaignTemplateRequest,
} from "./template-editor-create-campaign-template-request.js";

/** A new campaign template. */
export type CreateCampaignTemplateRequest = {
  /** Campaign template name. Spaces around it are dropped. */
  name: string;
  /**
   * Required when `content` holds neither `mjml` nor `html`. `content.mjml` means `advanced` and
   * `content.html` means `html`; an `editor` that disagrees with the content is refused.
   */
  editor?: TemplateEditorCreateCampaignTemplateRequest;
  /**
   * The content, by the rules of `TemplateContentInput`. A campaign template has no draft, so where
   * those rules name the draft, they mean the campaign template itself.
   */
  content?: TemplateContentInputCreateCampaignTemplateRequest;
};

const createCampaignTemplateRequestProperties: s.Shape<CreateCampaignTemplateRequest> = {
  name: s.string(),
  editor: s.optional(s.lazy(() => templateEditorCreateCampaignTemplateRequestSchema)),
  content: s.optional(s.lazy(() => templateContentInputCreateCampaignTemplateRequestInternalSchema)),
};

export const createCampaignTemplateRequestInternalSchema: Schema<CreateCampaignTemplateRequest> =
  s.object<CreateCampaignTemplateRequest>(createCampaignTemplateRequestProperties);

export const createCampaignTemplateRequestSchema: Schema<CreateCampaignTemplateRequest> = s.lazySchema(() =>
  s.object<CreateCampaignTemplateRequest>({
    ...createCampaignTemplateRequestProperties,
    name: s.string().check(s.minLength(1), s.maxLength(255)),
    content: s.optional(s.lazy(() => templateContentInputCreateCampaignTemplateRequestSchema)),
  }),
);
