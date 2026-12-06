import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressInternalSchema, addressSchema, type Address } from "./address.js";
import { templateContentSchema, type TemplateContent } from "./template-content.js";
import { templatePublisherSchema, type TemplatePublisher } from "./template-publisher.js";
import { templateVariableSchema, type TemplateVariable } from "./template-variable.js";

export type TemplateVersionDetail = {
  /** Object type identifier @default "template_version" */
  object?: "template_version";
  /** Version ID */
  id: string;
  /** The version number, counted from 1 for each template */
  version: number;
  /** When the version was published */
  publishedAt: Date;
  /**
   * Who published the version. Null when this is not known, as for versions made before versions
   * recorded it, or when the user or API key was deleted for good.
   */
  publishedBy: TemplatePublisher | null;
  /** The version's subject */
  subject: string;
  /** The version's preview text */
  preheader: string;
  /**
   * Every variable the version uses, as saved when the version was published. A version published
   * before kinds were recorded shows every variable as `value`, with no `item_fields`; save and
   * publish the template again to get a version that records them.
   */
  variables: TemplateVariable[];
  /** The version's default sender. Null when it has none. */
  from: Address | null;
  /** The version's default reply-to address. Null when it has none. Its `name` is always empty. */
  replyTo: Address | null;
  /** The version's content. Null when the version has no body. */
  content: TemplateContent | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const templateVersionDetailProperties: s.Shape<TemplateVersionDetail> = {
  object: s.defaulted(s.literal("template_version"), "template_version"),
  id: s.string(),
  version: s.int(),
  publishedAt: s.dateTime(),
  publishedBy: s.nullable(s.lazy(() => templatePublisherSchema)),
  subject: s.string(),
  preheader: s.string(),
  variables: s.array(s.lazy(() => templateVariableSchema)),
  from: s.nullable(s.lazy(() => addressInternalSchema)),
  replyTo: s.nullable(s.lazy(() => addressInternalSchema)),
  content: s.nullable(s.lazy(() => templateContentSchema)),
  _keysMap: {
    publishedAt: "published_at",
    publishedBy: "published_by",
    replyTo: "reply_to",
  },
};

export const templateVersionDetailInternalSchema: Schema<TemplateVersionDetail> =
  s.object<TemplateVersionDetail>(templateVersionDetailProperties, { additionalProperties: s.json() });

export const templateVersionDetailSchema: Schema<TemplateVersionDetail> = s.lazySchema(() =>
  s.object<TemplateVersionDetail>(
    {
      ...templateVersionDetailProperties,
      from: s.nullable(s.lazy(() => addressSchema)),
      replyTo: s.nullable(s.lazy(() => addressSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
