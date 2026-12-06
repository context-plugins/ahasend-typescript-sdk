import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressInternalSchema, addressSchema, type Address } from "./address.js";
import { templateContentSchema, type TemplateContent } from "./template-content.js";
import { templateEditorSchema, type TemplateEditor } from "./template-editor.js";
import { templateVariableSchema, type TemplateVariable } from "./template-variable.js";

export type Template = {
  /** Object type identifier @default "template" */
  object?: "template";
  /**
   * Pass as `template_id` to [Create Template
   * Message](https://ahasend.com/docs/api-reference/messages/create-template-message) to send this
   * template
   */
  id: string;
  /** When the template was created */
  createdAt: Date;
  /** When the template's name or published content last changed */
  updatedAt: Date;
  /** Template name, as it appears in the dashboard */
  name: string;
  /**
   * The published subject, set on the template page. Empty until one is published, and overridden
   * by a send that names its own `subject`.
   */
  subject: string;
  /** The published preview text, injected into the delivered HTML when it is set */
  preheader: string;
  /**
   * Every variable the design uses. A send of this template takes the values only from each
   * recipient's `substitutions`. Every recipient must give a value for each required variable; if
   * one does not, the request is rejected and no message is sent. Each variable's `kind` says what
   * shape of value to send.
   */
  variables: TemplateVariable[];
  /**
   * The default sender, used by a send that names no `from`. Null when the template has none, and
   * then every send must name one.
   */
  from: Address | null;
  /**
   * The default reply-to address, used by a send that sets no reply-to, also one that names its own
   * `from`. Null when the template has none. It has the shape of a send request's `reply_to`; its
   * `name` is always empty.
   */
  replyTo: Address | null;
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
   * Whether the template has a draft, changes saved in the dashboard or through the API that are
   * not published yet. Get Template Draft returns it.
   */
  hasDraft: boolean;
  /**
   * The published content. Null when the published copy has no body, as for a template that was
   * never published. List Templates leaves this field out; every other operation that returns a
   * Template sets it.
   */
  content?: TemplateContent | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const templateProperties: s.Shape<Template> = {
  object: s.defaulted(s.literal("template"), "template"),
  id: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  name: s.string(),
  subject: s.string(),
  preheader: s.string(),
  variables: s.array(s.lazy(() => templateVariableSchema)),
  from: s.nullable(s.lazy(() => addressInternalSchema)),
  replyTo: s.nullable(s.lazy(() => addressInternalSchema)),
  editor: templateEditorSchema,
  hasDraft: s.boolean(),
  content: s.optionalNullable(s.lazy(() => templateContentSchema)),
  _keysMap: {
    createdAt: "created_at",
    updatedAt: "updated_at",
    replyTo: "reply_to",
    hasDraft: "has_draft",
  },
};

export const templateInternalSchema: Schema<Template> = s.object<Template>(templateProperties, {
  additionalProperties: s.json(),
});

export const templateSchema: Schema<Template> = s.lazySchema(() =>
  s.object<Template>(
    {
      ...templateProperties,
      from: s.nullable(s.lazy(() => addressSchema)),
      replyTo: s.nullable(s.lazy(() => addressSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
