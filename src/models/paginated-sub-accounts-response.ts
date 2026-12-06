import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";
import { subAccountInternalSchema, subAccountSchema, type SubAccount } from "./sub-account.js";

export type PaginatedSubAccountsResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of sub accounts */
  data: SubAccount[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedSubAccountsResponseProperties: s.Shape<PaginatedSubAccountsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => subAccountInternalSchema)),
  pagination: paginationInfoSchema,
};

export const paginatedSubAccountsResponseInternalSchema: Schema<PaginatedSubAccountsResponse> =
  s.object<PaginatedSubAccountsResponse>(paginatedSubAccountsResponseProperties, {
    additionalProperties: s.json(),
  });

export const paginatedSubAccountsResponseSchema: Schema<PaginatedSubAccountsResponse> = s.lazySchema(() =>
  s.object<PaginatedSubAccountsResponse>(
    {
      ...paginatedSubAccountsResponseProperties,
      data: s.array(s.lazy(() => subAccountSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
