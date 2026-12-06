import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * The content, by the rules of `TemplateContentInput`. A campaign template has no draft, so where
 * those rules name the draft, they mean the campaign template itself. For a `simple` campaign
 * template, send only `text`.
 */
export type TemplateContentInputUpdateCampaignTemplateRequest = {
  /**
   * The MJML source. Only for `advanced` templates. It is compiled in strict mode, and every
   * problem strict validation finds is refused with its line. Images must use full `https://` URLs:
   * the API cannot upload files.
   */
  mjml?: string;
  /**
   * The HTML. Only for `html` templates; the HTML of a `simple` template can be changed only in the
   * dashboard. Images and stylesheets must use full `https://` URLs: the API cannot upload files.
   */
  html?: string;
  /** The plain text version. Null makes it from the HTML. */
  text?: string | null;
  /** Accepted so a read `content` can be sent back, and ignored. The text rules decide it. */
  textIsCustom?: boolean;
};

const templateContentInputUpdateCampaignTemplateRequestProperties: s.Shape<TemplateContentInputUpdateCampaignTemplateRequest> =
  {
    mjml: s.optional(s.string()),
    html: s.optional(s.string()),
    text: s.optionalNullable(s.string()),
    textIsCustom: s.optional(s.boolean()),
    _keysMap: {
      textIsCustom: "text_is_custom",
    },
  };

export const templateContentInputUpdateCampaignTemplateRequestInternalSchema: Schema<TemplateContentInputUpdateCampaignTemplateRequest> =
  s.object<TemplateContentInputUpdateCampaignTemplateRequest>(
    templateContentInputUpdateCampaignTemplateRequestProperties,
  );

export const templateContentInputUpdateCampaignTemplateRequestSchema: Schema<TemplateContentInputUpdateCampaignTemplateRequest> =
  s.lazySchema(() =>
    s.object<TemplateContentInputUpdateCampaignTemplateRequest>({
      ...templateContentInputUpdateCampaignTemplateRequestProperties,
      mjml: s.optional(s.string().check(s.minLength(1))),
      html: s.optional(s.string().check(s.minLength(1))),
    }),
  );
