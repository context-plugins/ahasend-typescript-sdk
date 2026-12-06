import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateContentSchema, type TemplateContent } from "./template-content.js";
import { templateEditorSchema, type TemplateEditor } from "./template-editor.js";

/**
 * A design a campaign copies when it is made from it. A campaign template has no draft, no
 * versions, no subject and no sender; the campaign owns its subject and sender.
 */
export type CampaignTemplate = {
  /** Object type identifier @default "campaign_template" */
  object?: "campaign_template";
  /** Campaign template ID */
  id: string;
  /** When the campaign template was created */
  createdAt: Date;
  /** When the campaign template last changed */
  updatedAt: Date;
  /** Campaign template name, as it appears in the dashboard */
  name: string;
  /**
   * The editor the template is designed with. It never changes after the template is created.
   *
   * - `advanced`: designed in MJML, with the dashboard's advanced editor.
   * - `simple`: designed with the dashboard's simple editor. Its HTML is made from the design and
   *   can be read but not changed through the API.
   * - `html`: an HTML template, uploaded or written by hand.
   */
  editor: TemplateEditor;
  /**
   * The content. Null when the campaign template has neither HTML nor text, as for one created
   * without content. A campaign can be made from the campaign template only once it has HTML. List
   * Campaign Templates leaves this field out; every other operation that returns a CampaignTemplate
   * sets it.
   */
  content?: TemplateContent | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignTemplateSchema: Schema<CampaignTemplate> = s.object<CampaignTemplate>(
  {
    object: s.defaulted(s.literal("campaign_template"), "campaign_template"),
    id: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    name: s.string(),
    editor: templateEditorSchema,
    content: s.optionalNullable(s.lazy(() => templateContentSchema)),
    _keysMap: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);
