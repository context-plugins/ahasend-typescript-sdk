import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";
import { templateInternalSchema, templateSchema, type Template } from "./template.js";

export type PaginatedTemplatesResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of templates, each without its `content` */
  data: Template[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedTemplatesResponseProperties: s.Shape<PaginatedTemplatesResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => templateInternalSchema)),
  pagination: paginationInfoSchema,
};

export const paginatedTemplatesResponseInternalSchema: Schema<PaginatedTemplatesResponse> =
  s.object<PaginatedTemplatesResponse>(paginatedTemplatesResponseProperties, {
    additionalProperties: s.json(),
  });

export const paginatedTemplatesResponseSchema: Schema<PaginatedTemplatesResponse> = s.lazySchema(() =>
  s.object<PaginatedTemplatesResponse>(
    {
      ...paginatedTemplatesResponseProperties,
      data: s.array(s.lazy(() => templateSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
