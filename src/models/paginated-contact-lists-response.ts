import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { contactListInternalSchema, contactListSchema, type ContactList } from "./contact-list.js";
import { contactPaginationSchema, type ContactPagination } from "./contact-pagination.js";

export type PaginatedContactListsResponse = {
  /** @default "list" */
  object?: "list";
  data: ContactList[];
  pagination: ContactPagination;
};

const paginatedContactListsResponseProperties: s.Shape<PaginatedContactListsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => contactListInternalSchema)),
  pagination: contactPaginationSchema,
};

export const paginatedContactListsResponseInternalSchema: Schema<PaginatedContactListsResponse> =
  s.object<PaginatedContactListsResponse>(paginatedContactListsResponseProperties);

export const paginatedContactListsResponseSchema: Schema<PaginatedContactListsResponse> = s.lazySchema(() =>
  s.object<PaginatedContactListsResponse>({
    ...paginatedContactListsResponseProperties,
    data: s.array(s.lazy(() => contactListSchema)),
  }),
);
