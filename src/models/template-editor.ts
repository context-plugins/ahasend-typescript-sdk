import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The editor the template is designed with. It never changes after the template is created.
 *
 * - `advanced`: designed in MJML, with the dashboard's advanced editor.
 * - `simple`: designed with the dashboard's simple editor. Its HTML is made from the design and can
 *   be read but not changed through the API.
 * - `html`: an HTML template, uploaded or written by hand.
 */
export const TemplateEditor = {
  Advanced: "advanced",
  Simple: "simple",
  Html: "html",
} as const;
export type TemplateEditor = (typeof TemplateEditor)[keyof typeof TemplateEditor] | (string & {});

export const templateEditorSchema: EnumSchema<TemplateEditor> = s.enumOf<TemplateEditor>(TemplateEditor);
