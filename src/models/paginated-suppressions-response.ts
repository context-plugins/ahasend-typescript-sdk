import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";
import { suppressionInternalSchema, suppressionSchema, type Suppression } from "./suppression.js";

export type PaginatedSuppressionsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of suppressions */
  data: Suppression[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedSuppressionsResponseProperties: s.Shape<PaginatedSuppressionsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => suppressionInternalSchema)),
  pagination: paginationInfoSchema,
};

export const paginatedSuppressionsResponseInternalSchema: Schema<PaginatedSuppressionsResponse> =
  s.object<PaginatedSuppressionsResponse>(paginatedSuppressionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const paginatedSuppressionsResponseSchema: Schema<PaginatedSuppressionsResponse> = s.lazySchema(() =>
  s.object<PaginatedSuppressionsResponse>(
    {
      ...paginatedSuppressionsResponseProperties,
      data: s.array(s.lazy(() => suppressionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
