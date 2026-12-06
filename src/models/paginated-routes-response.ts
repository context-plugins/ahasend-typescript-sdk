import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";
import { routeInternalSchema, routeSchema, type Route } from "./route.js";

export type PaginatedRoutesResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of routes */
  data: Route[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedRoutesResponseProperties: s.Shape<PaginatedRoutesResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => routeInternalSchema)),
  pagination: paginationInfoSchema,
};

export const paginatedRoutesResponseInternalSchema: Schema<PaginatedRoutesResponse> =
  s.object<PaginatedRoutesResponse>(paginatedRoutesResponseProperties, { additionalProperties: s.json() });

export const paginatedRoutesResponseSchema: Schema<PaginatedRoutesResponse> = s.lazySchema(() =>
  s.object<PaginatedRoutesResponse>(
    {
      ...paginatedRoutesResponseProperties,
      data: s.array(s.lazy(() => routeSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
