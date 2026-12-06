import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateVersionSchema, type TemplateVersion } from "./template-version.js";

export type TemplateVersionsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /**
   * The template's versions, newest first. A template keeps its 50 most recent versions, so the
   * list is not paginated.
   */
  data: TemplateVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateVersionsResponseSchema: Schema<TemplateVersionsResponse> =
  s.object<TemplateVersionsResponse>(
    {
      object: s.defaulted(s.literal("list"), "list"),
      data: s.array(s.lazy(() => templateVersionSchema)),
    },
    { additionalProperties: s.json() },
  );
