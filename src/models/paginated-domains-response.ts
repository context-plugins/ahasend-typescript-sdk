import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainSchema, type Domain } from "./domain.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";

export type PaginatedDomainsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of domains */
  data: Domain[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginatedDomainsResponseSchema: Schema<PaginatedDomainsResponse> =
  s.object<PaginatedDomainsResponse>(
    {
      object: s.defaulted(s.literal("list"), "list"),
      data: s.array(s.lazy(() => domainSchema)),
      pagination: paginationInfoSchema,
    },
    { additionalProperties: s.json() },
  );
