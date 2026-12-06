import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templatePublisherSchema, type TemplatePublisher } from "./template-publisher.js";

/** One published version of a template, without its content. */
export type TemplateVersion = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateVersionSchema: Schema<TemplateVersion> = s.object<TemplateVersion>(
  {
    object: s.defaulted(s.literal("template_version"), "template_version"),
    id: s.string(),
    version: s.int(),
    publishedAt: s.dateTime(),
    publishedBy: s.nullable(s.lazy(() => templatePublisherSchema)),
    _keysMap: {
      publishedAt: "published_at",
      publishedBy: "published_by",
    },
  },
  { additionalProperties: s.json() },
);
