import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressInternalSchema, addressSchema, type Address } from "./address.js";
import { templateContentSchema, type TemplateContent } from "./template-content.js";
import { templateVariableSchema, type TemplateVariable } from "./template-variable.js";

/**
 * A template's draft: the changes saved in the dashboard or through the API that are not published
 * yet. Sends use the published copy until the draft is published.
 */
export type TemplateDraft = {
  /** Object type identifier @default "template_draft" */
  object?: "template_draft";
  /** The template the draft belongs to */
  templateId: string;
  /** When the draft last changed */
  updatedAt: Date;
  /** The draft's subject */
  subject: string;
  /** The draft's preview text */
  preheader: string;
  /** Every variable the draft uses, as a send would require them once the draft is published */
  variables: TemplateVariable[];
  /** The draft's default sender. Null when it has none. */
  from: Address | null;
  /** The draft's default reply-to address. Null when it has none. Its `name` is always empty. */
  replyTo: Address | null;
  /** The draft's content. Null when the draft has no body. */
  content: TemplateContent | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const templateDraftProperties: s.Shape<TemplateDraft> = {
  object: s.defaulted(s.literal("template_draft"), "template_draft"),
  templateId: s.string(),
  updatedAt: s.dateTime(),
  subject: s.string(),
  preheader: s.string(),
  variables: s.array(s.lazy(() => templateVariableSchema)),
  from: s.nullable(s.lazy(() => addressInternalSchema)),
  replyTo: s.nullable(s.lazy(() => addressInternalSchema)),
  content: s.nullable(s.lazy(() => templateContentSchema)),
  _keysMap: {
    templateId: "template_id",
    updatedAt: "updated_at",
    replyTo: "reply_to",
  },
};

export const templateDraftInternalSchema: Schema<TemplateDraft> = s.object<TemplateDraft>(
  templateDraftProperties,
  { additionalProperties: s.json() },
);

export const templateDraftSchema: Schema<TemplateDraft> = s.lazySchema(() =>
  s.object<TemplateDraft>(
    {
      ...templateDraftProperties,
      from: s.nullable(s.lazy(() => addressSchema)),
      replyTo: s.nullable(s.lazy(() => addressSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
